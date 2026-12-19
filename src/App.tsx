import { useState } from 'react';
import { List } from './components/List';
import { Details } from './components/Details';
import { Task2 } from './components/Task2';
import './App.css';

export interface User {
  id: number;
  name: string;
}

function App() {
  const [tab, setTab] = useState<'list' | 'fetch'>('list');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  return (
    <div>
      <h1>Приложение на React (useEffect)</h1>

      <div className="tabs">
        <button
          className={tab === 'list' ? 'active' : ''}
          onClick={() => setTab('list')}
        >
          Список и детали
        </button>
        <button
          className={tab === 'fetch' ? 'active' : ''}
          onClick={() => setTab('fetch')}
        >
          useJsonFetch
        </button>
      </div>

      {tab === 'list' && (
        <div className="main">
          <List onSelect={setSelectedUser} selectedId={selectedUser?.id} />
          <Details info={selectedUser} />
        </div>
      )}

      {tab === 'fetch' && <Task2 />}
    </div>
  );
}

export default App;
