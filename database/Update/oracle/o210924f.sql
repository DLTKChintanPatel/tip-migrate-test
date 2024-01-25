/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/24/2021
   versions: 10.0.0.16
      issue: TWJ-4547
       desc: Update column OP_GROUP_NAME with valid data to the CONDITIONAL_FIELD table
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
	exn NUMBER;
	exd NUMBER;

BEGIN
  filename := 'o210924f';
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
		Select count(*) into exn
			from CONDITIONAL_FIELD
			where MODULE_TYPE = 'SN' and OP_GROUP_NAME = 'number';
			
		if (exn > 0) then
			UPDATE CONDITIONAL_FIELD SET OP_GROUP_NAME = 'numeric' WHERE MODULE_TYPE = 'SN' and OP_GROUP_NAME = 'number';
		end if;
		
		
		Select count(*) into exd
			from CONDITIONAL_FIELD
			where MODULE_TYPE = 'SN' and OP_GROUP_NAME = 'datetime';
			
		if (exd > 0) then
			UPDATE CONDITIONAL_FIELD SET OP_GROUP_NAME = 'tcmDate' WHERE MODULE_TYPE = 'SN' and OP_GROUP_NAME = 'datetime';
		end if;
		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
	  update_end_step(filename);
      COMMIT;
	  
    END;
  End If;	 
END;
/
Exit;