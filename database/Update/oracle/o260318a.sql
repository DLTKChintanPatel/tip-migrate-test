/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
   mods by: Ramesh Kumar
      date: 03/18/2026
  versions: 10.20
     issue: 2623572
      desc: Alter AI_AGENT_EMBEDDING_RATE_LIMIT and AI_AGENT_MAX_TOKENS columns
            from NUMBER(10,0) to NUMBER(19,0) in G_SETUP to support values
            exceeding INT range
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  v_precision NUMBER;
BEGIN
  filename := 'o260318a';
  res := update_begin_step(filename, '10.20');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --		Put all SQL statements here
	  -- ----------------------------------------------------------------------

      -- G_SETUP: Widen AI_AGENT_EMBEDDING_RATE_LIMIT from NUMBER(10,0) to NUMBER(19,0) --
      BEGIN
        SELECT data_precision INTO v_precision
        FROM user_tab_columns
        WHERE table_name = 'G_SETUP' AND column_name = 'AI_AGENT_EMBEDDING_RATE_LIMIT';
        IF v_precision = 10 THEN
          EXECUTE IMMEDIATE 'ALTER TABLE G_SETUP MODIFY AI_AGENT_EMBEDDING_RATE_LIMIT NUMBER(19,0)';
          dbms_output.put_line('Column AI_AGENT_EMBEDDING_RATE_LIMIT changed from NUMBER(10,0) to NUMBER(19,0)');
        ELSE
          dbms_output.put_line('Column AI_AGENT_EMBEDDING_RATE_LIMIT already NUMBER(19,0), no change needed');
        END IF;
        EXCEPTION
          WHEN NO_DATA_FOUND THEN
            dbms_output.put_line('Column AI_AGENT_EMBEDDING_RATE_LIMIT not found in G_SETUP');
      END;

      -- G_SETUP: Widen AI_AGENT_MAX_TOKENS from NUMBER(10,0) to NUMBER(19,0) --
      BEGIN
        SELECT data_precision INTO v_precision
        FROM user_tab_columns
        WHERE table_name = 'G_SETUP' AND column_name = 'AI_AGENT_MAX_TOKENS';
        IF v_precision = 10 THEN
          EXECUTE IMMEDIATE 'ALTER TABLE G_SETUP MODIFY AI_AGENT_MAX_TOKENS NUMBER(19,0)';
          dbms_output.put_line('Column AI_AGENT_MAX_TOKENS changed from NUMBER(10,0) to NUMBER(19,0)');
        ELSE
          dbms_output.put_line('Column AI_AGENT_MAX_TOKENS already NUMBER(19,0), no change needed');
        END IF;
        EXCEPTION
          WHEN NO_DATA_FOUND THEN
            dbms_output.put_line('Column AI_AGENT_MAX_TOKENS not found in G_SETUP');
      END;

	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;

    end;
  End If;
END;
/

Exit;
