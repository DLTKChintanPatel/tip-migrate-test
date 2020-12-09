/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/19/2019
   versions: WEB
      issue: 
       desc:
 New Fields: RANGE_9_SUCC_IN_ZONE_C, XBAR_9_SUCC_IN_ZONE_C
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190625e'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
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
	set @ex = dbo.columnExists('SPC_WECO_RESULT', 'RANGE_9_SUCC_IN_ZONE_C');
	if @ex < 1
	begin
		ALTER TABLE SPC_WECO_RESULT ADD RANGE_9_SUCC_IN_ZONE_C nvarchar(1);	
	end;
	set @ex = dbo.columnExists('SPC_WECO_RESULT', 'XBAR_9_SUCC_IN_ZONE_C');
	if @ex < 1
	begin
		ALTER TABLE SPC_WECO_RESULT ADD XBAR_9_SUCC_IN_ZONE_C nvarchar(1);	
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
