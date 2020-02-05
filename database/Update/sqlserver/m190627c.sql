/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Riley
       date: 06/27/2019
   versions: WEB
      issue: 
       desc: Added Extention table to G_AQL_SAMPLE
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190508c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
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
  if Not exists (select * from sysobjects where name = 'G_AQL_SAMPLE_EXT')
    CREATE TABLE G_AQL_SAMPLE_EXT (
	  G_AQL_SAMPLE_PK numeric(10,0) NOT NULL,
	  REVISED_BY nvarchar(8) NOT NULL,
	  DATE_REVISED datetime NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL
	);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
