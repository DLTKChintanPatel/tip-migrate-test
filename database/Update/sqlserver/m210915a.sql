/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/15/2021
   versions: 10.0.0.16
      issue: TWJ-5652
      desc: Create new table G_EXPORT_IMPORT_LOG
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210915a'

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


	set @ex = dbo.tableExists('G_EXPORT_IMPORT_LOG');
	if @ex < 1
	begin
		CREATE TABLE dbo.G_EXPORT_IMPORT_LOG (
			LOG_DATE datetime NOT NULL,
			LOG_TRACE nvarchar(255) NOT NULL,
			LOG_LEVEL numeric(1,0) NOT NULL,
			G_EXPORT_IMPORT_LOG_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
			BUSINESS_UNIT NVARCHAR(3) NOT NULL,
			CONSTRAINT G_EXPORT_IMPORT_LOG_PK PRIMARY KEY (G_EXPORT_IMPORT_LOG_PK)
		);
		CREATE INDEX G_EXPORT_IMPORT_LOG001 ON G_EXPORT_IMPORT_LOG ( BUSINESS_UNIT , LOG_DATE DESC , G_EXPORT_IMPORT_LOG_PK DESC );
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go