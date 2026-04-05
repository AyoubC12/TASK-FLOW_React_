import { memo } from 'react';

type Column = { id: string; title: string; tasks: string[] };

type MainContentProps = {
  columns: Column[];
};

function MainContent({ columns }: MainContentProps) {
  return (
    <main
      style={{
        flex: 1,
        overflow: 'auto',
        padding: '1rem',
        display: 'flex',
        gap: '1rem',
        alignItems: 'flex-start',
        background: '#f0f0f0',
      }}
    >
      {columns.map((col) => (
        <section
          key={col.id}
          style={{
            flex: '1 1 220px',
            minWidth: 200,
            maxWidth: 320,
            background: 'white',
            borderRadius: 8,
            boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
          }}
        >
          <h2
            style={{
              margin: 0,
              padding: '0.75rem 1rem',
              fontSize: '0.95rem',
              borderBottom: '1px solid #eee',
            }}
          >
            {col.title}
          </h2>
          <ul style={{ listStyle: 'none', margin: 0, padding: '0.5rem' }}>
            {col.tasks.map((task, i) => (
              <li
                key={`${col.id}-${i}`}
                style={{
                  padding: '0.6rem 0.75rem',
                  marginBottom: '0.5rem',
                  background: '#f8f8f8',
                  borderRadius: 6,
                  fontSize: '0.9rem',
                }}
              >
                {task}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}

export default memo(MainContent);
