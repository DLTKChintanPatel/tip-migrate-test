/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 03/24/2020
   versions: 10.0.0.11
      issue: TQ-1630
       desc: Modifying existing base tables and adding attachment functionality
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o200324b';
  res := update_begin_step(filename, '10.0.0.11');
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
          Execute Immediate 'ALTER TABLE STG_GT_CAL_RECORD RENAME COLUMN  STG_GT_CAL_RECORD_PK TO STG_GT_CAL_RECORD_ID';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;
       
        BEGIN
          Execute Immediate 'ALTER TABLE STG_GT_CAL_RECORD DROP COLUMN  CAL_RECORD_MTSN';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;
       
       BEGIN
	      Execute Immediate 'ALTER TABLE STG_GT_CAL_RECORD ADD CAL_RECORD_MEMO_TEXT CLOB';
	    EXCEPTION
	      WHEN column_exists THEN
	        NULL;
	    END;

		execute immediate
		'ALTER TABLE STG_GT_CAL_STD_USED ADD CONSTRAINT STG_GT_CAL_STD_USED_PK PRIMARY KEY (STG_GT_CAL_STD_USED_PK)';
		
		execute immediate
		'CREATE SEQUENCE STG_GT_CAL_STD_USED_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
		
		execute immediate
		'CREATE OR REPLACE TRIGGER STG_GT_CAL_STD_USED_TRG BEFORE INSERT ON STG_GT_CAL_STD_USED FOR EACH ROW WHEN ((NEW.STG_GT_CAL_STD_USED_PK IS NULL) OR (NEW.STG_GT_CAL_STD_USED_PK < 1)) BEGIN :NEW.STG_GT_CAL_STD_USED_PK := STG_GT_CAL_STD_USED_SEQ.NEXTVAL; END;';
	
		BEGIN
          Execute Immediate 'ALTER TABLE STG_GT_CAL_RECORD DROP COLUMN ATTACHMENT_GRP';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;
       
       BEGIN
	      Execute Immediate 'ALTER TABLE STG_GT_CAL_RECORD ADD FILE_ATTACHMENT BLOB';
	    EXCEPTION
	      WHEN column_exists THEN
	        NULL;
	    END;
       
       BEGIN
	      Execute Immediate 'ALTER TABLE STG_GT_CAL_RECORD ADD ATTACHMENT_FILE_NAME VARCHAR2(100 char)';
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