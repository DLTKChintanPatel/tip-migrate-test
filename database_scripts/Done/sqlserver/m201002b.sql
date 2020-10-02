/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: tab
       date: 10/02/2020
   versions: 10.0.0.15
      issue: TWJ-1041
       desc: New fields in CA_APPR for APPR_REJECT_REASON and APPR_REJECT_COMMENT_MTSN.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201002b'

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

	set @ex = dbo.columnExists('CA_APPR', 'APPR_REJECT_REASON');
	if @ex < 1
	begin
	  ALTER TABLE CA_APPR ADD APPR_REJECT_REASON nvarchar(30);
	end;

	set @ex = dbo.columnExists('CA_APPR', 'APPR_REJECT_COMMENT_MTSN');
	if @ex < 1
	begin
	  ALTER TABLE CA_APPR ADD APPR_REJECT_COMMENT_MTSN numeric(10, 0);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go