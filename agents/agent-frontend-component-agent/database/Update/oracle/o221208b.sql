/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 12/05/2022
   versions: 10.0.0.17
   issue: TWJ-8498
   desc:  Create new table G_WORK_ORDER_CALL_BOARD for dashboard callboard related data
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o221205a';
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
		execute immediate 
        
		'CREATE TABLE G_WORK_ORDER_CALL_BOARD (
            G_WORK_ORDER_CALL_BOARD_PK NUMBER(10, 0) NOT NULL,
            WORK_ORDER VARCHAR2(50) NOT NULL,
            BUSINESS_UNIT VARCHAR2(3) NOT NULL,
            APPROVAL_GROUP VARCHAR2(8) NOT NULL,
			DATE_ADDED DATE NOT NULL,
            R_STATUS VARCHAR2(1) NOT NULL,
			STEP_ORDER NUMBER(10,0) NOT NULL,
			STEP_ORDER_SUB NUMBER(10,0) NOT NULL,
          	CONSTRAINT G_WORK_ORDER_CALL_BOARD_PK PRIMARY KEY (G_WORK_ORDER_CALL_BOARD_PK)
			)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 
      		'CREATE INDEX G_WORK_ORDER_CALL_BOARD001 ON G_WORK_ORDER_CALL_BOARD (WORK_ORDER, BUSINESS_UNIT, R_STATUS, STEP_ORDER, STEP_ORDER_SUB)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 
      		'CREATE INDEX G_WORK_ORDER_CALL_BOARD002 ON G_WORK_ORDER_CALL_BOARD (APPROVAL_GROUP, BUSINESS_UNIT, R_STATUS, WORK_ORDER)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
	  	  

        BEGIN
			execute immediate 
      'CREATE SEQUENCE G_WORK_ORDER_CALL_BOARD_SEQ  MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 
      'CREATE OR REPLACE TRIGGER G_WORK_ORDER_CALL_BOARD_TRG BEFORE INSERT ON G_WORK_ORDER_CALL_BOARD FOR EACH ROW WHEN ((NEW.G_WORK_ORDER_CALL_BOARD_PK IS NULL) OR (NEW.G_WORK_ORDER_CALL_BOARD_PK < 1)) BEGIN :NEW.G_WORK_ORDER_CALL_BOARD_PK := G_WORK_ORDER_CALL_BOARD_SEQ.NEXTVAL; END;';
		EXCEPTION
		  WHEN object_exists THEN NULL;
		  WHEN editionable_error THEN NULL;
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