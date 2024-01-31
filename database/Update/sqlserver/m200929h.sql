/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 09/29/2020
   versions: 10.0.0.15
   issue: TWJ-1017
   desc: ADD NEW Q_CHOICE for checkbox type
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm200929h'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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
	   select @cnt = count(1) from Q_CHOICE where OP_ID = 241 AND Q_VALUE = 'E' AND Q_ORDER = 3;
		if @cnt < 1
		BEGIN
			insert into Q_CHOICE (op_id, q_order, q_value, display_key) values (241, 3, 'E', 'EITHER');
		End;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go