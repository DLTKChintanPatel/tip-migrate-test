/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Munish Oberoi
       date: 07/11/2019
   versions: 7.10.9
      issue: Add an identity column in INT_SN_TRANS_TMP
       desc: 
 New Fields:

*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o190712a';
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
      Execute Immediate
      'alter table INT_SN_TRANS_TMP add SN_TRANS_TMP_ID number(10,0)';  
      
      
      Execute Immediate
      'update INT_SN_TRANS_TMP set SN_TRANS_TMP_ID = rownum';
      
      Execute Immediate
      'alter table INT_SN_TRANS_TMP add constraint INT_SN_TRANS_TMP_PK Primary Key(SN_TRANS_TMP_ID)';
      
      Execute Immediate
      'CREATE SEQUENCE INT_SN_TRANS_TMP_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
	  BEGIN
		   Execute Immediate
			'CREATE OR REPLACE TRIGGER INT_SN_TRANS_TMP_TRG BEFORE INSERT ON INT_SN_TRANS_TMP FOR EACH ROW WHEN ((NEW.SN_TRANS_TMP_ID IS NULL) OR (NEW.SN_TRANS_TMP_ID = 0)) BEGIN :NEW.SN_TRANS_TMP_ID := INT_SN_TRANS_TMP_SEQ.NEXTVAL; END;';
           EXCEPTION
            WHEN editionable_error THEN NULL;
      END;
      
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      WHEN table_not_exists THEN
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