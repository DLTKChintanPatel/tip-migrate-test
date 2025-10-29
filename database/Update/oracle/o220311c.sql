/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 03/11/2022
   versions: 10.0.0.17
   issue: TWJ-7641
   desc:  Create new table G_CHAR_MNGMNT_PART_NUM_REL if not exists
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  editionable_error EXCEPTION;
	PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o220311c';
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
        'CREATE TABLE G_CHAR_MNGMNT_PART_NUM_REL (
        PART_NUMBER VARCHAR2(50 CHAR) NOT NULL,
        PART_REVISION VARCHAR2(20 CHAR),
        BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
        G_CHAR_MANAGEMENT_PK NUMBER(10,0) NOT NULL,
        G_CHAR_MNGMNT_PART_NUM_REL_PK NUMBER(10,0) NOT NULL,
        CONSTRAINT G_CHAR_MNGMNT_PART_NUM_REL_PK PRIMARY KEY (G_CHAR_MNGMNT_PART_NUM_REL_PK)
		)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 
      'CREATE UNIQUE INDEX G_CHAR_MNGMNT_PART_NUM_REL001 ON G_CHAR_MNGMNT_PART_NUM_REL (PART_NUMBER, PART_REVISION, G_CHAR_MANAGEMENT_PK,BUSINESS_UNIT)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
	  	  

        BEGIN
			execute immediate 
      'CREATE SEQUENCE G_CHAR_MNGMNT_PART_NUM_REL_SEQ  MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 
      'CREATE OR REPLACE TRIGGER G_CHAR_MNGMNT_PART_NUM_REL_TRG BEFORE INSERT ON G_CHAR_MNGMNT_PART_NUM_REL FOR EACH ROW WHEN ((NEW.G_CHAR_MNGMNT_PART_NUM_REL_PK IS NULL) OR (NEW.G_CHAR_MNGMNT_PART_NUM_REL_PK < 1)) BEGIN :NEW.G_CHAR_MNGMNT_PART_NUM_REL_PK := G_CHAR_MNGMNT_PART_NUM_REL_SEQ.NEXTVAL; END;';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
      WHEN editionable_error THEN 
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