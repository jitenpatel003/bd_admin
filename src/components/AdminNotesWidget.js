import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Divider,
  CircularProgress,
} from '@mui/material';
import NoteAddIcon from '@mui/icons-material/NoteAdd';
import { addAdminNote } from '../services/firebaseService';
import { formatTimestamp } from '../utils/dateUtils';

const AdminNotesWidget = ({ orderId, notes = [], onNoteAdded }) => {
  const [noteText, setNoteText] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleAdd = async () => {
    if (!noteText.trim()) return;
    setSaving(true);
    setError('');
    try {
      await addAdminNote(orderId, noteText.trim());
      setNoteText('');
      if (onNoteAdded) onNoteAdded();
    } catch (err) {
      setError('Failed to save note.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Box>
      <Box display="flex" gap={1} mb={2}>
        <TextField
          fullWidth
          multiline
          minRows={2}
          placeholder="Add a note..."
          value={noteText}
          onChange={(e) => setNoteText(e.target.value)}
          size="small"
        />
        <Button
          variant="contained"
          size="small"
          onClick={handleAdd}
          disabled={saving || !noteText.trim()}
          sx={{ minWidth: 40, px: 1, alignSelf: 'flex-start' }}
        >
          {saving ? <CircularProgress size={16} color="inherit" /> : <NoteAddIcon fontSize="small" />}
        </Button>
      </Box>
      {error && (
        <Typography variant="caption" color="error" mb={1} display="block">
          {error}
        </Typography>
      )}
      {notes.length === 0 ? (
        <Typography variant="body2" color="text.secondary">
          No notes yet.
        </Typography>
      ) : (
        [...notes].reverse().map((note, idx) => (
          <Box key={idx} mb={1.5}>
            <Typography variant="body2" color="text.primary">
              {note.text || note}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {formatTimestamp(note.createdAt)}
            </Typography>
            {idx < notes.length - 1 && <Divider sx={{ mt: 1 }} />}
          </Box>
        ))
      )}
    </Box>
  );
};

export default AdminNotesWidget;
