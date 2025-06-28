/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/20/2021
   versions: WEB
      issue: TWJ-5802
       desc: Convert AM_AUDIT_TO_CRIT_HIST.DATE_MODIFIED datetime values to UTC date time
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  currentfilename varchar(15);
  table_does_not_exist EXCEPTION;
  version varchar(10);
  PRAGMA EXCEPTION_INIT(table_does_not_exist, -942);
BEGIN
  filename := 'o211220a';
  version := '10.0.0.16';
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


        currentfilename := 'o210903b28';
        res := update_begin_step(currentfilename, version);
        IF res = 0 then
        BEGIN
            BEGIN 
                Execute Immediate 'UPDATE AM_AUDIT_TO_CRIT_HIST 
                SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
                WHERE DATE_MODIFIED IS NOT NULL';
            EXCEPTION
            WHEN table_does_not_exist THEN
            NULL;
            END;
            update_end_step(currentfilename);
            commit;
        END;
        END IF;

		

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