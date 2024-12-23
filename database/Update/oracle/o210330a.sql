/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis
   date: 30/03/2021
   versions: 10.0.0.16
   issue: TWJ-3743
   desc:  Create Missing NC_PWADMIN_EXT records 
*/


DECLARE 
	filename varchar(10);
	res NUMBER;
	object_exists EXCEPTION;
	NcPwadminPk NUMBER(10,0);
	BusinessUnit VARCHAR2(3 CHAR);
	SecurityGroup VARCHAR(10 CHAR);
	CURSOR NcPwadminCursor IS
	SELECT NC_PWADMIN_PK, BUSINESS_UNIT, SECURITY_GROUP FROM NC_PWADMIN;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o210330a';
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

		OPEN NcPwadminCursor;
		LOOP
			FETCH NcPwadminCursor INTO NcPwadminPk, BusinessUnit, SecurityGroup;
			EXIT WHEN NcPwadminCursor%notfound;    
			DECLARE record_exists number := 0;
			BEGIN
				SELECT COUNT(*) INTO record_exists FROM NC_PWADMIN_EXT WHERE NC_PWADMIN_PK = NcPwadminPk;
				IF(record_exists = 0) THEN
					INSERT INTO NC_PWADMIN_EXT (NC_PWADMIN_PK, BUSINESS_UNIT, SECURITY_GROUP, ALLOW_MODIFY_NC_WORKFLOW) VALUES(NcPwadminPk, BusinessUnit, SecurityGroup, 'T');
				END IF;
			END;
		END LOOP;
		CLOSE NcPwadminCursor; 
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
