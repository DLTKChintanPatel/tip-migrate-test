/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 10/13/2021
   versions: 10.0.0.16
      issue: TWJ-5823
       desc: Add choice VOID for CMStatus in query builder and 
             increase CM_NUM column size to 12 in CM_RECORD and CM_RECORD_HIST tables
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm211013a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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

  select @cnt = count(1) from Q_CHOICE where OP_ID = '451' AND Q_VALUE = 'VD';
  if @cnt < 1
  BEGIN
      insert into q_choice (op_id, q_order, q_value, display_key) values ('451', 6, 'VD', 'VD');
  End;

  set @cnt = dbo.columnExists('CM_RECORD', 'CM_NUM');
	if @cnt > 0
	begin
		ALTER TABLE CM_RECORD ALTER COLUMN CM_NUM NVARCHAR(12);
	end;

  set @cnt = dbo.columnExists('CM_RECORD_HIST', 'CM_NUM');
	if @cnt > 0
	begin
		ALTER TABLE CM_RECORD_HIST ALTER COLUMN CM_NUM NVARCHAR(12);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go