/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Selva
       date: 06/28/2021
   versions: 10.0.0.16
      issue: TWJ-860
       desc: Add new columns to RSK_TYPE_CA_TYPE_REL Table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210628e'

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


	set @ex = dbo.columnExists('RSK_TYPE_CA_TYPE_REL', 'RISK_IMPACT');
	if @ex < 1
	begin
	    ALTER TABLE RSK_TYPE_CA_TYPE_REL ADD RISK_IMPACT NVARCHAR(20) NOT NULL;
	end;

	set @ex = dbo.columnExists('RSK_TYPE_CA_TYPE_REL', 'REVISED_BY');
	if @ex < 1
	begin
	    ALTER TABLE RSK_TYPE_CA_TYPE_REL ADD REVISED_BY NVARCHAR(8) NULL;
	end;

	set @ex = dbo.columnExists('RSK_TYPE_CA_TYPE_REL', 'DATE_REVISED');
	if @ex < 1
	begin
	    ALTER TABLE RSK_TYPE_CA_TYPE_REL ADD DATE_REVISED DATETIME NULL;
	end;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go