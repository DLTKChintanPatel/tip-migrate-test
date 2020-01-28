/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 08/29/2019
   versions: WEB
      issue: 
       desc: Add constraint for extension table so it lines up with its primary table and clean off any extraneous entries.
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_sql LONG;
  already_exists exception;
  pragma exception_init(already_exists, -02260);
BEGIN
  filename := 'o190829a';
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
	  Execute Immediate
	  'delete from gt_stock_room_ext
	   where date_revised < (select max(date_revised) 
						     from gt_stock_room_ext sr 
						     where sr.business_unit = gt_stock_room_ext.business_unit 
						     and sr.stock_room = gt_stock_room_ext.stock_room
						     group by sr.business_unit, sr.stock_room)';
							 
	  begin
		  v_sql := 'ALTER TABLE GT_STOCK_ROOM_EXT ADD CONSTRAINT PK_GT_STOCK_ROOM_EXT PRIMARY KEY (BUSINESS_UNIT, STOCK_ROOM)';
		  execute immediate v_sql;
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