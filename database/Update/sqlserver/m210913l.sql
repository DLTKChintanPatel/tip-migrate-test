/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/13/2021
   versions: WEB
      issue: TWJ-2291
       desc: Add CM_MEMO_TEXT Table
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210913l'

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

	set @ex = dbo.tableExists('CM_MEMO_TEXT');
	if @ex < 1
	begin

        CREATE TABLE CM_MEMO_TEXT (
			MTSN numeric(10,0) NOT NULL,
			R_STATUS nvarchar(1) NOT NULL,
			BUSINESS_UNIT nvarchar(3) NOT NULL,
			MEMO_TEXT nvarchar(max),
			CM_MEMO_TEXT_PK numeric(10,0) NOT NULL IDENTITY(1,1),
			CONSTRAINT CM_MEMO_TEXT_PK PRIMARY KEY (CM_MEMO_TEXT_PK)
		);
	end;
	
	set @ex = dbo.indexExists('CM_MEMO_TEXT', 'CM_MEMO_TEXT001');
	if @ex < 1
	begin
		CREATE UNIQUE INDEX CM_MEMO_TEXT001 ON CM_MEMO_TEXT (MTSN,BUSINESS_UNIT)
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go