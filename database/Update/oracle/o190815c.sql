/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: mwi
       date: 08/15/2019
   versions: 7.10
      issue: 
       desc: Add triggers to TCM attachment and memo tables
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  trigger_exists exception;
  pragma exception_init(trigger_exists, -38824);
BEGIN
  filename := 'o190815c';
  res := update_begin_step(filename, '7.10.11');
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
	  begin
		  Execute Immediate
		  'CREATE OR REPLACE TRIGGER TCM_CRIT_ATTACH_TRG BEFORE INSERT ON TCM_CRIT_ATTACH FOR EACH ROW WHEN ((NEW.TCM_CRIT_ATTACH_PK IS NULL) OR (NEW.TCM_CRIT_ATTACH_PK < 1)) BEGIN :NEW.TCM_CRIT_ATTACH_PK := TCM_CRIT_ATTACH_SEQ.NEXTVAL; END;';
	  exception
       WHEN trigger_exists THEN
        NULL;
      end;
	  
	  begin
		  Execute Immediate
		  'CREATE OR REPLACE TRIGGER TCM_GRP_TO_ATTACH_TRG BEFORE INSERT ON TCM_GRP_TO_ATTACH FOR EACH ROW WHEN ((NEW.TCM_GRP_TO_ATTACH_PK IS NULL) OR (NEW.TCM_GRP_TO_ATTACH_PK < 1)) BEGIN :NEW.TCM_GRP_TO_ATTACH_PK := TCM_GRP_TO_ATTACH_SEQ.NEXTVAL; END;';
	  exception
       WHEN trigger_exists THEN
        NULL;
      end;
	  
	  begin
		  Execute Immediate
		  'CREATE OR REPLACE TRIGGER TCM_MEMO_HIST_TRG BEFORE INSERT ON TCM_MEMO_HIST FOR EACH ROW WHEN ((NEW.TCM_MEMO_HIST_PK IS NULL) OR (NEW.TCM_MEMO_HIST_PK < 1)) BEGIN :NEW.TCM_MEMO_HIST_PK := TCM_MEMO_HIST_SEQ.NEXTVAL; END;';
	  exception
       WHEN trigger_exists THEN
        NULL;
      end;
	  
	  begin
		  Execute Immediate
		  'CREATE OR REPLACE TRIGGER TCM_MEMO_TEXT_TRG BEFORE INSERT ON TCM_MEMO_TEXT FOR EACH ROW WHEN ((NEW.TCM_MEMO_TEXT_PK IS NULL) OR (NEW.TCM_MEMO_TEXT_PK < 1)) BEGIN :NEW.TCM_MEMO_TEXT_PK := TCM_MEMO_TEXT_SEQ.NEXTVAL; END;';
	  exception
       WHEN trigger_exists THEN
        NULL;
      end;
	  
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