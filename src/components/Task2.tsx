import { useJsonFetch } from '../hooks/useJsonFetch';

function DataWidget() {
  const [data, loading, error] = useJsonFetch('http://localhost:7070/data');
  return (
    <div className="widget">
      <h3>Успешный запрос</h3>
      {loading && <div>Загрузка...</div>}
      {error && <div style={{ color: 'red' }}>Ошибка: {error}</div>}
      {data && <div style={{ color: 'green' }}>Результат: {JSON.stringify(data)}</div>}
    </div>
  );
}

function ErrorWidget() {
  const [data, loading, error] = useJsonFetch('http://localhost:7070/error');
  return (
    <div className="widget">
      <h3>Запрос с ошибкой 500</h3>
      {loading && <div>Загрузка...</div>}
      {error && <div style={{ color: 'red' }}>Ошибка: {error}</div>}
      {data && <div style={{ color: 'green' }}>Результат: {JSON.stringify(data)}</div>}
    </div>
  );
}

function LoadingWidget() {
  const [data, loading, error] = useJsonFetch('http://localhost:7070/loading');
  return (
    <div className="widget">
      <h3>Долгая загрузка (5 сек)</h3>
      {loading && <div>Загрузка...</div>}
      {error && <div style={{ color: 'red' }}>Ошибка: {error}</div>}
      {data && <div style={{ color: 'green' }}>Результат: {JSON.stringify(data)}</div>}
    </div>
  );
}

export function Task2() {
  return (
    <div className="task2-block">
      <DataWidget />
      <ErrorWidget />
      <LoadingWidget />
    </div>
  );
}
