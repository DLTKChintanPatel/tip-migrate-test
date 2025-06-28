/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 07/29/2020
   versions: 10.0.0.14
      issue: TWJ-443
       desc: Populating CH_TYPE_KEY to give us a stable value across all versions of the CH_TYPE.
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;

  lastBu varchar2(3 CHAR);
  lastType varchar2(2 CHAR);
  cnt number(10);
  
  CURSOR CHT IS SELECT * FROM CH_TYPE ORDER BY BUSINESS_UNIT, CH_TYPE FOR UPDATE OF CH_TYPE_KEY;

BEGIN
  filename := 'o200729i';
  res := update_begin_step(filename, '10.0.0.14');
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
                IF (REC.BUSINESS_UNIT <> lastBu OR REC.CH_TYPE <> lastType OR lastBu is null) THEN
                    cnt := cnt + 1;
                    lastBu := REC.BUSINESS_UNIT;
                    lastType := REC.CH_TYPE;
                END IF;
                UPDATE CH_TYPE SET CH_TYPE_KEY = cnt WHERE CURRENT OF CHT;
            END LOOP;
            
            cnt := cnt + 1;
            INSERT INTO Z_GLOBAL_ID (NAME, NEXT_ID) VALUES ('CH_TYPE_KEY', cnt);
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