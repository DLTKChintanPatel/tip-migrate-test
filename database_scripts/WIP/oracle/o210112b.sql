/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: tab
   date: 01/12/2021
   versions: 10.0.0.15
   issue: TWJ-969
   desc: Change IP_CRITERIA.VALIDATE_ALPHANUM_VAL and IP_CRITERIA.CONFIGURATION_REPORTABLE
         to be NOT NULL and DEFAULT 'F'. Also create ALPHA_NUMERIC_TARGET and CONFIGURATION_REPORTABLE
		 for IP_CRITERIA_HIST.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  validate_alphanum_val_n user_tab_columns.nullable%type;
  validate_alphanum_val_hist_n user_tab_columns.nullable%type;
  configuration_reportable_n user_tab_columns.nullable%type;
  column_not_exists EXCEPTION;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o210112by';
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
        SELECT nullable INTO validate_alphanum_val_n
	    FROM user_tab_columns
	    WHERE table_name = 'IP_CRITERIA'
	    AND   column_name = 'VALIDATE_ALPHANUM_VAL';

	    IF validate_alphanum_val_n = 'N' then
          EXECUTE IMMEDIATE 'ALTER TABLE IP_CRITERIA ADD CONSTRAINT VALIDATE_ALPHANUM_VAL_D DEFAULT ''F'' FOR VALIDATE_ALPHANUM_VAL';
          EXECUTE IMMEDIATE 'UPDATE IP_CRITERIA SET VALIDATE_ALPHANUM_VAL = ''F'' WHERE VALIDATE_ALPHANUM_VAL IS NULL';
          COMMIT;
          EXECUTE IMMEDIATE 'ALTER TABLE IP_CRITERIA ALTER COLUMN VALIDATE_ALPHANUM_VAL VARCHAR2(1 CHAR) NOT NULL';
        END IF;
      EXCEPTION
        WHEN column_not_exists THEN
          NULL;
      END;
      
      BEGIN
        SELECT nullable INTO validate_alphanum_val_hist_n
	    FROM user_tab_columns
	    WHERE table_name = 'IP_CRITERIA_HIST'
	    AND   column_name = 'VALIDATE_ALPHANUM_VAL';

	    IF validate_alphanum_val_n = 'N' then
          EXECUTE IMMEDIATE 'ALTER TABLE IP_CRITERIA_HIST ADD CONSTRAINT VALIDATE_ALPHANUM_VAL_D DEFAULT ''F'' FOR VALIDATE_ALPHANUM_VAL';
          EXECUTE IMMEDIATE 'UPDATE IP_CRITERIA_HIST SET VALIDATE_ALPHANUM_VAL = ''F'' WHERE VALIDATE_ALPHANUM_VAL IS NULL';
          COMMIT;
          EXECUTE IMMEDIATE 'ALTER TABLE IP_CRITERIA_HIST ALTER COLUMN VALIDATE_ALPHANUM_VAL VARCHAR2(1 CHAR) NOT NULL';
        END IF;
      EXCEPTION
        WHEN column_not_exists THEN
          NULL;
      END;
     
      BEGIN
        SELECT nullable INTO configuration_reportable_n
	    FROM user_tab_columns
	    WHERE table_name = 'IP_CRITERIA'
	    AND   column_name = 'CONFIGURATION_REPORTABLE';
        
	    IF configuration_reportable_n = 'N' then
	      EXECUTE IMMEDIATE 'ALTER TABLE IP_CRITERIA ADD CONSTRAINT CONFIGURATION_REPORTABLE_D DEFAULT ''F'' FOR CONFIGURATION_REPORTABLE';
          EXECUTE IMMEDIATE 'UPDATE IP_CRITERIA SET CONFIGURATION_REPORTABLE = ''F'' WHERE CONFIGURATION_REPORTABLE IS NULL';
          COMMIT;
          EXECUTE IMMEDIATE 'ALTER TABLE IP_CRITERIA ALTER COLUMN VALIDATE_ALPHANUM_VAL VARCHAR2(1 CHAR) NOT NULL';
        END IF;
      EXCEPTION
        WHEN column_not_exists THEN
          NULL;
      END;
     
      BEGIN
        SELECT nullable INTO configuration_reportable_n
	    FROM user_tab_columns
	    WHERE table_name = 'IP_CRITERIA_HIST'
	    AND   column_name = 'CONFIGURATION_REPORTABLE';
        
	    IF configuration_reportable_n = 'N' then
	      EXECUTE IMMEDIATE 'ALTER TABLE IP_CRITERIA_HIST ADD CONSTRAINT CONFIGURATION_REPORTABLE_D DEFAULT ''F'' FOR CONFIGURATION_REPORTABLE';
          EXECUTE IMMEDIATE 'UPDATE IP_CRITERIA_HIST SET CONFIGURATION_REPORTABLE = ''F'' WHERE CONFIGURATION_REPORTABLE IS NULL';
          COMMIT;
          EXECUTE IMMEDIATE 'ALTER TABLE IP_CRITERIA_HIST ALTER COLUMN VALIDATE_ALPHANUM_VAL VARCHAR2(1 CHAR) NOT NULL';
        END IF;
      EXCEPTION
        WHEN column_not_exists THEN
          NULL;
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