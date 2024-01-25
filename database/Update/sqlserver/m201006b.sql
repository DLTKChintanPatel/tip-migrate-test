/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Riley
       date: 10/06/2020
   versions: 10.0.0.15
      issue: TWJ-1702
       desc: SRR Eng Rev - RI Process -> Inspection process approval completion prior to overall inspection completion.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201006b'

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
	set @ex = dbo.columnExists('RI_PWADMIN', 'ALW_APPROVE_INSP');
	if @ex < 1
	begin
		ALTER TABLE RI_PWADMIN ADD ALW_APPROVE_INSP nvarchar(1);
	end;
	
	set @ex = dbo.columnExists('RI_SETUP', 'REQ_APPR_PRIOR_COMPLETE');
	if @ex < 1
	begin
		ALTER TABLE RI_SETUP ADD REQ_APPR_PRIOR_COMPLETE nvarchar(1);
	end;
	
	set @ex = dbo.columnExists('RI_RECORD', 'APPROVED_BY');
	if @ex < 1
	begin
		ALTER TABLE RI_RECORD ADD APPROVED_BY nvarchar(8);
	end;
	
	set @ex = dbo.columnExists('RI_RECORD', 'RI_APPROVED');
	if @ex < 1
	begin
		ALTER TABLE RI_RECORD ADD RI_APPROVED nvarchar(1);
	end;
	
	set @ex = dbo.columnExists('RI_RECORD', 'DATE_APPROVED');
	if @ex < 1
	begin
		ALTER TABLE RI_RECORD ADD DATE_APPROVED datetime;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go