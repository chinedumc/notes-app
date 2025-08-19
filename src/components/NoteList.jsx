import NoteItem from "./NoteItem";

const NoteList = ({ notes, deleteNote }) => {
	if (notes.length === 0) {
		return <p className="text-centre text-gray-500">No Notes Yet</p>;
	}

	return (
		<div className="space-y-4">
			{notes.map((note) => (
				<NoteItem note={note} deleteNote={deleteNote}/>
			))}
		</div>
	);
};

export default NoteList;
