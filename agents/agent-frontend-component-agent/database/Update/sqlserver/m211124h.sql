/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/24/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add additional performance indices
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm211124h'
DECLARE @ex int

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
	
	set @ex = dbo.indexExists('CH_PRODUCT_STD', 'CH_PRODUCT_STD002');
	if @ex < 1
	begin
	    CREATE INDEX CH_PRODUCT_STD002 ON CH_PRODUCT_STD (BUSINESS_UNIT, CHSN);
	end;
	
	set @ex = dbo.indexExists('CH_PRODUCT', 'CH_PRODUCT002');
	if @ex < 1
	begin
	    CREATE INDEX CH_PRODUCT002 ON CH_PRODUCT (BUSINESS_UNIT, CHSN);
	end;		
	
	set @ex = dbo.indexExists('CH_PRODUCT', 'CH_PRODUCT003');
	if @ex < 1
	begin
	    CREATE INDEX CH_PRODUCT003 ON CH_PRODUCT (BUSINESS_UNIT, CASN);
	end;		
	
	set @ex = dbo.indexExists('CH_PRODUCT_GROUP', 'CH_PRODUCT_GROUP002');
	if @ex < 1
	begin
	    CREATE INDEX CH_PRODUCT_GROUP002 ON CH_PRODUCT_GROUP (BUSINESS_UNIT, PRODUCT_GROUP, PRODUCT_GROUP_DESC, R_STATUS);
	end;	
	
	set @ex = dbo.indexExists('CH_PRODUCT_SUBGROUP', 'CH_PRODUCT_SUBGROUP002');
	if @ex < 1
	begin
	    CREATE INDEX CH_PRODUCT_SUBGROUP002 ON CH_PRODUCT_SUBGROUP (BUSINESS_UNIT, PRODUCT_SUBGROUP, PRODUCT_SUBGROUP_DESC, R_STATUS);
	end;	
	
	set @ex = dbo.indexExists('CH_SERIAL_EVALUATION', 'CH_SERIAL_EVALUATION002');
	if @ex < 1
	begin
	    CREATE INDEX CH_SERIAL_EVALUATION002 ON CH_SERIAL_EVALUATION (BUSINESS_UNIT, CHSN, CH_LETTER);
	end;	
	
	set @ex = dbo.indexExists('CH_SERIAL_MASTER', 'CH_SERIAL_MASTER002');
	if @ex < 1
	begin
	    CREATE INDEX CH_SERIAL_MASTER002 ON CH_SERIAL_MASTER (BUSINESS_UNIT, CHSN);
	end;		
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
