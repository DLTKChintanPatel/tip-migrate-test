/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 10/11/2023
   versions: 10.17.1
   issue: 2019372
   desc:  Add AM_COMM_TO_CRIT002 as an non-clustered unique index  in AM_COMM_TO_CRIT table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm231011e'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.17.1';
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
	
	--LABEL_CHECK_OUT_TOOL_NUM
	set @ex = dbo.indexExists('LABEL_CHECK_OUT_TOOL_NUM', 'LABEL_CHECK_OUT_TOOL_NUM_ID');
	if @ex >= 1
	begin
	    DROP INDEX LABEL_CHECK_OUT_TOOL_NUM_ID ON LABEL_CHECK_OUT_TOOL_NUM;
	end;
	set @ex = dbo.indexExists('LABEL_CHECK_OUT_TOOL_NUM', 'LABEL_CHECK_OUT_TOOL_NUM_PK');
	if @ex >= 1
	begin
	    DROP INDEX LABEL_CHECK_OUT_TOOL_NUM_PK ON LABEL_CHECK_OUT_TOOL_NUM;
	end;
	CREATE UNIQUE INDEX LABEL_CHECK_OUT_TOOL_NUM_PK ON LABEL_CHECK_OUT_TOOL_NUM ( LABEL_CHECK_OUT_TOOL_NUM_ID );
	
	--LABEL_GT_CAL
	set @ex = dbo.indexExists('LABEL_GT_CAL', 'LABEL_GT_CAL_ID');
	if @ex >= 1
	begin
	    DROP INDEX LABEL_GT_CAL_ID ON LABEL_GT_CAL;
	end;
	set @ex = dbo.indexExists('LABEL_GT_CAL', 'LABEL_GT_CAL_PK');
	if @ex >= 1
	begin
	    DROP INDEX LABEL_GT_CAL_PK ON LABEL_GT_CAL;
	end;
	CREATE UNIQUE INDEX LABEL_GT_CAL_PK ON LABEL_GT_CAL ( LABEL_GT_CAL_ID );
	
	--LABEL_IP_INSP
	set @ex = dbo.indexExists('LABEL_IP_INSP', 'LABEL_IP_INSP_ID');
	if @ex >= 1
	begin
	    DROP INDEX LABEL_IP_INSP_ID ON LABEL_IP_INSP;
	end;
	set @ex = dbo.indexExists('LABEL_IP_INSP', 'LABEL_IP_INSP_PK');
	if @ex >= 1
	begin
	    DROP INDEX LABEL_IP_INSP_PK ON LABEL_IP_INSP;
	end;
	CREATE UNIQUE INDEX LABEL_IP_INSP_PK ON LABEL_IP_INSP ( LABEL_IP_INSP_ID );
	
	--LABEL_NC_DFCT
	set @ex = dbo.indexExists('LABEL_NC_DFCT', 'LABEL_NC_DFCT_ID');
	if @ex >= 1
	begin
	    DROP INDEX LABEL_NC_DFCT_ID ON LABEL_NC_DFCT;
	end;
	set @ex = dbo.indexExists('LABEL_NC_DFCT', 'LABEL_NC_DFCT_PK');
	if @ex >= 1
	begin
	    DROP INDEX LABEL_NC_DFCT_PK ON LABEL_NC_DFCT;
	end;
	CREATE UNIQUE INDEX LABEL_NC_DFCT_PK ON LABEL_NC_DFCT ( LABEL_NC_DFCT_ID );
	
	--LABEL_RI_INSP
	set @ex = dbo.indexExists('LABEL_RI_INSP', 'LABEL_RI_INSP_ID');
	if @ex >= 1
	begin
	    DROP INDEX LABEL_RI_INSP_ID ON LABEL_RI_INSP;
	end;
	set @ex = dbo.indexExists('LABEL_RI_INSP', 'LABEL_RI_INSP_PK');
	if @ex >= 1
	begin
	    DROP INDEX LABEL_RI_INSP_PK ON LABEL_RI_INSP;
	end;
	CREATE UNIQUE INDEX LABEL_RI_INSP_PK ON LABEL_RI_INSP ( LABEL_RI_INSP_ID );
	
	--LABEL_SERIAL_ASSIGN
	set @ex = dbo.indexExists('LABEL_SERIAL_ASSIGN', 'LABEL_SERIAL_ASSIGN_ID');
	if @ex >= 1
	begin
	    DROP INDEX LABEL_SERIAL_ASSIGN_ID ON LABEL_SERIAL_ASSIGN;
	end;
	set @ex = dbo.indexExists('LABEL_SERIAL_ASSIGN', 'LABEL_SERIAL_ASSIGN_PK');
	if @ex >= 1
	begin
	    DROP INDEX LABEL_SERIAL_ASSIGN_PK ON LABEL_SERIAL_ASSIGN;
	end;
	CREATE UNIQUE INDEX LABEL_SERIAL_ASSIGN_PK ON LABEL_SERIAL_ASSIGN ( LABEL_SERIAL_ASSIGN_ID );
	
	--LABEL_SN_INSP
	set @ex = dbo.indexExists('LABEL_SN_INSP', 'LABEL_SN_INSP_ID');
	if @ex >= 1
	begin
	    DROP INDEX LABEL_SN_INSP_ID ON LABEL_SN_INSP;
	end;
	set @ex = dbo.indexExists('LABEL_SN_INSP', 'LABEL_SN_INSP_PK');
	if @ex >= 1
	begin
	    DROP INDEX LABEL_SN_INSP_PK ON LABEL_SN_INSP;
	end;
	CREATE UNIQUE INDEX LABEL_SN_INSP_PK ON LABEL_SN_INSP ( LABEL_SN_INSP_ID );
	
	--NC_TYPE_EXT
	set @ex = dbo.indexExists('NC_TYPE_EXT', 'NC_TYPE_EXT001');
	if @ex >= 1
	begin
	    DROP INDEX NC_TYPE_EXT001 ON NC_TYPE_EXT;
	end;
	CREATE  INDEX NC_TYPE_EXT001 ON NC_TYPE_EXT ( BUSINESS_UNIT, TYPE_CODE );
	
	--OP_CRIT_REQ_TOOLS
	set @ex = dbo.indexExists('OP_CRIT_REQ_TOOLS', 'OP_CRIT_REQ_TOOLS_PK');
	if @ex >= 1
	begin
	    DROP INDEX OP_CRIT_REQ_TOOLS_PK ON OP_CRIT_REQ_TOOLS;
	end;
	CREATE  INDEX OP_CRIT_REQ_TOOLS_PK ON OP_CRIT_REQ_TOOLS ( OP_CRIT_REQ_TOOLS_PK );
	
	
	

   
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go