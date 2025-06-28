/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 10/13/2020
   versions: WEB
      issue: TWJ-1839
       desc: New Table G_MOTD_EXT
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o201013c';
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
		'CREATE TABLE G_MOTD_EXT (
			MOTD_SN NUMBER(10,0) NOT NULL,
			BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
			G_MOTD_PK NUMBER(10,0) NOT NULL,
			APPLIES_TO_APQ VARCHAR2(1 CHAR) NOT NULL,
			CONSTRAINT G_MOTD_EXT_PK PRIMARY KEY (G_MOTD_PK)
		)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate 'CREATE UNIQUE INDEX G_MOTD_EXT001 ON G_MOTD_EXT (  MOTD_SN , BUSINESS_UNIT )';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate
		'INSERT INTO G_MOTD_EXT (MOTD_SN, BUSINESS_UNIT, G_MOTD_PK, APPLIES_TO_APQ) 
			SELECT MOTD_SN, BUSINESS_UNIT, G_MOTD_PK, ''F'' FROM G_MOTD
			WHERE G_MOTD_PK NOT IN (SELECT G_MOTD_PK FROM G_MOTD_EXT)';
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