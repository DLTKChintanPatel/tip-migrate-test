/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/24/2021
   versions: 10.0.0.16
      issue: TWJ-4547
       desc: Populate data for CONDITIONAL_FORMAT_ID column
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
	ex NUMBER;
	zid NUMBER;
	oId VARCHAR(8);
	fName VARCHAR(255);
	mType VARCHAR(20);
	cnt NUMBER;
CURSOR cur IS 
	SELECT OWNER_ID, FORMAT_NAME, MODULE_TYPE FROM CONDITIONAL_FORMAT;

BEGIN
  filename := 'o210924c';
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
			Select count(*) into zid
				FROM Z_GLOBAL_ID WHERE NAME = 'CONDITIONAL_FORMAT_KEY';
			if (zid = 0) then
				cnt := 0;
			else
				SELECT NEXT_ID INTO cnt FROM Z_GLOBAL_ID WHERE NAME = 'CONDITIONAL_FORMAT_KEY';
			end if;
			
			
			OPEN cur; 
			LOOP 
				FETCH cur into oId, fName, mType;
					EXIT WHEN cur%notfound;
				BEGIN
					cnt := cnt + 1;
					
					UPDATE CONDITIONAL_FORMAT SET CONDITIONAL_FORMAT_ID = cnt 
					WHERE OWNER_ID = oId AND FORMAT_NAME = fName AND MODULE_TYPE = mType;
				END;
			END LOOP; 
			CLOSE cur;
			
			cnt := cnt + 1;
			
			if (zid = 0) then
				INSERT INTO Z_GLOBAL_ID (NAME, NEXT_ID) VALUES ('CONDITIONAL_FORMAT_KEY', cnt);
			else
				UPDATE Z_GLOBAL_ID SET NEXT_ID = cnt WHERE NAME = 'CONDITIONAL_FORMAT_KEY';
			end if;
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