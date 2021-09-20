/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/20/2021
   versions: 10.0.0.16
      issue: TWJ-4547
       desc: Alter the colums CONDITIONAL_FORMAT_ID in CONDITIONAL_FORMAT table as not null
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
	ex NUMBER;

BEGIN
  filename := 'o210920d';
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
		Select count(*) into ex
			from user_tab_cols
			where upper(column_name) = 'CONDITIONAL_FORMAT_ID' and upper(table_name) = 'CONDITIONAL_FORMAT';
			
		if (ex = 0) then
			execute immediate 'ALTER TABLE CONDITIONAL_FORMAT MODIFY CONDITIONAL_FORMAT_ID NOT NULL';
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