/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Selva
       date: 06/28/2021
   versions: 10.0.0.16
      issue: TWJ-860
       desc: Add RSK_TYPE_RPT_TYPE_REL Table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210628f'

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

	set @ex = dbo.indexExists('RSK_TYPE_RPT_TYPE_REL', 'RSK_TYPE_RPT_TYPE_REL001');
    if @ex > 0
    begin
           DROP INDEX RSK_TYPE_RPT_TYPE_REL.RSK_TYPE_RPT_TYPE_REL001;
    end;

	set @ex = dbo.columnExists('RSK_TYPE_RPT_TYPE_REL', 'RSK_RPT_TYPE');
	if @ex > 0
	begin
	    ALTER TABLE RSK_TYPE_RPT_TYPE_REL DROP COLUMN RSK_RPT_TYPE;
	end;

  	set @ex = dbo.columnExists('RSK_TYPE_RPT_TYPE_REL', 'REPORT_SETUP_TYPE');
	if @ex < 1
	begin
		ALTER TABLE RSK_TYPE_RPT_TYPE_REL ADD REPORT_SETUP_TYPE NVARCHAR(20) NOT NULL;
	end;

  	set @ex = dbo.columnExists('RSK_TYPE_RPT_TYPE_REL', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE RSK_TYPE_RPT_TYPE_REL ADD REVISED_BY NVARCHAR(8)  NULL;
	end;

	set @ex = dbo.columnExists('RSK_TYPE_RPT_TYPE_REL', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE RSK_TYPE_RPT_TYPE_REL ADD DATE_REVISED DATETIME NULL;
	end;

	set @ex = dbo.indexExists('RSK_TYPE_RPT_TYPE_REL', 'RSK_TYPE_RPT_TYPE_REL001');
    if @ex < 1
    begin
           CREATE UNIQUE INDEX RSK_TYPE_RPT_TYPE_REL001 ON RSK_TYPE_RPT_TYPE_REL (RSK_TYPE,REPORT_SETUP_TYPE, BUSINESS_UNIT);
    end;



	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go