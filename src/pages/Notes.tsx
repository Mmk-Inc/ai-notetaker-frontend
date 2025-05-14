import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Plus, Pencil, Trash } from 'lucide-react';
import { NoteDialog } from '@/components/NoteDialog';
import { Note } from '@/types/note';
import { useToast } from '@/components/ui/use-toast';

export default function Notes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | undefined>();
  const { toast } = useToast();

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSaveNote = (noteData: Partial<Note>) => {
    if (editingNote) {
      // Оновлення існуючої нотатки
      setNotes(notes.map(note => 
        note.id === editingNote.id 
          ? { 
              ...note, 
              ...noteData, 
              updatedAt: new Date().toISOString() 
            } 
          : note
      ));
      toast({
        title: "Note updated",
        description: "Your note has been updated successfully.",
      });
    } else {
      // Створення нової нотатки
      const newNote: Note = {
        id: crypto.randomUUID(),
        title: noteData.title!,
        content: noteData.content!,
        createdAt: new Date().toISOString(),
      };
      setNotes([newNote, ...notes]);
      toast({
        title: "Note created",
        description: "Your note has been created successfully.",
      });
    }
    setEditingNote(undefined);
  };

  const handleEditNote = (note: Note) => {
    setEditingNote(note);
    setDialogOpen(true);
  };

  const handleDeleteNote = (noteId: string) => {
    setNotes(notes.filter(note => note.id !== noteId));
    toast({
      title: "Note deleted",
      description: "Your note has been deleted successfully.",
    });
  };

  return (
    <div className="container mx-auto py-6">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex-1 pr-4">
          <Input
            type="search"
            placeholder="Search notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="max-w-md"
          />
        </div>
        <Button 
          className="flex items-center gap-2"
          onClick={() => {
            setEditingNote(undefined);
            setDialogOpen(true);
          }}
        >
          <Plus className="h-4 w-4" />
          New Note
        </Button>
      </div>

      {filteredNotes.length === 0 ? (
        <div className="flex min-h-[400px] items-center justify-center rounded-lg border border-dashed">
          <div className="text-center">
            <h3 className="mb-2 text-lg font-medium">No notes found</h3>
            <p className="text-sm text-muted-foreground">
              {notes.length === 0
                ? "Create your first note!"
                : "No notes match your search."}
            </p>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredNotes.map((note) => (
            <Card key={note.id} className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-medium">{note.title}</h3>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleEditNote(note)}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDeleteNote(note.id)}
                  >
                    <Trash className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <p className="mb-4 text-sm text-muted-foreground line-clamp-3">
                {note.content}
              </p>
              <time className="text-xs text-muted-foreground">
                {new Date(note.createdAt).toLocaleDateString()}
                {note.updatedAt && ` (Updated: ${new Date(note.updatedAt).toLocaleDateString()})`}
              </time>
            </Card>
          ))}
        </div>
      )}

      <NoteDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSave={handleSaveNote}
        initialData={editingNote}
      />
    </div>
  );
} 