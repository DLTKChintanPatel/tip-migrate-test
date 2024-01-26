/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/17/2020
   versions: 10.0.0.15
      issue: TWJ-1008
      desc: Create new table IP_TYPE_EXT
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o200917a';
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
			'CREATE TABLE IP_TYPE_EXT (
				IP_TYPE_PK NUMBER(10,0) NOT NULL,
				TYPE_CODE VARCHAR2(10 CHAR) NOT NULL,
				TYPE_REV NUMBER(10,0) NOT NULL,
				BUSINESS_UNIT VARCHAR2(3 CHAR)  NOT NULL,
				INVOKE_TRACEABILITY_CONTROL_IP VARCHAR2(1 CHAR) DEFAULT ''P'' NOT NULL,
				CONSTRAINT IP_TYPE_EXT_PK PRIMARY KEY (IP_TYPE_PK)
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
