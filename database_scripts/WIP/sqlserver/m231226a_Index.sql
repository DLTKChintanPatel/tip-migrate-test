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