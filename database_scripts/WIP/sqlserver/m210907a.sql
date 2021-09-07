/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 09/07/2021
   versions: 10.0.0.16
      issue: TWJ-4668
       desc: Fix Q_OP_GROUP_NAME 'docApprState' to 'docApprStat'
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @qOpId int
select @filename = 'm210907a' -- Change this later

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

	update Q_TYPE_FIELDS set Q_OP_GROUP_NAME = 'docApprStat' where Q_TYPE = 'RSK' and Q_OP_GROUP_NAME = 'docApprState';

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
