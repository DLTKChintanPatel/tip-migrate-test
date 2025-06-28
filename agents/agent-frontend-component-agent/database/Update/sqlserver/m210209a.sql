/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Chintan Patel
   date: 02/02/2021
   versions: 10.0.0.16
   issue: TWj-3588
   desc: Add new param AllowOrgIdFilteringWorkCenter in Json Field data FOR DELTEK
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210209a'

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

        UPDATE G_AGENT_OPTIONS  SET AGENT_OPTIONS = REPLACE(AGENT_OPTIONS,'"TDeltekToQAOptions.Data":{','"TDeltekToQAOptions.Data":{"AllowOrgIdFilteringWorkCenter":true,') 
		where AGENT_OPTIONS_PK in(SELECT INTERFACE_OPTIONS_PK FROM G_AGENT_STATUS_V WHERE SERVICE_TYPE = 'DELTEK');

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go