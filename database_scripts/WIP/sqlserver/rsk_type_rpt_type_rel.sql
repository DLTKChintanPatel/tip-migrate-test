/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: selva
       date: 05/07/2021
   versions: 10.0.0.16
      issue: TWJ-860
       desc: Add RSK_TYPE_RPT_TYPE_REL Table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'rsk_type_rpt_type_rel'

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

	set @ex = dbo.tableExists('RSK_TYPE_RPT_TYPE_REL');
	if @ex < 1
	begin

        CREATE TABLE RSK_TYPE_RPT_TYPE_REL (
			RSK_TYPE_RPT_TYPE_REL_PK numeric(10,0) NOT NULL IDENTITY(1,1),
			RSK_TYPE nvarchar(2) NOT NULL,
			RSK_RPT_TYPE nvarchar(20) NOT NULL,
			BUSINESS_UNIT nvarchar(3) NOT NULL,
			CONSTRAINT RSK_TYPE_RPT_TYPE_REL_PK PRIMARY KEY (RSK_TYPE_RPT_TYPE_REL_PK)
		);
	end;

	set @ex = dbo.indexExists('RSK_TYPE_RPT_TYPE_REL', 'RSK_TYPE_RPT_TYPE_REL001');
	if @ex < 1
	begin
		CREATE UNIQUE INDEX RSK_TYPE_RPT_TYPE_REL001 ON RSK_TYPE_RPT_TYPE_REL (RSK_TYPE,RSK_RPT_TYPE,BUSINESS_UNIT);
	end;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go