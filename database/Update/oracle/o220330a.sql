/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 03/30/2022
   versions: 10.0.0.17
      issue: TWJ-7773
       desc: Alter SN_BOM_UPPER003 index of SN_BOM_UPPER table
 
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  object_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
BEGIN
  filename := 'o220330a';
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
	  -- ----------------------------------------------------------------------

		BEGIN
		    Execute Immediate 'DROP INDEX SN_BOM_UPPER003';
		  EXCEPTION
		    WHEN object_not_exists THEN
		      NULL;
		END;
		
		BEGIN
			execute immediate 'CREATE INDEX SN_BOM_UPPER003 ON SN_BOM_UPPER (UL_PART_NUMBER, UL_PART_REV, WORK_ORDER, BOM_CONFIG_ID, BUSINESS_UNIT)';
		EXCEPTION
		  WHEN object_exists THEN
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