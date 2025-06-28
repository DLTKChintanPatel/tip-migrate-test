/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 08/09/2019
   versions: WEB
      issue: 
       desc: This fixes the trigger for AM_RESULT / AM_RESULT_PK so that it doesn't fire if it's not needed. This is an Oracle only fix
 New Fields: 
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  trigger_does_not_exist EXCEPTION;
  PRAGMA EXCEPTION_INIT(trigger_does_not_exist, -4080);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o190809a';
  res := update_begin_step(filename, '7.10.10');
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
      EXECUTE IMMEDIATE 'DROP TRIGGER AM_RESULT_TRG';
    EXCEPTION WHEN trigger_does_not_exist THEN NULL;
    END;

    BEGIN
      Execute Immediate
      'CREATE OR REPLACE TRIGGER AM_RESULT_TRG BEFORE INSERT ON AM_RESULT FOR EACH ROW WHEN ((NEW.AM_RESULT_PK IS NULL) OR (NEW.AM_RESULT_PK < 1)) BEGIN :NEW.AM_RESULT_PK := AM_RESULT_SEQ.NEXTVAL; END;';
	  EXCEPTION WHEN editionable_error THEN NULL;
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