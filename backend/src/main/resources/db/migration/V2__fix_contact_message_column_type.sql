-- Fix: align contact_message.message column to TEXT to match JPA entity
-- (V1 already defines it as TEXT, but this ensures consistency if the column was altered)
ALTER TABLE contact_message MODIFY COLUMN message TEXT NOT NULL;
