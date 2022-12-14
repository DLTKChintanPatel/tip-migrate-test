/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Chintan
   date: 12/13/2022
   versions: 10.0.0.17
   issue: TWJ-4692 
   desc:  Add new column DFLT_LOCATION_ACCEPT to STG_ITEM_MASTER table
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o221213b';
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
        EXECUTE IMMEDIATE 'ALTER TABLE STG_ITEM_MASTER ADD DFLT_LOCATION_ACCEPT VARCHAR2(60 CHAR)';
      EXCEPTION
        WHEN column_exists THEN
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