/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
   mods by: TIP Development Team
   date: 04/27/2026
   versions: 10.20
   issue: Personnel Class and Personnel Type Uppercase Display Issue
   desc: Convert existing PERSONNEL_CLASS and PERSONNEL_TYPE values to uppercase
         to ensure consistency between form input display and grid list display.
         This fixes the issue where values appear in uppercase during input
         (due to CSS styling) but display in lowercase/mixed case in the grid.

         Backend fix already ensures new records are saved in uppercase.
         This script converts existing lowercase records.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @class_count int = 0
DECLARE @type_count int = 0

select @filename = 'm260427a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.20';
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

  -- Update TM_PERSONNEL_CLASS - Convert PERSONNEL_CLASS to uppercase
  -- Use case-sensitive collation to properly detect lowercase values
  BEGIN TRY
    UPDATE TM_PERSONNEL_CLASS
    SET PERSONNEL_CLASS = UPPER(LTRIM(RTRIM(PERSONNEL_CLASS)))
    WHERE PERSONNEL_CLASS COLLATE SQL_Latin1_General_CP1_CS_AS != UPPER(LTRIM(RTRIM(PERSONNEL_CLASS)));

    SET @class_count = @@ROWCOUNT;
    PRINT 'Updated ' + CAST(@class_count AS varchar(10)) + ' TM_PERSONNEL_CLASS records to uppercase';
  END TRY
  BEGIN CATCH
    PRINT 'Error updating TM_PERSONNEL_CLASS: ' + ERROR_MESSAGE();
    THROW;
  END CATCH

  -- Update TM_PERSONNEL_TYPE - Convert PERSONNEL_TYPE to uppercase
  -- Use case-sensitive collation to properly detect lowercase values
  BEGIN TRY
    UPDATE TM_PERSONNEL_TYPE
    SET PERSONNEL_TYPE = UPPER(LTRIM(RTRIM(PERSONNEL_TYPE)))
    WHERE PERSONNEL_TYPE COLLATE SQL_Latin1_General_CP1_CS_AS != UPPER(LTRIM(RTRIM(PERSONNEL_TYPE)));

    SET @type_count = @@ROWCOUNT;
    PRINT 'Updated ' + CAST(@type_count AS varchar(10)) + ' TM_PERSONNEL_TYPE records to uppercase';
  END TRY
  BEGIN CATCH
    PRINT 'Error updating TM_PERSONNEL_TYPE: ' + ERROR_MESSAGE();
    THROW;
  END CATCH

  PRINT 'Successfully converted Personnel Class and Personnel Type values to uppercase';
  PRINT 'Total records updated: ' + CAST((@class_count + @type_count) AS varchar(10));

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
