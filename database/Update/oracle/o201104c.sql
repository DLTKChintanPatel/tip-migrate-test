/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Riley
       date: 11/04/2020
   versions: 10.0.0.15
      issue: TWJ-1761
       desc: TIPWEB GT Module - remove M (min sample size) option for preload type
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o201104c';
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

        update gt_cal_criteria
        set preload_qty_type = '1'
        where preload_qty_type not in ('1', 'S');
        
        update gt_cal_criteria
        set number_rows_per_piece = null
        where preload_qty_type = '1';

        update gt_comm_crit
        set preload_qty_type = '1'
        where preload_qty_type not in ('1', 'S');
        
        update gt_comm_crit
        set number_rows_per_piece = null
        where preload_qty_type = '1';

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