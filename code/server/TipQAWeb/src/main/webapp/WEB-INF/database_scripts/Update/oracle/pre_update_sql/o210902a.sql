/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/02/2021
   versions: 10.0.0.16
      issue: TWJ-4543
       desc: Add new Business Unit Extension table And added new column to G_INTERFACE_PROFILE table 
	   to support timezone feature
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
 
BEGIN
  filename := 'o210902a';
  res := update_begin_step(filename, '10.0.0.16');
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
		  'CREATE TABLE G_BUSINESS_UNIT_EXT (
			G_BUSINESS_UNIT_PK NUMBER(10,0) NOT NULL,
			BUSINESS_UNIT VARCHAR2(3 CHAR)  NOT NULL,
			BUSINESS_UNIT_REV NUMBER(10,0) NOT NULL,
			TIME_ZONE_ID VARCHAR2(35 CHAR)  DEFAULT ''UTC'' NOT NULL
		  )';
	  EXCEPTION
	  WHEN object_exists THEN
		NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE G_INTERFACE_PROFILE ADD TIME_ZONE_ID VARCHAR2(35 CHAR) DEFAULT ''UTC'' NOT NULL';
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