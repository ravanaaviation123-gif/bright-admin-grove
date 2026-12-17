DROP POLICY "anyone submit" ON public.contact_messages;
CREATE POLICY "anyone submit" ON public.contact_messages
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    char_length(btrim(name)) BETWEEN 1 AND 120
    AND char_length(email) BETWEEN 3 AND 320
    AND email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
    AND (subject IS NULL OR char_length(subject) <= 200)
    AND char_length(btrim(message)) BETWEEN 1 AND 5000
  );

DROP POLICY "anyone submit" ON public.subscribers;
CREATE POLICY "anyone submit" ON public.subscribers
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    char_length(email) BETWEEN 3 AND 320
    AND email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
  );