/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
   mods by: Enosis
   date: 08/08/2023
   versions: WEB
   issue: 1906978
   desc: Add Column1, Column2, Column3 columns to RI_TRANSACT_HIST table.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  
BEGIN
  filename := 'o230808a';
  res := update_begin_step(filename, '10.0.0.17');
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
		'ALTER TABLE RI_TRANSACT_HIST ADD CUSTOM1 VARCHAR2(50 CHAR)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE RI_TRANSACT_HIST ADD CUSTOM2 VARCHAR2(50 CHAR)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE RI_TRANSACT_HIST ADD CUSTOM3 VARCHAR2(50 CHAR)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
      commit;

    end;
  End If;
END;
/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o230808a';
  res := update_begin_step(filename, '10.0.0.17');
  if res = 0 then
    Begin
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------
		
		BEGIN
        Execute Immediate
        'UPDATE RI_TRANSACT_HIST RTH
			SET (CUSTOM1, CUSTOM2, CUSTOM3) = (SELECT RT.CUSTOM1, RT.CUSTOM2, RT.CUSTOM3
                    FROM RI_TRANSACT RT
                    WHERE RT.RI_TRANSACT_SN = RTH.RI_TRANSACT_SN 
						AND RT.BUSINESS_UNIT = RTH.BUSINESS_UNIT
						AND RT.REVISION = RTH.REVISION)
			 WHERE EXISTS (
				SELECT 1
					FROM RI_TRANSACT RT
                    WHERE RT.RI_TRANSACT_SN = RTH.RI_TRANSACT_SN 
						AND RT.BUSINESS_UNIT = RTH.BUSINESS_UNIT
						AND RT.REVISION = RTH.REVISION)';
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