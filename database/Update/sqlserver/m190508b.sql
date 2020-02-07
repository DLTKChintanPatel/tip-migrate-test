/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/08/2019
   versions: WEB
      issue: 
       desc: Create RI_RECORD_EXT table to add CERT_NUM to Receivers
 New Fields: CERT_NUM	
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190508b'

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
  if Not exists (select * from sysobjects where name = 'RI_RECORD_EXT')
    CREATE TABLE RI_RECORD_EXT (
	  RI_RECORD_PK numeric(10,0) NOT NULL,
	  CERT_NUM nvarchar(30),
	  BUSINESS_UNIT nvarchar(3) NOT NULL
	);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190508b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from sysindexes where name = 'RI_RECORD_EXT0001')
    CREATE UNIQUE INDEX RI_RECORD_EXT0001 ON RI_RECORD_EXT (RI_RECORD_PK,BUSINESS_UNIT);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
