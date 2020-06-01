/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/01/2020
   versions: 10.0.0.13
      issue: TQ-2903
       desc: 
 New Fields: For Removal unnecessary Json Field data FOR TIPQA, DELTEK
*/
DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200601b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.13';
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
	UPDATE G_AGENT_OPTIONS  SET AGENT_OPTIONS = REPLACE(AGENT_OPTIONS,',"SNAssignTransTypeList":[]','') 
	where AGENT_OPTIONS_PK in(SELECT INTERFACE_OPTIONS_PK FROM G_AGENT_STATUS_V WHERE SERVICE_TYPE = 'DELTEK' OR SERVICE_TYPE = 'TIPQA');
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
