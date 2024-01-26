/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Riley
       date: 10/06/2020
   versions: 10.0.0.15
      issue: TWJ-1702
       desc: SRR Eng Rev - RI Process -> Inspection process approval completion prior to overall inspection completion.
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o201006b';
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
      --            Put all SQL statements here
      -- ----------------------------------------------------------------------

		  BEGIN
			Execute Immediate 'ALTER TABLE RI_PWADMIN ADD ALW_APPROVE_INSP VARCHAR2(1 CHAR)';
		  EXCEPTION
			WHEN column_exists THEN
			  NULL;
		  END;

		  BEGIN
			Execute Immediate 'ALTER TABLE RI_SETUP ADD REQ_APPR_PRIOR_COMPLETE VARCHAR2(1 CHAR)';
		  EXCEPTION
			WHEN column_exists THEN
			  NULL;
		  END;
		  
		  BEGIN
            Execute Immediate 'ALTER TABLE RI_RECORD ADD APPROVED_BY VARCHAR2(8 CHAR)';
          EXCEPTION
            WHEN column_exists THEN
              NULL;
          END;
		  
		  BEGIN
            Execute Immediate 'ALTER TABLE RI_RECORD ADD RI_APPROVED VARCHAR2(1 CHAR)';
          EXCEPTION
            WHEN column_exists THEN
              NULL;
          END;
		  
		  BEGIN
            Execute Immediate 'ALTER TABLE RI_RECORD ADD DATE_APPROVED DATE';
          EXCEPTION
            WHEN column_exists THEN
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