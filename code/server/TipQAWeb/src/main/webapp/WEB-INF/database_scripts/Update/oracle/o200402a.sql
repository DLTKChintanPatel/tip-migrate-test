/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: tab
       date: 04/02/2020
   versions: 10.0.0.11
      issue: 40283
       desc: Point Part Number Status field at the actual SR Part Number Status Supplier Status field,
	         delete Supplier Status from the SR Master Query Relation section, and add Supplier Status
			 as a fast find query for SR Master Query.
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200402a';
  res := update_begin_step(filename, '10.0.0.11');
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
		
		Execute Immediate
		'UPDATE Q_FIELD SET DB_FIELD = ''SR_PART_NUMBER_STATUS.SUPPLIER_STATUS'' WHERE ID = 14';
		Execute Immediate
		'DELETE FROM Q_TYPE_FIELDS WHERE Q_FIELD_ID = 341';
		Execute Immediate
		'INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES (''SM'', 7, 11, NULL, NULL, NULL)';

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