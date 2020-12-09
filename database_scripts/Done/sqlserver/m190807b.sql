/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/07/2019
   versions: WEB
      issue: TQ-160
       desc: Add column WORK_SHIFT in SFE_CLOCK, SN_TRANS_HIST, SN_TRANS_HIST_AUDIT table 
 New Fields: WORK_SHIFT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190807b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.10';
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
	set @ex = dbo.columnExists('SFE_CLOCK', 'WORK_SHIFT');
	if @ex < 1
	begin
		ALTER TABLE SFE_CLOCK ADD WORK_SHIFT nvarchar(20);	
	end;
	
	set @ex = dbo.columnExists('SN_TRANS_HIST', 'WORK_SHIFT');
	if @ex < 1
	begin
		ALTER TABLE SN_TRANS_HIST ADD WORK_SHIFT nvarchar(20);	
	end;
    
    set @ex = dbo.columnExists('SN_TRANS_HIST_AUDIT', 'WORK_SHIFT');
	if @ex < 1
	begin
		ALTER TABLE SN_TRANS_HIST_AUDIT ADD WORK_SHIFT nvarchar(20);	
	end;
	
    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------	
	execute update_end_step @p_update_filename = @filename;	
	
end
go
