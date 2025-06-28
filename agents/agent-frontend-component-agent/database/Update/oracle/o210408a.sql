/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 04/08/2021
   versions: 10.0.0.16
      issue: TWJ-4608
       desc: Assoiciate Department Number linked to AFTER_RESP in CA_AGING table where AFTER_RESP is not null.
*/

DECLARE 
  filename VARCHAR(10);
  res NUMBER;
  caAgingSn NUMBER;
  department VARCHAR2(20 CHAR);
  
  CURSOR db_cursor is 
    SELECT CAA.CA_AGING_PK, AIB.DEPT_NUM 
	FROM CA_AGING CAA JOIN AC_IDS_BUM AIB 
	ON CAA.AFTER_RESP = AIB.LOGINID AND CAA.BUSINESS_UNIT = AIB.BUSINESS_UNIT
	WHERE CAA.AFTER_RESP IS NOT NULL;
  
BEGIN
  filename := 'o210408a';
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
		OPEN db_cursor; 
		LOOP 
			FETCH db_cursor into caAgingSn, department; 
				EXIT WHEN db_cursor%notfound;
			BEGIN
				UPDATE CA_AGING SET AFTER_DEPT = department WHERE CA_AGING_PK = caAgingSn;
			END;
	    END LOOP; 
	    CLOSE db_cursor; 

	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      COMMIT;
	  
    END;
  End If;	 
END;
/
Exit;