/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 10/31/2023
   versions: 10.18
      issue: 2016770
       desc: Add TAB_OPT_FOR_CONTAINMENT_ACTION columns in CA_TYPE_EXT amd CA_TYPE_EXT_HIST tables.
	   		 Add CONTAIN_IMPLEMENTED, CONTAIN_PERFORMED_BY, CONTAIN_MTSN, CONTAIN_ATTACHMENT_GRP, DATE_CONTAIN_COMPLETE, DATE_CONTAINMENT_DUE columns in CALINE_CA_CO amd CALINE_CA_CO_HIST tables.

*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm231031a'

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

	set @ex = dbo.columnExists('CA_TYPE_EXT', 'TAB_OPT_FOR_CONTAINMENT_ACTION');
	if @ex < 1
	begin
		ALTER TABLE CA_TYPE_EXT ADD TAB_OPT_FOR_CONTAINMENT_ACTION NVARCHAR(1) NOT NULL DEFAULT 'D';
	end;


    set @ex = dbo.columnExists('CA_TYPE_EXT_HIST', 'TAB_OPT_FOR_CONTAINMENT_ACTION');
	if @ex < 1
	begin
		ALTER TABLE CA_TYPE_EXT_HIST ADD TAB_OPT_FOR_CONTAINMENT_ACTION NVARCHAR(1) NOT NULL DEFAULT 'D';
	end;



	set @ex = dbo.columnExists('CALINE_CA_CO', 'CONTAIN_IMPLEMENTED');
	if @ex < 1
	begin
		ALTER TABLE CALINE_CA_CO ADD CONTAIN_IMPLEMENTED NVARCHAR(1);
	end;

	set @ex = dbo.columnExists('CALINE_CA_CO', 'CONTAIN_PERFORMED_BY');
	if @ex < 1
	begin
		ALTER TABLE CALINE_CA_CO ADD CONTAIN_PERFORMED_BY NVARCHAR(8);
	end;

	set @ex = dbo.columnExists('CALINE_CA_CO', 'CONTAIN_MTSN');
	if @ex < 1
	begin
		ALTER TABLE CALINE_CA_CO ADD CONTAIN_MTSN NUMERIC(10, 0);
	end;

	set @ex = dbo.columnExists('CALINE_CA_CO', 'CONTAIN_ATTACHMENT_GRP');
	if @ex < 1
	begin
		ALTER TABLE CALINE_CA_CO ADD CONTAIN_ATTACHMENT_GRP NUMERIC(10, 0) NOT NULL DEFAULT 0;
	end;

	set @ex = dbo.columnExists('CALINE_CA_CO', 'DATE_CONTAIN_COMPLETE');
	if @ex < 1
	begin
		ALTER TABLE CALINE_CA_CO ADD DATE_CONTAIN_COMPLETE datetime;
	end;

	set @ex = dbo.columnExists('CALINE_CA_CO', 'DATE_CONTAINMENT_DUE');
	if @ex < 1
	begin
		ALTER TABLE CALINE_CA_CO ADD DATE_CONTAINMENT_DUE datetime;
	end;



	set @ex = dbo.columnExists('CALINE_CA_CO_HIST', 'CONTAIN_IMPLEMENTED');
	if @ex < 1
	begin
		ALTER TABLE CALINE_CA_CO_HIST ADD CONTAIN_IMPLEMENTED NVARCHAR(1);
	end;

	set @ex = dbo.columnExists('CALINE_CA_CO_HIST', 'CONTAIN_PERFORMED_BY');
	if @ex < 1
	begin
		ALTER TABLE CALINE_CA_CO_HIST ADD CONTAIN_PERFORMED_BY NVARCHAR(8);
	end;

	set @ex = dbo.columnExists('CALINE_CA_CO_HIST', 'CONTAIN_MTSN');
	if @ex < 1
	begin
		ALTER TABLE CALINE_CA_CO_HIST ADD CONTAIN_MTSN NUMERIC(10, 0);
	end;

	set @ex = dbo.columnExists('CALINE_CA_CO_HIST', 'CONTAIN_ATTACHMENT_GRP');
	if @ex < 1
	begin
		ALTER TABLE CALINE_CA_CO_HIST ADD CONTAIN_ATTACHMENT_GRP NUMERIC(10, 0) NOT NULL DEFAULT 0;
	end;

	set @ex = dbo.columnExists('CALINE_CA_CO_HIST', 'DATE_CONTAIN_COMPLETE');
	if @ex < 1
	begin
		ALTER TABLE CALINE_CA_CO_HIST ADD DATE_CONTAIN_COMPLETE datetime;
	end;

	set @ex = dbo.columnExists('CALINE_CA_CO_HIST', 'DATE_CONTAINMENT_DUE');
	if @ex < 1
	begin
		ALTER TABLE CALINE_CA_CO_HIST ADD DATE_CONTAINMENT_DUE datetime;
	end;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

