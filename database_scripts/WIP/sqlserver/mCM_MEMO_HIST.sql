/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/24/2021
   versions: 10.0.0.16
      issue: TWJ-5855
       desc: Add CM_MEMO_HIST Table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210924s'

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
	
	set @ex = dbo.tableExists('CM_MEMO_HIST');
	if @ex < 1
	begin

        CREATE TABLE CM_MEMO_HIST (
			MTSN numeric(10,0) NOT NULL,
			BUSINESS_UNIT nvarchar(3) NOT NULL,
			MEMO_TEXT nvarchar(max),
			CM_MEMO_HIST_PK numeric(10,0) NOT NULL IDENTITY(1,1),
			CONSTRAINT CM_MEMO_HIST_PK PRIMARY KEY (CM_MEMO_HIST_PK)
		);
	end;
	
	set @ex = dbo.indexExists('CM_MEMO_HIST', 'CM_MEMO_HIST001');
	if @ex < 1
	begin
		CREATE UNIQUE INDEX CM_MEMO_HIST001 ON CM_MEMO_HIST (MTSN,BUSINESS_UNIT)
	end;

	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go