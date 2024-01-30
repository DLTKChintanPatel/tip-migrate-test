/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/09/2019
   versions: WEB
      issue: 
       desc: Add SN_SPEC_INSTRUCTIONS_EXT table. 
 New Fields: 	
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190509k'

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
  if Not exists (select * from sysobjects where name = 'SN_SPEC_INSTRUCTIONS_EXT')
    CREATE TABLE SN_SPEC_INSTRUCTIONS_EXT(
	  SPEC_INST_SN numeric(10, 0) NOT NULL,
	  SPEC_INST_REV numeric(10, 0) NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  SN_SPEC_INSTRUCTIONS_PK numeric(10, 0) NOT NULL,
	  PLAN_NUMBER numeric(10, 0),
	  PLAN_REVISION numeric(10, 0),
	  PLAN_APPROVAL_STATUS nvarchar(8),
	  APPROVAL_MTSN numeric(10,0),
	  ATTACH_GRP_APPR numeric(10,0)
	);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190509k'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from sysindexes where name = 'SN_SPEC_INSTRUCTIONS_EXT001')
    CREATE UNIQUE INDEX SN_SPEC_INSTRUCTIONS_EXT001 ON SN_SPEC_INSTRUCTIONS_EXT (SPEC_INST_SN, SPEC_INST_REV, BUSINESS_UNIT);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
