/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 05/22/2023
   versions: 10.0.0.17
      issue: TWJ-4619
       desc: Create table G_WO_OP_STEP_SERIAL_REL, 
            ADD Column STEP_QTY in table G_WORK_ORDER_OPERATION_STEPS
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o230522e';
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
      Execute Immediate
      'CREATE TABLE G_WO_OP_STEP_SERIAL_REL (
              OP_MIN_STEP_SN number(10,0) NOT NULL,
              G_SERIAL_ASSIGN_PK number(10,0) NOT NULL,
              R_STATUS varchar2(1) NOT NULL,
              WHO_MODIFIED varchar2(8) NULL,
              DATE_MODIFIED date NULL,
              BUSINESS_UNIT varchar2(3) NOT NULL,
              G_WO_OP_STEP_SERIAL_REL_PK number(10, 0) NOT NULL,
              CONSTRAINT G_WO_OP_STEP_SERIAL_REL_PK PRIMARY KEY (G_WO_OP_STEP_SERIAL_REL_PK)
          )';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;

    BEGIN
      Execute Immediate 'CREATE SEQUENCE "G_WO_OP_STEP_SERIAL_REL_SEQ"  MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
    
    BEGIN
      Execute Immediate
      'CREATE OR REPLACE TRIGGER G_WO_OP_STEP_SERIAL_REL_TRG
        BEFORE INSERT ON G_WO_OP_STEP_SERIAL_REL
        FOR EACH ROW
        WHEN ((NEW.G_WO_OP_STEP_SERIAL_REL_PK IS NULL) OR (NEW.G_WO_OP_STEP_SERIAL_REL_PK < 1)) BEGIN
          :NEW.G_WO_OP_STEP_SERIAL_REL_PK := G_WO_OP_STEP_SERIAL_REL_SEQ.NEXTVAL;
        END;';
      EXCEPTION
        WHEN editionable_error THEN NULL;
    END;

    BEGIN
      execute immediate 'CREATE INDEX G_WO_OP_STEP_SERIAL_REL001 on G_WO_OP_STEP_SERIAL_REL (OP_MIN_STEP_SN, G_SERIAL_ASSIGN_PK, BUSINESS_UNIT)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;

      
    BEGIN
    Execute Immediate 'ALTER TABLE G_WORK_ORDER_OPERATION_STEPS ADD STEP_QTY NUMBER(14, 4)';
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
/
Exit;