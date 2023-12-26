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
	
	--AM_COMM_TO_CRIT
	set @ex = dbo.indexExists('AM_COMM_TO_CRIT', 'AM_COMM_TO_CRIT002');
	if @ex >= 1
	begin
	    DROP INDEX AM_COMM_TO_CRIT002 ON AM_COMM_TO_CRIT;
	end;
	CREATE  INDEX AM_COMM_TO_CRIT002 ON AM_COMM_TO_CRIT ( BUSINESS_UNIT, R_STATUS );
	
	
	--AM_COMM_TO_CRIT_HIST
	set @ex = dbo.indexExists('AM_COMM_TO_CRIT_HIST', 'AM_COMM_TO_CRIT_HIST001');
	if @ex >= 1
	begin
	    DROP INDEX AM_COMM_TO_CRIT_HIST001 ON AM_COMM_TO_CRIT_HIST;
	end;
	CREATE UNIQUE INDEX AM_COMM_TO_CRIT_HIST001 ON AM_COMM_TO_CRIT_HIST ( BUSINESS_UNIT, COMM_REF_NUM, CRIT_CODE );
	
	--AM_OBJ_COMMENTS
	set @ex = dbo.indexExists('AM_OBJ_COMMENTS', 'AM_OBJ_COMMENTS002');
	if @ex >= 1
	begin
	    DROP INDEX AM_OBJ_COMMENTS002 ON AM_OBJ_COMMENTS;
	end;
	CREATE UNIQUE INDEX AM_OBJ_COMMENTS002 ON AM_OBJ_COMMENTS ( BUSINESS_UNIT, R_STATUS );
	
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
	
	--CA_SUPREC_POP_HEADER
	set @ex = dbo.indexExists('CA_SUPREC_POP_HEADER', 'CA_SUPREC_POP_HEADER1');
	if @ex >= 1
	begin
	    DROP INDEX CA_SUPREC_POP_HEADER1 ON CA_SUPREC_POP_HEADER;
	end;
	CREATE UNIQUE INDEX CA_SUPREC_POP_HEADER1 ON CA_SUPREC_POP_HEADER ( CASN, CA_LETTER, REVISION, BUSINESS_UNIT );
	
	--CONDITIONAL_FORMAT
	set @ex = dbo.indexExists('CONDITIONAL_FORMAT', 'CONDITIONAL_FORMAT_ID_01');
	if @ex >= 1
	begin
	    DROP INDEX CONDITIONAL_FORMAT_ID_01 ON CONDITIONAL_FORMAT;
	end;
	CREATE UNIQUE INDEX CONDITIONAL_FORMAT_ID_01 ON CONDITIONAL_FORMAT ( CONDITIONAL_FORMAT_ID );
	
	--DATA_SEGMENT_SUP_OVERRIDE
	set @ex = dbo.indexExists('DATA_SEGMENT_SUP_OVERRIDE', 'DATA_SEGMENT_SUP_OVERRIDE_PK');
	if @ex >= 1
	begin
	    DROP INDEX DATA_SEGMENT_SUP_OVERRIDE_PK ON DATA_SEGMENT_SUP_OVERRIDE;
	end;
	CREATE UNIQUE INDEX DATA_SEGMENT_SUP_OVERRIDE_PK ON DATA_SEGMENT_SUP_OVERRIDE ( DATA_SEGMENT_SUP_OVERRIDE_PK );
	
	--G_SN_TRANSACTIONS
	set @ex = dbo.indexExists('G_SN_TRANSACTIONS', 'G_SN_TRANSACTIONS_PK');
	if @ex >= 1
	begin
	    DROP INDEX G_SN_TRANSACTIONS_PK ON G_SN_TRANSACTIONS;
	end;
	CREATE UNIQUE INDEX G_SN_TRANSACTIONS_PK ON G_SN_TRANSACTIONS ( G_SN_TRANSACTIONS_PK );
	
	--IP_COMM_CRIT_HIST
	set @ex = dbo.indexExists('IP_COMM_CRIT_HIST', 'IPCOMMCRITHIST001');
	if @ex >= 1
	begin
	    DROP INDEX IPCOMMCRITHIST001 ON IP_COMM_CRIT_HIST;
	end;
	
	set @ex = dbo.indexExists('IP_COMM_CRIT_HIST', 'IP_COMM_CRIT_HIST001');
	if @ex >= 1
	begin
	    DROP INDEX IP_COMM_CRIT_HIST001 ON IP_COMM_CRIT_HIST;
	end;
	CREATE  INDEX IP_COMM_CRIT_HIST001 ON IP_COMM_CRIT_HIST ( BUSINESS_UNIT, CRIT_CODE, CRIT_STATUS );
	
	set @ex = dbo.indexExists('IP_COMM_CRIT_HIST', 'IP_COMM_CRIT_HIST002');
	if @ex >= 1
	begin
	    DROP INDEX IP_COMM_CRIT_HIST002 ON IP_COMM_CRIT_HIST;
	end;
	CREATE  INDEX IP_COMM_CRIT_HIST002 ON IP_COMM_CRIT_HIST ( BUSINESS_UNIT, CRIT_CODE, CRIT_REV );
	
	set @ex = dbo.indexExists('IP_COMM_CRIT_HIST', 'IP_COMM_CRIT_HIST003');
	if @ex >= 1
	begin
	    DROP INDEX IP_COMM_CRIT_HIST003 ON IP_COMM_CRIT_HIST;
	end;
	CREATE  INDEX IP_COMM_CRIT_HIST003 ON IP_COMM_CRIT_HIST ( CRIT_CODE, BUSINESS_UNIT );
	
	
	

   
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go