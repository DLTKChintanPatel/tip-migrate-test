/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 11/5/2019
    versions: 7.10.13
      issue: 38437
       desc: Add missing 1916 verification level letter
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191105a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.07';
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
	INSERT INTO G_SAMPLE_LETTERS (INSPECTION_LEVEL, CODE_LETTER, LOT_SIZE, R_STATUS, BUSINESS_UNIT, TIP_DEFAULT) SELECT '1916-VII', 'E', 30721, 'A', GBU.BUSINESS_UNIT, 'T' FROM G_BUSINESS_UNIT GBU WHERE GBU.R_STATUS = 'A' AND NOT EXISTS (SELECT 1 FROM G_SAMPLE_LETTERS GSL WHERE GSL.BUSINESS_UNIT = GBU.BUSINESS_UNIT AND GSL.INSPECTION_LEVEL = '1916-VII' AND GSL.CODE_LETTER = 'E' AND GSL.LOT_SIZE = 30721);
	
	execute update_end_step @p_update_filename = @filename;
end
go

