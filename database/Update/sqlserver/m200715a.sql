/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 15/07/2020
   versions: 10.0.0.14
      issue: TWJ-580
       desc: Add new column APPLIES_TO_SFE_IP, APPLIES_TO_SFE_SN and APPLIES_TO_SHOP_FLOOR in tables NC_TYPE_EXT and NC_TYPE_EXT_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200715a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.14';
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

	set @ex = dbo.columnExists('NC_TYPE_EXT', 'APPLIES_TO_SFE_IP');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_EXT ADD APPLIES_TO_SFE_IP NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;

    set @ex = dbo.columnExists('NC_TYPE_EXT', 'APPLIES_TO_SFE_SN');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_EXT ADD APPLIES_TO_SFE_SN NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;

    set @ex = dbo.columnExists('NC_TYPE_EXT', 'APPLIES_TO_SHOP_FLOOR');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_EXT ADD APPLIES_TO_SHOP_FLOOR NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;

	set @ex = dbo.columnExists('NC_TYPE_EXT_HIST', 'APPLIES_TO_SFE_IP');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_EXT_HIST ADD APPLIES_TO_SFE_IP NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;

    set @ex = dbo.columnExists('NC_TYPE_EXT_HIST', 'APPLIES_TO_SFE_SN');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_EXT_HIST ADD APPLIES_TO_SFE_SN NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;

    set @ex = dbo.columnExists('NC_TYPE_EXT_HIST', 'APPLIES_TO_SHOP_FLOOR');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_EXT_HIST ADD APPLIES_TO_SHOP_FLOOR NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go