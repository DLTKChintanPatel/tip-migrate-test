/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/23/2020
   versions: 10.0.0.15
      issue: TWJ-1016
       desc: Create new history extension table SR_PART_NUM_STATUS_AUDIT_EXT
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o200923b';
  res := update_begin_step(filename, '10.0.0.15');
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
		'CREATE TABLE SR_PART_NUM_STATUS_AUDIT_EXT (
			SR_PART_NUMBER_STATUS_PK NUMBER(10,0) NOT NULL,
			SR_PART_NUM_STATUS_AUDIT_PK NUMBER(10,0) NOT NULL,
      SUPPLIER_REVISION NUMBER(10,0) NOT NULL,
      USES_SUB_TIER_SUPPLIERS VARCHAR2(1 CHAR),
			CONSTRAINT SR_PART_NUM_STAT_AUDIT_EXT_PK PRIMARY KEY (SR_PART_NUM_STATUS_AUDIT_PK)
		);';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate
		'CREATE INDEX SR_PART_NUM_STATUS_AUDIT_EXT01 ON SR_PART_NUM_STATUS_AUDIT_EXT (SR_PART_NUMBER_STATUS_PK, SUPPLIER_REVISION);';
	EXCEPTION
	  WHEN object_exists THEN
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