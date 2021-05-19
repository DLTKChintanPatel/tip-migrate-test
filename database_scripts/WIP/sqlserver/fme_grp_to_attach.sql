/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 03/11/2021
   versions: 10.0.0.16
      issue: TWJ-832
       desc: Add FME_GRP_TO_ATTACH table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'fme_grp_to_attach'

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

	set @ex = dbo.tableExists('FME_GRP_TO_ATTACH');
	if @ex < 1
	begin
		CREATE TABLE FME_GRP_TO_ATTACH (
      ATTACHMENT_GRP numeric(10,0) NOT NULL,
      AT_SN numeric(10,0) NOT NULL,
      AT_REV numeric(10,0) NOT NULL,
      R_STATUS nvarchar(1) NOT NULL,
      BUSINESS_UNIT nvarchar(3) NOT NULL,
      FME_GRP_TO_ATTACH_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
      CONSTRAINT FME_GRP_TO_ATTACH_PK PRIMARY KEY (FME_GRP_TO_ATTACH_PK)
    );
    CREATE UNIQUE INDEX FME_GRP_TO_ATTACH01 ON FME_GRP_TO_ATTACH (  AT_SN  , ATTACHMENT_GRP  , BUSINESS_UNIT  );
    CREATE INDEX FME_GRP_TO_ATTACH02 ON FME_GRP_TO_ATTACH (  AT_SN  , AT_REV  , ATTACHMENT_GRP  );
    CREATE INDEX FME_GRP_TO_ATTACH03 ON FME_GRP_TO_ATTACH (  ATTACHMENT_GRP  );
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go