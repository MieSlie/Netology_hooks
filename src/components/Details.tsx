import { useState, useEffect } from 'react';
import type { User } from '../App';

interface UserDetails extends User {
  avatar: string;
  details: {
    city: string;
    company: string;
    position: string;
  };
}

interface DetailsProps {
  info: User | null;
}

export const Details = ({ info }: DetailsProps) => {
  const [details, setDetails] = useState<UserDetails | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!info) return;

    setLoading(true);
    fetch(`https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/hooks-context/use-effect/data/${info.id}.json`)
      .then(res => res.json())
      .then(data => {
        setDetails(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [info?.id]);

  if (!info) {
    return <div className="details-block">Выберите пользователя</div>;
  }

  if (loading) {
    return <div className="details-block">Загрузка...</div>;
  }

  if (!details) {
    return null;
  }

  return (
    <div className="details-block">
      <img src={details.avatar} alt={details.name} />
      <h3>{details.name}</h3>
      <p>Город: {details.details.city}</p>
      <p>Компания: {details.details.company}</p>
      <p>Должность: {details.details.position}</p>
    </div>
  );
};
