/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis
   date: 03/06/2021
   versions: 10.0.0.16
   issue: TWJ-1695
   desc:  Create Missing RI_PWADMIN_EXT records 
*/


DECLARE 
	filename varchar(10);
	res NUMBER;
	object_exists EXCEPTION;
	RiPwadminPk NUMBER(10,0);
	BusinessUnit VARCHAR2(3 CHAR);
	SecurityGroup VARCHAR(10 CHAR);
	CURSOR RiPwadminCursor IS
	SELECT RI_PWADMIN_PK, BUSINESS_UNIT, SECURITY_GROUP FROM RI_PWADMIN;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o210603b';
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

		OPEN RiPwadminCursor;
		LOOP
			FETCH RiPwadminCursor INTO RiPwadminPk, BusinessUnit, SecurityGroup;
			EXIT WHEN RiPwadminCursor%notfound;    
			DECLARE record_exists number := 0;
			BEGIN
				SELECT COUNT(*) INTO record_exists FROM RI_PWADMIN_EXT WHERE RI_PWADMIN_PK = RiPwadminPk;
				IF(record_exists = 0) THEN
					INSERT INTO RI_PWADMIN_EXT VALUES(RiPwadminPk, BusinessUnit, SecurityGroup, 'T');
				END IF;
			END;
		END LOOP;
		CLOSE RiPwadminCursor; 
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
