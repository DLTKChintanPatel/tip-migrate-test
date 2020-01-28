/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Dhaivat
       date: 09/09/2019
   versions: WEB
      issue: 
       desc: Add Sequence to G_DASHBOARD_CHART
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  seqval NUMBER;
  already_exists exception;
  pragma exception_init(already_exists, -955);
BEGIN
  filename := 'o190909a';
  res := update_begin_step(filename, '7.10.11');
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
	  SELECT (NVL(MAX(G_DASHBOARD_CHART_PK),0) + 1) INTO seqval FROM G_DASHBOARD_CHART;

    begin
      EXECUTE immediate('CREATE SEQUENCE G_DASHBOARD_CHART_SEQ MINVALUE 0 START WITH '||seqval||'INCREMENT BY 1 CACHE 20');
      exception
        WHEN already_exists THEN
        NULL;
    end;
	  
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