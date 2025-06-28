/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Selva
       date: 06/21/2021
   versions: 10.0.0.16
      issue: TWJ-860
       desc: Add RSK_MEMO_TEXT Table
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210621c'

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

	set @ex = dbo.tableExists('RSK_MEMO_TEXT');
	if @ex < 1
	begin

        CREATE TABLE RSK_MEMO_TEXT (
			MTSN numeric(10,0) NOT NULL,
			R_STATUS nvarchar(1) NOT NULL,
			BUSINESS_UNIT nvarchar(3) NOT NULL,
			MEMO_TEXT nvarchar(max),
			RSK_MEMO_TEXT_PK numeric(10,0) NOT NULL IDENTITY(1,1),
			CONSTRAINT RSK_MEMO_TEXT_PK PRIMARY KEY (RSK_MEMO_TEXT_PK)
		);
	end;

	set @ex = dbo.indexExists('RSK_MEMO_TEXT', 'RSK_MEMO_TEXT001');
	if @ex < 1
	begin
		CREATE UNIQUE INDEX RSK_MEMO_TEXT001 ON RSK_MEMO_TEXT (MTSN,BUSINESS_UNIT)
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go