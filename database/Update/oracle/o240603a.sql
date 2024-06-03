/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 06/03/2024
   versions: 10.18.2
   issue: 2154862
   desc: Update	SET AUDIT_APPROVED column when AUDIT_APPROVED, WHO_APPROVED, DATE_APPROVED columns are populated in AM_RECORD and AM_RECORD_HIST tables.

*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);  
BEGIN
  filename := 'o240603a';
  res := update_begin_step(filename, '10.18.2');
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
        EXECUTE IMMEDIATE
        'UPDATE AM_RECORD SET AUDIT_APPROVED = ''T'' WHERE WHO_APPROVED IS NOT NULL AND DATE_APPROVED IS NOT NULL AND AUDIT_APPROVED = ''F''';
		EXCEPTION
			WHEN table_not_exists THEN
				NULL;
			WHEN column_not_exists THEN
				NULL;
      END;
      
      BEGIN
        EXECUTE IMMEDIATE
        'UPDATE AM_RECORD_HIST SET AUDIT_APPROVED = ''T'' WHERE WHO_APPROVED IS NOT NULL AND DATE_APPROVED IS NOT NULL AND AUDIT_APPROVED = ''F''';
		EXCEPTION
			WHEN table_not_exists THEN
				NULL;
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