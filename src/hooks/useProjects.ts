import { useState, useEffect } from 'react';
import api from '../api/axios.ts';
import axios from 'axios';

export interface Project {
  id: string;
  name: string;
  color: string;
}

export interface Column {
  id: string;
  title: string;
  tasks: string[];
}

/** json-server peut renvoyer `id` en number pour les POST ; on normalise en string. */
function toProject(raw: Project | { id: string | number; name: string; color: string }): Project {
  return {
    id: String(raw.id),
    name: raw.name,
    color: raw.color,
  };
}

function toProjects(list: Project[]): Project[] {
  return list.map(toProject);
}

export default function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [columns, setColumns] = useState<Column[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const [projRes, colRes] = await Promise.all([
          api.get<Project[]>('/projects'),
          api.get<Column[]>('/columns'),
        ]);
        setProjects(toProjects(projRes.data));
        setColumns(colRes.data);
      } catch {
        setError('Erreur de chargement');
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  async function addProject(name: string, color: string): Promise<boolean> {
    setError(null);
    try {
      const { data } = await api.post<Project | { id: number; name: string; color: string }>(
        '/projects',
        { name, color },
      );
      setProjects((prev) => [...prev, toProject(data)]);
      return true;
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(`Erreur: ${err.response?.status ?? 'réseau'}`);
      } else {
        setError('Erreur réseau');
      }
      return false;
    }
  }

  async function renameProject(project: Project): Promise<boolean> {
    const newName = prompt('Nouveau nom :', project.name);
    if (!newName || newName === project.name) return false;

    try {
      const { data } = await api.put<Project | { id: string | number; name: string; color: string }>(
        `/projects/${project.id}`,
        {
          ...project,
          name: newName,
        },
      );
      const next = toProject(data);
      setProjects((prev) => prev.map((p) => (p.id === next.id ? next : p)));
      return true;
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(`Erreur: ${err.response?.status ?? 'réseau'}`);
      } else {
        setError('Erreur réseau');
      }
      return false;
    }
  }

  async function deleteProject(id: string): Promise<boolean> {
    if (!confirm('Êtes-vous sûr ?')) return false;

    try {
      await api.delete(`/projects/${id}`);
      setProjects((prev) => prev.filter((p) => p.id !== id));
      return true;
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(`Erreur: ${err.response?.status ?? 'réseau'}`);
      } else {
        setError('Erreur réseau');
      }
      return false;
    }
  }

  function clearError() {
    setError(null);
  }

  return {
    projects,
    columns,
    loading,
    error,
    clearError,
    addProject,
    renameProject,
    deleteProject,
  };
}
