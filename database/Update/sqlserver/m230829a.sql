/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 08/29/2023
   versions: 10.0.0.17
      issue: 1914402
       desc: Add USE_AM_TYPE_PASS_FAIL_CODE_REL to AM_TYPE_EXT, Create table AM_TYPE_TO_PF_CODE_REL 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm230829a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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

  set @ex = dbo.columnExists('AM_TYPE_EXT', 'USE_AM_TYPE_PASS_FAIL_CODE_REL');
	if @ex < 1
	begin
		ALTER TABLE AM_TYPE_EXT ADD USE_AM_TYPE_PASS_FAIL_CODE_REL NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;

	set @ex = dbo.tableExists('AM_TYPE_TO_PF_CODE_REL');
	if @ex < 1
	begin

        CREATE TABLE AM_TYPE_TO_PF_CODE_REL (
            AM_TYPE nvarchar(10) NOT NULL,
            PF_CODE nvarchar(10) NOT NULL,
            BUSINESS_UNIT nvarchar(3) NOT NULL,
            ORIG_BUSINESS_UNIT nvarchar(3) NOT NULL,
            AM_TYPE_TO_PF_CODE_REL_PK numeric(10, 0) NOT NULL IDENTITY(1,1),
            CONSTRAINT AM_TYPE_TO_PF_CODE_REL_PK PRIMARY KEY (AM_TYPE_TO_PF_CODE_REL_PK)
        );
	end;

  set @ex = dbo.indexExists('AM_TYPE_TO_PF_CODE_REL', 'AM_TYPE_TO_PF_CODE_REL001');
	if @ex < 1
	begin
	    CREATE UNIQUE INDEX AM_TYPE_TO_PF_CODE_REL001 ON AM_TYPE_TO_PF_CODE_REL (AM_TYPE, PF_CODE, BUSINESS_UNIT);
	end;
    
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go