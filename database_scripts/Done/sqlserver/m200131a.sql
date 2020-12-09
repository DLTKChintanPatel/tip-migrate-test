/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 01/31/2020
   versions: WEB
      issue: TQ-2010
       desc: Added HOST_MRP_TYPE column to STG_OPERATION
 New Fields: HOST_MRP_TYPE
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200131a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.10';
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
	
	set @ex = dbo.columnExists('STG_OPERATION', 'HOST_MRP_TYPE');
	if @ex < 1
	begin
		ALTER TABLE STG_OPERATION ADD HOST_MRP_TYPE NVARCHAR(20) NOT NULL DEFAULT 'TIPQA';	
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
