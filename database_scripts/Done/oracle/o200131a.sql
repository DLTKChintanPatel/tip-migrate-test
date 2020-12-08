/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 01/31/2020
   versions: WEB
      issue: TQ-2010
       desc: Added HOST_MRP_TYPE column to STG_OPERATION
 New Fields: HOST_MRP_TYPE
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200131a';
  res := update_begin_step(filename, '10.0.0.10');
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
	  -- ----------------------------------------------------------------------
		BEGIN
		  Execute Immediate		
		  'ALTER TABLE STG_OPERATION ADD HOST_MRP_TYPE VARCHAR2(20 CHAR) DEFAULT ''TIPQA'' NOT NULL'; 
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
