/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Chintan
       date: 02/14/2020
   versions: 10.0.0.10
      issue: 39658
       desc: Change findform in Assigned To and Task Assigned To
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200214i';
  res := update_begin_step(filename, '10.0.0.10');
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
		execute immediate 
		'UPDATE Q_TYPE_FIELDS
		SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''approvalFindForm''
		WHERE Q_FIELD_ID IN (33, 49, 119, 144, 342, 393)';
		
		execute immediate 
		'UPDATE Q_TYPE_QUICKFIELD
		SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''approvalFindForm''
		WHERE Q_FIELD_ID IN (33, 49, 393)';
		
		execute immediate
		'UPDATE Q_TYPE_FIELDS
		SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''approvalFindForm''
		WHERE Q_FIELD_ID IN (840, 841)';

	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;
	  
    end;
  End If;	 
END;
/

