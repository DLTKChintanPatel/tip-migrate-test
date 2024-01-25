/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 10/15/2020
   versions: 10.0.0.15
   issue: TWJ-962
   desc: Modify LABOR_HOURS, LABOR_COST, OTHER_COST fields of CA_SUPREC_POP_DETAIL and CA_SUPREC_POP_DETAIL_AUDIT
		 to support two decimal precision
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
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
	  
    BEGIN
      EXECUTE IMMEDIATE 'ALTER TABLE CA_SUPREC_POP_DETAIL MODIFY LABOR_HOURS NUMBER(6,2)';
      EXECUTE IMMEDIATE 'ALTER TABLE CA_SUPREC_POP_DETAIL MODIFY LABOR_COST NUMBER(7,2)';
	  EXECUTE IMMEDIATE 'ALTER TABLE CA_SUPREC_POP_DETAIL MODIFY OTHER_COST NUMBER(10,2)';
	  
	  EXECUTE IMMEDIATE 'ALTER TABLE CA_SUPREC_POP_DETAIL_AUDIT MODIFY LABOR_HOURS NUMBER(6,2)';
      EXECUTE IMMEDIATE 'ALTER TABLE CA_SUPREC_POP_DETAIL_AUDIT MODIFY LABOR_COST NUMBER(7,2)';
	  EXECUTE IMMEDIATE 'ALTER TABLE CA_SUPREC_POP_DETAIL_AUDIT MODIFY OTHER_COST NUMBER(10,2)';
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