/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis
   date: 01/06/2021
   versions: 10.0.0.16
   issue: TWJ-1695
   desc:  Create new table RI_PWADMIN_EXT
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o210601a';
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
		'CREATE TABLE RI_PWADMIN_EXT (
			RI_PWADMIN_PK NUMBER(10,0) NOT NULL,
			BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
			SECURITY_GROUP VARCHAR2(10 CHAR)  NOT NULL,
			ALLOW_USER_TO_EDIT_SRC_INSP VARCHAR2(1 CHAR) DEFAULT ''T'' NOT NULL,
			CONSTRAINT RI_PWADMIN_EXT_PRIMARY PRIMARY KEY (RI_PWADMIN_PK)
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
