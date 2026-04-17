'use client'

import css from './NoteDetails.module.css';
import {fetchNoteById} from '@/lib/api';
import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { useParams } from 'next/navigation';

export interface NoteDetailsClientProps{
id: string;
}


export function NoteDetailsClient({id}: NoteDetailsClientProps){
  // const params = useParams();
  // const id = params.id as string;

const {data: note, isLoading, error} = useQuery({
    queryKey: ['memos',id],
    queryFn: () => fetchNoteById(id, ),
    enabled: true,
    placeholderData: keepPreviousData,
  })

  if(isLoading){
    return <p>Loading, please wait...</p>;
  }

  if(error || !note){
    // throw new Error();
    return <p>Something went wrong.</p>;
  }

    return(
    <div className={css.container}>
	<div className={css.item}>
	  <div className={css.header}>
	    <h2>{note.title}</h2>
	  </div>
      <p className={css.tag}>{note.tag}</p>
	  <p className={css.content}>{note.content}</p>
	  <p className={css.date}>{note.createdAt}</p>
	</div>
</div>
    )
}