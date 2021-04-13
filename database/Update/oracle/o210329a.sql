/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis
   date: 29/03/2021
   versions: 10.0.0.16
   issue: TWJ-3743
   desc:  Create new table NC_PWADMIN_EXT
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o210329a';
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
		'CREATE TABLE NC_PWADMIN_EXT (
			NC_PWADMIN_PK NUMBER(10,0) NOT NULL,
			BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
			SECURITY_GROUP VARCHAR2(10 CHAR)  NOT NULL,
			ALLOW_MODIFY_NC_WORKFLOW VARCHAR2(1 CHAR) DEFAULT ''T'' NOT NULL,
			CONSTRAINT NC_PWADMIN_EXT_PRIMARY PRIMARY KEY (NC_PWADMIN_PK)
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
