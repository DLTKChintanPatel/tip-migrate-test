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
select @filename = 'm231301e'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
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
	
	--AM_TYPE_EXT
	set @ex = dbo.indexExists('AM_TYPE_EXT', 'AM_TYPE_PK_PRIMARY');
	if @ex >= 1
	begin
	    DROP INDEX AM_TYPE_PK_PRIMARY ON AM_TYPE_EXT;
	end;
	set @ex = dbo.indexExists('AM_TYPE_EXT', 'AM_TYPE_EXT_PK');
	if @ex >= 1
	begin
	    DROP INDEX AM_TYPE_EXT_PK ON AM_TYPE_EXT;
	end;
	CREATE UNIQUE INDEX AM_TYPE_EXT_PK ON AM_TYPE_EXT ( AM_TYPE_PK );
	
	
	--DATA_SEGMENT_SUP_OVERRIDE
	set @ex = dbo.indexExists('DATA_SEGMENT_SUP_OVERRIDE', 'DATA_SEGMENT_SUP_OVERRIDE_PK');
	if @ex >= 1
	begin
	    DROP INDEX DATA_SEGMENT_SUP_OVERRIDE_PK ON DATA_SEGMENT_SUP_OVERRIDE;
	end;
	set @ex = dbo.indexExists('DATA_SEGMENT_SUP_OVERRIDE', 'DATA_SEGMENT_SUP_OVERRIDE_PK');
	if @ex < 1
	begin
		CREATE UNIQUE INDEX DATA_SEGMENT_SUP_OVERRIDE_PK ON DATA_SEGMENT_SUP_OVERRIDE ( DATA_SEGMENT_SUP_OVERRIDE_PK );
	end;

	
	--G_SN_TRANSACTIONS
	set @ex = dbo.indexExists('G_SN_TRANSACTIONS', 'G_SN_TRANSACTIONS_PK');
	if @ex >= 1
	begin
	    DROP INDEX G_SN_TRANSACTIONS_PK ON G_SN_TRANSACTIONS;
	end;
	set @ex = dbo.indexExists('G_SN_TRANSACTIONS', 'G_SN_TRANSACTIONS_PK');
	if @ex < 1
	begin
		CREATE UNIQUE INDEX G_SN_TRANSACTIONS_PK ON G_SN_TRANSACTIONS ( G_SN_TRANSACTIONS_PK );
	end;
	
	
	--OP_CRIT_REQ_TOOLS
	set @ex = dbo.indexExists('OP_CRIT_REQ_TOOLS', 'OP_CRIT_REQ_TOOLS_PK');
	if @ex > 0
	begin
	    DROP INDEX OP_CRIT_REQ_TOOLS_PK ON OP_CRIT_REQ_TOOLS;
	end;
	set @ex = dbo.indexExists('OP_CRIT_REQ_TOOLS', 'OP_CRIT_REQ_TOOLS_PK');
    if @ex < 1
    begin
		CREATE  INDEX OP_CRIT_REQ_TOOLS_PK ON OP_CRIT_REQ_TOOLS ( OP_CRIT_REQ_TOOLS_PK );
    end;
	

   
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go