/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 10/10/2023
   versions: 10.17.1
      issue: 2019372
       desc: Setting default value to SQL database table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm231010e'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.17.1';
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

    set @cnt = dbo.columnExists('GT_CAL_RECORD', 'CAL_COMPLETE');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'GT_CAL_RECORD' and column_name = 'CAL_COMPLETE' and column_default is not null))
		begin
			ALTER TABLE GT_CAL_RECORD ADD DEFAULT ('F') FOR CAL_COMPLETE;
		end;
	end;

	set @cnt = dbo.columnExists('GT_CAL_RECORD', 'CAL_TYPE');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'GT_CAL_RECORD' and column_name = 'CAL_TYPE' and column_default is not null))
		begin
			ALTER TABLE GT_CAL_RECORD ADD DEFAULT ('C') FOR CAL_TYPE;
		end;
	end;

	set @cnt = dbo.columnExists('GT_CAL_RECORD', 'PM_COMPLETE');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'GT_CAL_RECORD' and column_name = 'PM_COMPLETE' and column_default is not null))
		begin
			ALTER TABLE GT_CAL_RECORD ADD DEFAULT ('F') FOR PM_COMPLETE;
		end;
	end;

	set @cnt = dbo.columnExists('RI_CRITERIA', 'MEASUREMENT_REQ');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'RI_CRITERIA' and column_name = 'MEASUREMENT_REQ' and column_default is not null))
		begin
			ALTER TABLE RI_CRITERIA ADD DEFAULT ('F') FOR MEASUREMENT_REQ;
		end;
	end;

	set @cnt = dbo.columnExists('RI_CRITERIA', 'FIRSTARTICLE');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'RI_CRITERIA' and column_name = 'FIRSTARTICLE' and column_default is not null))
		begin
			ALTER TABLE RI_CRITERIA ADD DEFAULT ('F') FOR FIRSTARTICLE;
		end;
	end;

	set @cnt = dbo.columnExists('RI_CRITERIA', 'ENGINEERING');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'RI_CRITERIA' and column_name = 'ENGINEERING' and column_default is not null))
		begin
			ALTER TABLE RI_CRITERIA ADD DEFAULT ('F') FOR ENGINEERING;
		end;
	end;

	set @cnt = dbo.columnExists('RI_CRITERIA', 'LOT_BY_LOT');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'RI_CRITERIA' and column_name = 'LOT_BY_LOT' and column_default is not null))
		begin
			ALTER TABLE RI_CRITERIA ADD DEFAULT ('F') FOR LOT_BY_LOT;
		end;
	end;

	set @cnt = dbo.columnExists('RI_CRITERIA', 'PERIODIC_INSP');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'RI_CRITERIA' and column_name = 'PERIODIC_INSP' and column_default is not null))
		begin
			ALTER TABLE RI_CRITERIA ADD DEFAULT ('F') FOR PERIODIC_INSP;
		end;
	end;

	set @cnt = dbo.columnExists('RI_CRITERIA', 'PERCENT_QTY');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'RI_CRITERIA' and column_name = 'PERCENT_QTY' and column_default is not null))
		begin
			ALTER TABLE RI_CRITERIA ADD DEFAULT (100) FOR PERCENT_QTY;
		end;
	end;

	set @cnt = dbo.columnExists('RI_CRITERIA', 'APPLIES_TO_CERTIFY');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'RI_CRITERIA' and column_name = 'APPLIES_TO_CERTIFY' and column_default is not null))
		begin
			ALTER TABLE RI_CRITERIA ADD DEFAULT ('F') FOR APPLIES_TO_CERTIFY;
		end;
	end;

	set @cnt = dbo.columnExists('RI_CRITERIA', 'SOURCE_INSP');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'RI_CRITERIA' and column_name = 'SOURCE_INSP' and column_default is not null))
		begin
			ALTER TABLE RI_CRITERIA ADD DEFAULT ('F') FOR SOURCE_INSP;
		end;
	end;

	set @cnt = dbo.columnExists('RI_CRITERIA', 'R_STATUS');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'RI_CRITERIA' and column_name = 'R_STATUS' and column_default is not null))
		begin
			ALTER TABLE RI_CRITERIA ADD DEFAULT ('A') FOR R_STATUS;
		end;
	end;

	set @cnt = dbo.columnExists('RI_CRITERIA', 'ACCOUNTABILITY');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'RI_CRITERIA' and column_name = 'ACCOUNTABILITY' and column_default is not null))
		begin
			ALTER TABLE RI_CRITERIA ADD DEFAULT ('C') FOR ACCOUNTABILITY;
		end;
	end;

	set @cnt = dbo.columnExists('RI_CRITERIA', 'MEASUREMENT_TYPE');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'RI_CRITERIA' and column_name = 'MEASUREMENT_TYPE' and column_default is not null))
		begin
			ALTER TABLE RI_CRITERIA ADD DEFAULT ('A') FOR MEASUREMENT_TYPE;
		end;
	end;

	set @cnt = dbo.columnExists('RI_CRITERIA', 'TOLERANCE_TYPE');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'RI_CRITERIA' and column_name = 'TOLERANCE_TYPE' and column_default is not null))
		begin
			ALTER TABLE RI_CRITERIA ADD DEFAULT ('D') FOR TOLERANCE_TYPE;
		end;
	end;

	set @cnt = dbo.columnExists('RI_CRITERIA', 'TOOL_NUMBERS_REQUIRED');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'RI_CRITERIA' and column_name = 'TOOL_NUMBERS_REQUIRED' and column_default is not null))
		begin
			ALTER TABLE RI_CRITERIA ADD DEFAULT ('F') FOR TOOL_NUMBERS_REQUIRED;
		end;
	end;

	set @cnt = dbo.columnExists('RI_CRITERIA', 'ALLOW_ATTRIBUTE_SPECS');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'RI_CRITERIA' and column_name = 'ALLOW_ATTRIBUTE_SPECS' and column_default is not null))
		begin
			ALTER TABLE RI_CRITERIA ADD DEFAULT ('F') FOR ALLOW_ATTRIBUTE_SPECS;
		end;
	end;

	set @cnt = dbo.columnExists('G_CHAR_MNGMNT_BUBBLES_HIST', 'MAPPED_FIELD_REL_PK');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_CHAR_MNGMNT_BUBBLES_HIST' and column_name = 'MAPPED_FIELD_REL_PK' and column_default is not null))
		begin
			ALTER TABLE G_CHAR_MNGMNT_BUBBLES_HIST ADD DEFAULT (0) FOR MAPPED_FIELD_REL_PK;
		end;
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go