/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 04/07/2021
   versions: 10.0.0.16
      issue: TWJ-4358
       desc: Adding new Json Field data FOR QATOORACLE interface type.
 New Fields: TransactionOwner.
*/
DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm210407a'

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
		UPDATE G_AGENT_OPTIONS  SET AGENT_OPTIONS = REPLACE(AGENT_OPTIONS,'"TQAToOracleOptions.Data":{','"TQAToOracleOptions.Data":{"TransactionOwner":null,') 
		where AGENT_OPTIONS_PK in(SELECT INTERFACE_OPTIONS_PK FROM G_AGENT_STATUS_V WHERE INTERFACE_TYPE = 'QATOORACLE');
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
