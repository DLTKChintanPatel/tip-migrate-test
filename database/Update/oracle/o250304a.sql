/*
	Quality Database Modification SQL Script
	Copyright (C) TIP Technologies, Inc. 1989-2025
	mods by: Enosis
	date: 03/04/2025
	versions: 10.19
	issue: 2336412
	desc: This script updates the database by removing bad data from the 
          G_SAMPLE_PLANS_EXT table and add a unique index for the column G_SAMPLE_PLANS_PK
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o250304a';
  res := update_begin_step(filename, '10.19');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------

        -- Remove multiple record having same G_SAMPLE_PLANS_PK keeping the latest revised one from G_SAMPLE_PLANS_EXT table
        BEGIN
        EXECUTE IMMEDIATE 
            'DELETE FROM G_SAMPLE_PLANS_EXT
            WHERE ROWID IN (
                SELECT rid
                FROM (
                    SELECT ROWID AS rid, G_SAMPLE_PLANS_PK, DATE_REVISED,
                        ROW_NUMBER() OVER (PARTITION BY G_SAMPLE_PLANS_PK ORDER BY DATE_REVISED DESC) AS rn
                    FROM G_SAMPLE_PLANS_EXT
                )
                WHERE rn > 1
            )';
        EXCEPTION
            WHEN table_not_exists THEN NULL;
        END;
	  

        -- Create a unique index on G_SAMPLE_PLANS_EXT table to prevent multiple entries for same G_SAMPLE_PLANS_PK
        BEGIN
        EXECUTE IMMEDIATE 
            'CREATE UNIQUE INDEX G_SAMPLE_PLANS_EXT_PK ON G_SAMPLE_PLANS_EXT (G_SAMPLE_PLANS_PK)';
        EXCEPTION
            WHEN object_exists THEN NULL;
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