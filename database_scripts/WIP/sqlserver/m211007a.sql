/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 10/07/2021
   versions: 10.0.0.16
      issue: TWJ-5841
       desc: New Table CM_SUBSCRIPTION_RELATION
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211007a'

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

	set @ex = dbo.tableExists('CM_SUBSCRIPTION_RELATION');
	if @ex < 1
	begin
      CREATE TABLE CM_SUBSCRIPTION_RELATION (
        CMSN numeric(10,0) NOT NULL,
        LOGINID nvarchar(8) NOT NULL,
        BUSINESS_UNIT nvarchar(3) NOT NULL,
        DATE_MODIFIED datetime NULL,
        WHO_MODIFIED nvarchar(8) NULL,
        SUBSCRIPTION_IDENT nvarchar(20) NULL,
        CM_SUBSCRIPTION_RELATION_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
        CONSTRAINT CM_SUBSCRIPTION_RELATION_PK PRIMARY KEY (CM_SUBSCRIPTION_RELATION_PK)
      );
    
    CREATE UNIQUE INDEX CM_SUBSCRIPTION_RELATION001 ON CM_SUBSCRIPTION_RELATION (  CMSN  , LOGINID  , BUSINESS_UNIT  );
    
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go