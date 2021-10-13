/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 10/13/2021
   versions: 10.0.0.16
      issue: TWJ-5830
       desc: New CM Processing Relation Table CM_ENG_CHNG_REQ_REL_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211013c'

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

	set @ex = dbo.tableExists('CM_ENG_CHNG_REQ_REL_HIST');
	if @ex < 1
	begin
		CREATE TABLE CM_ENG_CHNG_REQ_REL_HIST (
            CMSN numeric(10,0) NOT NULL,
			PART_NUMBER nvarchar(50) NULL,
			OLD_REV nvarchar(20) NULL,
			NEW_REV nvarchar(20) NULL,
			DM_NUM numeric(10,0) NULL,
            DOC_REV nvarchar(5) NULL,
            DM_TYPE_CODE nvarchar(30) NULL,
            DM_CATEGORY_CODE nvarchar(30) NULL,
			CATEGORY nvarchar(30) NULL,
			CHANGE_CLASSIFICATION nvarchar(20) NULL,
			CHANGE_DISPOSITION nvarchar(20) NULL,
			CHANGE_EFFECTIVITY nvarchar(100) NULL,
			NC_NUM nvarchar(10) NULL,
			CH_NUM nvarchar(10) NULL,
			CA_NUM nvarchar(10) NULL,
			CM_NUM nvarchar(12) NULL,
			BUSINESS_UNIT nvarchar(3) NOT NULL,
			WHO_MODIFIED nvarchar(8) NULL,
			DATE_MODIFIED datetime NULL,
            REVISION numeric(10,0) NOT NULL,
			CM_ENG_CHNG_REQ_REL_PK numeric(10,0) NOT NULL,
			CM_ENG_CHNG_REQ_REL_HIST_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
			CONSTRAINT CM_ENG_CHNG_REQ_REL_HIST_PK PRIMARY KEY (CM_ENG_CHNG_REQ_REL_HIST_PK)
		);
	end;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go