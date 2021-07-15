/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Selva
       date: 07/13/2021
   versions: 10.0.0.16
      issue: TWJ-4719
      desc: Create new table G_ITEM_MASTER_INT_CONTROL
*/

set serveroutput on;

DECLARE
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'fleetmanagement_gitemmasterintcontrol';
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
		BEGIN
			Execute Immediate
			'CREATE TABLE G_ITEM_MASTER_INT_CONTROL (
				G_ITEM_MASTER_INT_CONTROL_PK NUMBER(10,0) NOT NULL,
				PART_NUMBER VARCHAR2(50 CHAR) NOT NULL,
				BUSINESS_UNIT VARCHAR2(3 CHAR)  NOT NULL,
				INT_CONTROL_ITEM VARCHAR2(1 CHAR),
        FOR_MTBF_REPORTING VARCHAR2(1 CHAR),
        USE_INT_VAL NUMBER(10,0) NULL,
        USE_WARNAT_VAL NUMBER(10,0) NULL,
        USE_LIFE_LIMIT_CHECK VARCHAR2(1 CHAR),
        USE_LIFE_LIMIT_VAL NUMBER(10,0) NULL,
        USE_LIFE_LIMIT_WARN_AT_VAL NUMBER(10,0) NULL,
        HR_INT_VAL NUMBER(10,0) NULL,
        HR_WARNAT_VAL NUMBER(10,0) NULL,
        HR_LIFE_LIMIT_CHECK VARCHAR2(1 CHAR),
        HR_LIFE_LIMIT_VAL NUMBER(10,0) NULL,
        HR_LIFE_LIMIT_WARN_AT_VAL NUMBER(10,0) NULL,
				CONSTRAINT G_ITEM_MASTER_INT_CONTROL_PK PRIMARY KEY (G_ITEM_MASTER_INT_CONTROL_PK)
			)';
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
