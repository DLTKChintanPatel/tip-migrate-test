/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 08/29/2019
   versions: WEB
      issue: 
       desc: Add constraint for extension table so it lines up with its primary table and clean off any extraneous entries.
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190829a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.11';
if @res = 1
Begin
  PRINT 'skipped ' + @filename 
  RETURN
End
Else
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	delete from gt_stock_room_ext
    where date_revised < (select max(date_revised) 
                          from gt_stock_room_ext sr 
                          where sr.business_unit = gt_stock_room_ext.business_unit 
                          and sr.stock_room = gt_stock_room_ext.stock_room
                          group by sr.business_unit, sr.stock_room);
						  
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'GT_STOCK_ROOM_EXT')
    ALTER TABLE GT_STOCK_ROOM_EXT ADD CONSTRAINT PK_GT_STOCK_ROOM_EXT PRIMARY KEY (BUSINESS_UNIT, STOCK_ROOM);

    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------	
	execute update_end_step @p_update_filename = @filename;
end
go
