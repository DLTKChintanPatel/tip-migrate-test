/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/21/2019
      issue: TQ-594
       desc: Rename column from MINIMUM_WARMUP_DAYS to  MINIMUM_WARMUP_MINUTES  G_ITEM_MASTER_EXT table.
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190826a';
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
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'MINIMUM_WARMUP_MINUTES'
		  and upper(table_name) = 'G_ITEM_MASTER_EXT';
	  if (v_column_exists = 0) then
		  Execute Immediate
		  'ALTER TABLE G_ITEM_MASTER_EXT RENAME COLUMN MINIMUM_WARMUP_DAYS TO MINIMUM_WARMUP_MINUTES';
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