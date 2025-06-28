/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Riley
       date: 10/08/2020
   versions: 10.0.0.15
      issue: TWJ-1841
       desc: Populating AM_TYPE_KEY to give us a stable value across all versions of the AM_TYPE.
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_rocord_exists NUMBER := 0;

  lastBu varchar2(3 CHAR);
  lastType varchar2(10 CHAR);
  cnt number(10);
  
  CURSOR CHT IS SELECT * FROM AM_TYPE ORDER BY BUSINESS_UNIT, AUDIT_TYPE_CODE FOR UPDATE OF AM_TYPE_KEY;

BEGIN
  filename := 'o201008b';
  res := update_begin_step(filename, '10.0.0.15');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
		dbms_output.put_line(concat('execute ', filename));
        
        BEGIN
            cnt := 0;
            FOR REC IN CHT
            LOOP
                IF (REC.BUSINESS_UNIT <> lastBu OR REC.AUDIT_TYPE_CODE <> lastType OR lastBu is null) THEN
                    cnt := cnt + 1;
                    lastBu := REC.BUSINESS_UNIT;
                    lastType := REC.AUDIT_TYPE_CODE;
                END IF;
                UPDATE AM_TYPE SET AM_TYPE_KEY = cnt WHERE CURRENT OF CHT;
            END LOOP;
            
            cnt := cnt + 1;
            
            SELECT count(*) INTO v_rocord_exists FROM Z_GLOBAL_ID WHERE NAME = 'AM_TYPE_KEY';
            IF (v_rocord_exists > 0) THEN
              UPDATE Z_GLOBAL_ID SET NEXT_ID = cnt WHERE NAME = 'AM_TYPE_KEY';
            ELSE 
              INSERT INTO Z_GLOBAL_ID (NAME, NEXT_ID) VALUES ('AM_TYPE_KEY', cnt);
            END IF;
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