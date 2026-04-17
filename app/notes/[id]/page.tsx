import {NoteDetailsClient} from './NoteDetails.client';


export type NotesProps = {
  params: Promise<{ id: string }>;
};

export default async function Notes({ params }: NotesProps){
const {id} = await params;

 return(
  <NoteDetailsClient id={id}/>
 )
};