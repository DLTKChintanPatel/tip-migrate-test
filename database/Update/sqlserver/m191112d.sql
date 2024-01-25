/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 11/12/2019
   versions: 10.0.0.07
      issue: 37764
       desc: Add additional fields to the quick find for DM.
 New Fields:
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191112d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.07';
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
	delete from q_type_quickfield where q_type = 'DM';
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191112d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.07';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 402, 1 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 403, 2 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 426, 3 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 424, 4 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 394, 5 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 393, 6 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 398, 7 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 396, 8 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 401, 9 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 400, 10 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 406, 11 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 408, 12 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 409, 13 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 410, 14 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 415, 15 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 414, 16 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 412, 17 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 418, 18 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 419, 19 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 422, 20 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 432, 21 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 433, 22 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 435, 23 );
	insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 434, 24 );
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
