/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Paul K.
       date: 10/19/2020
   versions: 10.0.0.15
      issue: TWJ-1935
       desc: Changing default of APPLIES_TO_MFG_PLAN column and changing column values to 'T'
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o201019c';
  res := update_begin_step(filename, '10.0.0.15');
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

        EXECUTE IMMEDIATE 'ALTER TABLE G_OPERATION_EXT MODIFY (APPLIES_TO_MFG_PLAN VARCHAR2(1 CHAR) NOT NULL DEFAULT ''T'')';

        UPDATE G_OPERATION_EXT SET APPLIES_TO_MFG_PLAN = 'T';


	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
	  commit;
	  
    end;
  End If;	 
END;
/