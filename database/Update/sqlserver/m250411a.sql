/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 04/11/2025
   versions: 10.19
      issue: 2361185
       desc: Convert Mixed case 'Nc' sub-string to 'NC' for the Popup names that appear in the MD > Popup Code
*/

DECLARE @filename varchar(10)
DECLARE @res int
SELECT @filename = 'm250411a'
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

        UPDATE G_DLL_FORMS SET FORM_DESC = 'NC Closure Popup(4)' WHERE FORM_DESC = 'Nc Closure Popup(4)';

        UPDATE G_DLL_FORMS SET FORM_DESC = 'NC Disposition Popup(7)' WHERE FORM_DESC = 'Nc Disposition Popup(7)';

        UPDATE G_DLL_FORMS SET FORM_DESC = 'NC Generic Popup(1)' WHERE FORM_DESC = 'Nc Generic Popup(1)';

        UPDATE G_DLL_FORMS SET FORM_DESC = 'NC Predisposition Popup(7)' WHERE FORM_DESC = 'Nc Predisposition Popup(7)';

        UPDATE G_DLL_FORMS SET FORM_DESC = 'NC Predisposition Popup(9)' WHERE FORM_DESC = 'Nc Predisposition Popup(9)';

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;
GO
