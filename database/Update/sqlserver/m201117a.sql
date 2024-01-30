/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Riley
       date: 11/17/2020
   versions: 10.0.0.15
      issue: TWJ-2047
       desc: TIPQA WEB: Ability to exclude NC letters from an As-Built Report
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @cnt int
select @filename = 'm201117a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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
	set @ex = dbo.columnExists('NCLINE_D', 'CUSTOMER_REPORTABLE');
	if @ex < 1
	begin
		ALTER TABLE NCLINE_D ADD CUSTOMER_REPORTABLE nvarchar(1) 
          CONSTRAINT DEFAULT_CUSTOMER_REPORTABLE DEFAULT 'T' WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('NCLINE_D_HIST', 'CUSTOMER_REPORTABLE');
	if @ex < 1
	begin
		ALTER TABLE NCLINE_D_HIST ADD CUSTOMER_REPORTABLE nvarchar(1) 
          CONSTRAINT DEFAULT_HIST_CUSTOMER_REPORTABLE DEFAULT 'T' WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('NC_TYPE', 'EDIT_REPORTABLE_ON_DISP_TAB');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE ADD EDIT_REPORTABLE_ON_DISP_TAB nvarchar(1) 
          CONSTRAINT DEFAULT_EDIT_REPORTABLE DEFAULT 'F' WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('NC_TYPE_HIST', 'EDIT_REPORTABLE_ON_DISP_TAB');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_HIST ADD EDIT_REPORTABLE_ON_DISP_TAB nvarchar(1) 
          CONSTRAINT DEFAULT_HIST_EDIT_REPORTABLE DEFAULT 'F' WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('NC_PROCESS_REPORT', 'DFLT_CUSTOMER_REPORTABLE');
	if @ex < 1
	begin
		ALTER TABLE NC_PROCESS_REPORT ADD DFLT_CUSTOMER_REPORTABLE nvarchar(1) 
          CONSTRAINT DEFAULT_DFLT_CUSTOMER_REPORTABLE DEFAULT 'F' WITH VALUES;
	end;
	
	select @cnt = count(1) from q_field where id = 961;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES (961, 'CUSTOMER_REPORTABLE', 'NC_LINE_GROUP', 'trueFalse', 'NCLINE_D.CUSTOMER_REPORTABLE');
    End;
	
	select @cnt = count(1) from Q_TYPE_FIELDS where Q_FIELD_ID = 961 AND Q_TYPE = 'NC';
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_FIELDS ( Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME) VALUES ('NC', 961, 65, 'trueFalse')
    End;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

