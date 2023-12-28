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
	
	--AM_COMM_TO_CRIT
	set @ex = dbo.indexExists('AM_COMM_TO_CRIT', 'AM_COMM_TO_CRIT002');
	if @ex >= 1
	begin
	    DROP INDEX AM_COMM_TO_CRIT002 ON AM_COMM_TO_CRIT;
	end;
	set @ex = dbo.indexExists('AM_COMM_TO_CRIT', 'AM_COMM_TO_CRIT002');
    if @ex < 1
    begin
		CREATE INDEX AM_COMM_TO_CRIT002 ON AM_COMM_TO_CRIT ( BUSINESS_UNIT, R_STATUS );
    end;
	
	
	--AM_COMM_TO_CRIT_HIST
	set @ex = dbo.indexExists('AM_COMM_TO_CRIT_HIST', 'AM_COMM_TO_CRIT_HIST001');
	if @ex >= 1
	begin
	    DROP INDEX AM_COMM_TO_CRIT_HIST001 ON AM_COMM_TO_CRIT_HIST;
	end;
	set @ex = dbo.indexExists('AM_COMM_TO_CRIT_HIST', 'AM_COMM_TO_CRIT_HIST001');
    if @ex < 1
    begin
		CREATE INDEX AM_COMM_TO_CRIT_HIST001 ON AM_COMM_TO_CRIT_HIST ( BUSINESS_UNIT, COMM_REF_NUM, CRIT_CODE );
    end;
	

	--AM_OBJ_COMMENTS
	set @ex = dbo.indexExists('AM_OBJ_COMMENTS', 'AM_OBJ_COMMENTS002');
	if @ex >= 1
	begin
	    DROP INDEX AM_OBJ_COMMENTS002 ON AM_OBJ_COMMENTS;
	end;
	set @ex = dbo.indexExists('AM_OBJ_COMMENTS', 'AM_OBJ_COMMENTS002');
    if @ex < 1
    begin
		CREATE INDEX AM_OBJ_COMMENTS002 ON AM_OBJ_COMMENTS ( BUSINESS_UNIT, R_STATUS );
    end;


	
	--CA_SUPREC_POP_HEADER
	set @ex = dbo.indexExists('CA_SUPREC_POP_HEADER', 'CA_SUPREC_POP_HEADER_AUDIT1');
	if @ex >= 1
	begin
	    DROP INDEX CA_SUPREC_POP_HEADER_AUDIT1 ON CA_SUPREC_POP_HEADER;
	end;

	
	--CONDITIONAL_FORMAT
	set @ex = dbo.indexExists('CONDITIONAL_FORMAT', 'CONDITIONAL_FORMAT_ID_01');
	if @ex >= 1
	begin
	    DROP INDEX CONDITIONAL_FORMAT_ID_01 ON CONDITIONAL_FORMAT;
	end;
	set @ex = dbo.indexExists('CONDITIONAL_FORMAT', 'CONDITIONAL_FORMAT_ID_01');
    if @ex < 1
    begin
		CREATE UNIQUE INDEX CONDITIONAL_FORMAT_ID_01 ON CONDITIONAL_FORMAT ( CONDITIONAL_FORMAT_ID );
    end;


	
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
	set @ex = dbo.indexExists('IP_COMM_CRIT_HIST', 'IP_COMM_CRIT_HIST001');
	if @ex < 1
	begin
		CREATE INDEX IP_COMM_CRIT_HIST001 ON IP_COMM_CRIT_HIST ( BUSINESS_UNIT, CRIT_CODE, CRIT_STATUS );
	end;
	
	set @ex = dbo.indexExists('IP_COMM_CRIT_HIST', 'IP_COMM_CRIT_HIST002');
	if @ex >= 1
	begin
	    DROP INDEX IP_COMM_CRIT_HIST002 ON IP_COMM_CRIT_HIST;
	end;
	set @ex = dbo.indexExists('IP_COMM_CRIT_HIST', 'IP_COMM_CRIT_HIST002');
	if @ex < 1
	begin
		CREATE INDEX IP_COMM_CRIT_HIST002 ON IP_COMM_CRIT_HIST ( BUSINESS_UNIT, CRIT_CODE, CRIT_REV );
	end;
	
	set @ex = dbo.indexExists('IP_COMM_CRIT_HIST', 'IP_COMM_CRIT_HIST003');
	if @ex >= 1
	begin
	    DROP INDEX IP_COMM_CRIT_HIST003 ON IP_COMM_CRIT_HIST;
	end;
	set @ex = dbo.indexExists('IP_COMM_CRIT_HIST', 'IP_COMM_CRIT_HIST003');
	if @ex < 1
	begin
		CREATE INDEX IP_COMM_CRIT_HIST003 ON IP_COMM_CRIT_HIST ( CRIT_CODE, BUSINESS_UNIT );
	end;
	
	
	

   
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go