/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/26/2019
   versions: 10.0.0.08
      issue: 
       desc: Add Revised by and Date Revised columns into Factory code, defect location, design authority and fracas identifier tables
 New Fields: REVISED_BY, DATE_REVISED
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191126c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.08';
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
  IF COL_LENGTH('G_DESIGN_AUTHORITY','REVISED_BY') IS NULL
    ALTER TABLE G_DESIGN_AUTHORITY ADD REVISED_BY nvarchar(8) null;
  IF COL_LENGTH('G_DESIGN_AUTHORITY','DATE_REVISED') IS NULL
    ALTER TABLE G_DESIGN_AUTHORITY ADD DATE_REVISED datetime null;

  IF COL_LENGTH('G_FACTORY_CODE','REVISED_BY') IS NULL
    ALTER TABLE G_FACTORY_CODE ADD REVISED_BY nvarchar(8) null;
  IF COL_LENGTH('G_FACTORY_CODE','DATE_REVISED') IS NULL
    ALTER TABLE G_FACTORY_CODE ADD DATE_REVISED datetime null;

  IF COL_LENGTH('G_FRACAS_IDENTIFIER','REVISED_BY') IS NULL
    ALTER TABLE G_FRACAS_IDENTIFIER ADD REVISED_BY nvarchar(8) null;
  IF COL_LENGTH('G_FRACAS_IDENTIFIER','DATE_REVISED') IS NULL
    ALTER TABLE G_FRACAS_IDENTIFIER ADD DATE_REVISED datetime null;

  IF COL_LENGTH('G_DEFECT_LOCATION','REVISED_BY') IS NULL
    ALTER TABLE G_DEFECT_LOCATION ADD REVISED_BY nvarchar(8) null;
  IF COL_LENGTH('G_DEFECT_LOCATION','DATE_REVISED') IS NULL
    ALTER TABLE G_DEFECT_LOCATION ADD DATE_REVISED datetime null;
	
	execute update_end_step @p_update_filename = @filename;
end
go



