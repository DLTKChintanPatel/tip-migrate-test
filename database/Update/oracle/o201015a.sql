/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 10/15/2020
   versions: 10.0.0.15
      issue: TWJ-962
       desc: Modify LABOR_HOURS, LABOR_COST, OTHER_COST fields of CA_SUPREC_POP_DETAIL and CA_SUPREC_POP_DETAIL_AUDIT to support two decimal precision.
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o201015a';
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
	  
  
    -- CA_SUPREC_POP_DETAIL --
    BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE CA_SUPREC_POP_DETAIL ADD LABOR_HOURS_2 NUMBER(6, 2)';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
		END;
    BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE CA_SUPREC_POP_DETAIL ADD LABOR_COST_2 NUMBER(7, 2)';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
		END;
    BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE CA_SUPREC_POP_DETAIL ADD OTHER_COST_2 NUMBER(10, 2)';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
		END;

    BEGIN
      EXECUTE IMMEDIATE 'UPDATE CA_SUPREC_POP_DETAIL SET LABOR_HOURS_2 = LABOR_HOURS, LABOR_COST_2 = LABOR_COST, OTHER_COST_2 = OTHER_COST';
    END;

    BEGIN
		  Execute Immediate 'ALTER TABLE CA_SUPREC_POP_DETAIL DROP COLUMN LABOR_HOURS';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
    BEGIN
		  Execute Immediate 'ALTER TABLE CA_SUPREC_POP_DETAIL DROP COLUMN LABOR_COST';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
    BEGIN
		  Execute Immediate 'ALTER TABLE CA_SUPREC_POP_DETAIL DROP COLUMN OTHER_COST';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;

    BEGIN
			  Execute Immediate 'ALTER TABLE CA_SUPREC_POP_DETAIL RENAME COLUMN LABOR_HOURS_2 TO LABOR_HOURS';
      EXCEPTION
        WHEN column_not_exists THEN
          NULL;
    END;
    BEGIN
			  Execute Immediate 'ALTER TABLE CA_SUPREC_POP_DETAIL RENAME COLUMN LABOR_COST_2 TO LABOR_COST';
      EXCEPTION
        WHEN column_not_exists THEN
          NULL;
    END;
    BEGIN
			  Execute Immediate 'ALTER TABLE CA_SUPREC_POP_DETAIL RENAME COLUMN OTHER_COST_2 TO OTHER_COST';
      EXCEPTION
        WHEN column_not_exists THEN
          NULL;
    END;

    
    -- CA_SUPREC_POP_DETAIL_AUDIT --
    BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE CA_SUPREC_POP_DETAIL_AUDIT ADD LABOR_HOURS_2 NUMBER(6, 2)';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
		END;
    BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE CA_SUPREC_POP_DETAIL_AUDIT ADD LABOR_COST_2 NUMBER(7, 2)';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
		END;
    BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE CA_SUPREC_POP_DETAIL_AUDIT ADD OTHER_COST_2 NUMBER(10, 2)';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
		END;

    BEGIN
      EXECUTE IMMEDIATE 'UPDATE CA_SUPREC_POP_DETAIL_AUDIT SET LABOR_HOURS_2 = LABOR_HOURS, LABOR_COST_2 = LABOR_COST, OTHER_COST_2 = OTHER_COST';
    END;

    BEGIN
		  Execute Immediate 'ALTER TABLE CA_SUPREC_POP_DETAIL_AUDIT DROP COLUMN LABOR_HOURS';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
    BEGIN
		  Execute Immediate 'ALTER TABLE CA_SUPREC_POP_DETAIL_AUDIT DROP COLUMN LABOR_COST';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
    BEGIN
		  Execute Immediate 'ALTER TABLE CA_SUPREC_POP_DETAIL_AUDIT DROP COLUMN OTHER_COST';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;

    BEGIN
			  Execute Immediate 'ALTER TABLE CA_SUPREC_POP_DETAIL_AUDIT RENAME COLUMN LABOR_HOURS_2 TO LABOR_HOURS';
      EXCEPTION
        WHEN column_not_exists THEN
          NULL;
    END;
    BEGIN
			  Execute Immediate 'ALTER TABLE CA_SUPREC_POP_DETAIL_AUDIT RENAME COLUMN LABOR_COST_2 TO LABOR_COST';
      EXCEPTION
        WHEN column_not_exists THEN
          NULL;
    END;
    BEGIN
			  Execute Immediate 'ALTER TABLE CA_SUPREC_POP_DETAIL_AUDIT RENAME COLUMN OTHER_COST_2 TO OTHER_COST';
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

Exit;