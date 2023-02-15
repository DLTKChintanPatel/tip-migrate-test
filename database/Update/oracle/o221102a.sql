/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Noah Ratzburg
   date: 11/02/2022
   versions: 10.0.0.17
   issue: TWJ-8690
   desc:  Altering CORRECT and CORRECT_HIST column CA_DRAW_NUM length from 20 to 30.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o221102a';
  res := update_begin_step(filename, '10.0.0.17');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ---------------------------------------------------------------------

    BEGIN
       EXECUTE IMMEDIATE
          'ALTER TABLE CORRECT
                MODIFY CA_DRAW_NUM VARCHAR2(30)';
           EXCEPTION
              WHEN column_not_exists THEN
                NULL;
    END;
	
    BEGIN
        EXECUTE IMMEDIATE
          'ALTER TABLE CORRECT_HIST
                MODIFY CA_DRAW_NUM VARCHAR2(30)';
           EXCEPTION
              WHEN column_not_exists THEN
                NULL;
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