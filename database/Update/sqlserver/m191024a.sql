/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Badri
       date: 10/24/2019
   versions: WEB
      issue: 38559
       desc: Populate missing records in SN_SPEC_INSTRUCTIONS_EXT 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191024a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.07';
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
	INSERT INTO SN_SPEC_INSTRUCTIONS_EXT (PLAN_NUMBER, PLAN_REVISION, PLAN_APPROVAL_STATUS, SPEC_INST_SN, SPEC_INST_REV, BUSINESS_UNIT, SN_SPEC_INSTRUCTIONS_PK) SELECT 0, 0, 'APPROVED', SPEC_INST_SN, SPEC_INST_REV, BUSINESS_UNIT, SN_SPEC_INSTRUCTIONS_PK FROM SN_SPEC_INSTRUCTIONS WHERE SN_SPEC_INSTRUCTIONS_PK NOT IN (SELECT SN_SPEC_INSTRUCTIONS_PK FROM SN_SPEC_INSTRUCTIONS_EXT);
	
	execute update_end_step @p_update_filename = @filename;
end
go

