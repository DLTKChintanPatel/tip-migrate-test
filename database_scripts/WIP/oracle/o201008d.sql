/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Riley
       date: 10/08/2020
   versions: 10.0.0.15
      issue: TWJ-1841
       desc: Populating IP_TYPE_KEY to give us a stable value across all versions of the IP_TYPE.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;

  lastBu varchar2(3 CHAR);
  lastType varchar2(2 CHAR);
  cnt number(10);
  
  CURSOR CHT IS SELECT * FROM IP_TYPE ORDER BY BUSINESS_UNIT, TYPE_CODE FOR UPDATE OF IP_TYPE_KEY;

BEGIN
  filename := 'o201008d';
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
                IF (REC.BUSINESS_UNIT <> lastBu OR REC.TYPE_CODE <> lastType OR lastBu is null) THEN
                    cnt := cnt + 1;
                    lastBu := REC.BUSINESS_UNIT;
                    lastType := REC.TYPE_CODE;
                END IF;
                UPDATE IP_TYPE SET IP_TYPE_KEY = cnt WHERE CURRENT OF CHT;
            END LOOP;
            
            cnt := cnt + 1;
            INSERT INTO Z_GLOBAL_ID VALUES ('IP_TYPE_KEY', cnt);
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