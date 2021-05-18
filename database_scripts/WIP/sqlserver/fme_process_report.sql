/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 03/11/2020
   versions: 10.0.0.16
      issue: TWJ-832
       desc: Add FME_PROCESS_REPORT Table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'fme_process_report'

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

	set @ex = dbo.tableExists('FME_PROCESS_REPORT');
	if @ex < 1
	begin

        CREATE TABLE FME_PROCESS_REPORT (
            FME_RPT_TYPE nvarchar(20) NOT NULL,
            FME_RPT_TYPE_ORDER numeric(10,0) NOT NULL,
            SHOW_PROCESSING nvarchar(1) NOT NULL,
            SHOW_APPROVALS nvarchar(1) NOT NULL,
            SHOW_CLOSURE nvarchar(1) NOT NULL,
            SHOW_ACTION_HIST nvarchar(1) NOT NULL,
            DFLT_LINES_HEADER numeric(10,0),
            DFLT_LINES_BODY numeric(10,0),
            DFLT_LINES_FOOTER numeric(10,0),
            ATTENTION nvarchar(30),
            SHOW_ATTENTION nvarchar(1) NOT NULL,
            REPORT_TITLE nvarchar(60),
            SHOW_REPORT_TITLE nvarchar(1) NOT NULL,
            INTRO_MTSN numeric(10,0),
            SHOW_INTRO_MTSN nvarchar(1) NOT NULL,
            CLOSE_MTSN numeric(10,0),
            SHOW_CLOSE_MTSN nvarchar(1) NOT NULL,
            AUTHOR nvarchar(40),
            SHOW_AUTHOR nvarchar(1) NOT NULL,
            AUTH_TITLE nvarchar(60),
            SHOW_AUTH_TITLE nvarchar(1) NOT NULL,
            BUSINESS_UNIT nvarchar(3) NOT NULL,
            SHOW_BLANK_APPROVAL nvarchar(1) NOT NULL,
            SHOW_BLANK_CLOSURE nvarchar(1) NOT NULL,
            PAGE_HEADER_MTSN numeric(10,0),
            PAGE_FOOTER_MTSN numeric(10,0),
            ADD_PAGE_HEADER nvarchar(1) NOT NULL,
            ADD_PAGE_FOOTER nvarchar(1) NOT NULL,
            FME_PROCESS_REPORT_PK numeric(10,0) NOT NULL IDENTITY(1,1),
            CONSTRAINT FME_PROCESS_REPORT_PK PRIMARY KEY (FME_PROCESS_REPORT_PK)
        );
	end;
	
	set @ex = dbo.indexExists('FME_PROCESS_REPORT', 'FME_PROCESS_REPORT001');
	if @ex < 1
	begin
		CREATE UNIQUE INDEX FME_PROCESS_REPORT001 ON FME_PROCESS_REPORT (FME_RPT_TYPE,BUSINESS_UNIT);
	end;

	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go