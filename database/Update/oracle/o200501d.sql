/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 05/01/2020
   versions: 10.0.0.12
      issue: TQ-2618
       desc: Remove erroneous data from and add Unique Index to RI_CLAUSE_TO_CRIT_EXT
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt INTEGER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  table_does_not_exist EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_does_not_exist, -942);
  v_pk_exists number := 0;
BEGIN
  filename := 'o200501d';
  res := update_begin_step(filename, '10.0.0.12');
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
			BEGIN
				Execute IMMEDIATE 'DELETE FROM RI_CLAUSE_TO_CRIT_EXT
									WHERE NOT EXISTS (
										SELECT * FROM (
											SELECT RI_CLAUSE_TO_CRIT_PK CRITPK,  MAX(DATE_REVISED) MAXDATEREVISED
											FROM RI_CLAUSE_TO_CRIT_EXT
											GROUP BY(RI_CLAUSE_TO_CRIT_PK)
											) MAXQUERY
										WHERE RI_CLAUSE_TO_CRIT_EXT.RI_CLAUSE_TO_CRIT_PK = MAXQUERY.CRITPK 
										AND RI_CLAUSE_TO_CRIT_EXT.DATE_REVISED = MAXQUERY.MAXDATEREVISED
									)';
			SELECT count(*) into v_pk_exists FROM all_constraints 
			  WHERE upper(table_name) = 'RI_COMM_TO_CRIT_EXT' 
			  AND CONSTRAINT_NAME = 'RI_COMM_TO_CRIT_EXT_PK'
			  AND CONSTRAINT_TYPE = 'P';
			if (v_pk_exists = 0) then
				Execute Immediate 'ALTER TABLE RI_CLAUSE_TO_CRIT_EXT ADD CONSTRAINT RI_CLAUSE_TO_CRIT_EXT_PK PRIMARY KEY (RI_CLAUSE_TO_CRIT_PK)';
			end if;
	   		EXCEPTION
	   			WHEN table_does_not_exist THEN
	        		NULL;
			END;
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