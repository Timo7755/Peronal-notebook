import { NotebookIcon } from "lucide-react";
import { Link } from "react-router";

const NotesNotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center">
      <NotebookIcon className="size-10 text-primary" />
      <h2 className="text-2xl font-bold text-primary">No notes found</h2>
      <p className="text-sm text-base-content/80">
        You don't have any notes yet. Create a new note to get started.
      </p>
      <Link to={"/create"} className="btn btn-primary mt-6">
        Create Note
      </Link>
    </div>
  );
};

export default NotesNotFound;
