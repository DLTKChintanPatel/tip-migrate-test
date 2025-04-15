/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 04/15/2025
   versions: 10.19
      issue: 2361185
       desc: Convert Mixed case 'Nc' sub-string to 'NC' from popup names from FORM_DESC column in G_DLL_FORMS table
*/

DECLARE @filename varchar(10)
DECLARE @res int
SELECT @filename = 'm250415a'
EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
IF @res = 1
	BEGIN
		PRINT 'skipped ' + @filename 
		RETURN
	END
ELSE
BEGIN
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
        UPDATE G_DLL_FORMS
        SET FORM_DESC = 
            CASE
                WHEN LOWER(SUBSTRING(FORM_DESC, 1, 2)) = 'nc'
                    THEN 'NC' + SUBSTRING(FORM_DESC, 3, LEN(FORM_DESC))
                ELSE FORM_DESC
            END 
        WHERE FORM_DESC LIKE 'Nc%';


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;
GO
