-- Chat conversations table
CREATE TABLE conversations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Chat messages table
CREATE TABLE messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  conversation_id UUID NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Create index for faster message queries
CREATE INDEX idx_messages_conversation_id ON messages(conversation_id);
CREATE INDEX idx_messages_created_at ON messages(created_at DESC);

-- Enable RLS
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- RLS policies for conversations
CREATE POLICY "select_conversations" ON conversations FOR SELECT
  TO authenticated USING (true);

CREATE POLICY "insert_conversations" ON conversations FOR INSERT
  TO authenticated WITH CHECK (true);

CREATE POLICY "update_conversations" ON conversations FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "delete_conversations" ON conversations FOR DELETE
  TO authenticated USING (true);

-- RLS policies for messages
CREATE POLICY "select_messages" ON messages FOR SELECT
  TO authenticated USING (true);

CREATE POLICY "insert_messages" ON messages FOR INSERT
  TO authenticated WITH CHECK (true);

CREATE POLICY "delete_messages" ON messages FOR DELETE
  TO authenticated USING (true);

-- Function to update conversation timestamp when message is added
CREATE OR REPLACE FUNCTION update_conversation_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE conversations
  SET updated_at = NOW()
  WHERE id = NEW.conversation_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to update conversation timestamp
CREATE TRIGGER trigger_update_conversation_timestamp
  AFTER INSERT ON messages
  FOR EACH ROW
  EXECUTE FUNCTION update_conversation_timestamp();