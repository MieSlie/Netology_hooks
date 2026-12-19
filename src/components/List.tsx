import { useState, useEffect } from 'react';
import type { User } from '../App';

interface ListProps {
  onSelect: (user: User) => void;
  selectedId?: number;
}

export const List = ({ onSelect, selectedId }: ListProps) => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/hooks-context/use-effect/data/users.json')
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="list-block">Загрузка списка...</div>;
  }

  return (
    <div className="list-block">
      <ul>
        {users.map(u => (
          <li
            key={u.id}
            className={selectedId === u.id ? 'active' : ''}
            onClick={() => onSelect(u)}
          >
            {u.name}
          </li>
        ))}
      </ul>
    </div>
  );
};
