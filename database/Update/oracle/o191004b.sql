/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Badri
       date: 10/04/2019
   versions: 10.0.0.06
      issue: 37985
       desc: Missing Q_JOIN entry
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_rocord_exists number := 0;
BEGIN
  filename := 'o191004b';
  res := update_begin_step(filename, '10.0.0.06');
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
    Select count(*) into v_rocord_exists from Q_JOIN where JOIN_TABLE = 'RI_PO_LINE_ITEM_CLAUSE' and Q_TYPE = 'RI' and JOIN_TEXT = 'JOIN RI_PO_LINE_ITEM_CLAUSE ON ( RI_RECORD.BUSINESS_UNIT = RI_PO_LINE_ITEM_CLAUSE.BUSINESS_UNIT AND RI_RECORD.PO_NUMBER = RI_PO_LINE_ITEM_CLAUSE.PO_NUMBER AND RI_RECORD.LINE_NUMBER = RI_PO_LINE_ITEM_CLAUSE.PO_LINE AND RI_PO_LINE_ITEM_CLAUSE.RELEASE_NUM = RI_RECORD.RELEASE_NUM )';
	  if (v_rocord_exists = 0) then
      Execute Immediate
      'INSERT INTO Q_JOIN (JOIN_TABLE, Q_TYPE, JOIN_TEXT, JOIN_LEVEL) VALUES (''RI_PO_LINE_ITEM_CLAUSE'', ''RI'', ''JOIN RI_PO_LINE_ITEM_CLAUSE ON ( RI_RECORD.BUSINESS_UNIT = RI_PO_LINE_ITEM_CLAUSE.BUSINESS_UNIT AND RI_RECORD.PO_NUMBER = RI_PO_LINE_ITEM_CLAUSE.PO_NUMBER AND RI_RECORD.LINE_NUMBER = RI_PO_LINE_ITEM_CLAUSE.PO_LINE AND RI_PO_LINE_ITEM_CLAUSE.RELEASE_NUM = RI_RECORD.RELEASE_NUM )'', 1)';
    end if;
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