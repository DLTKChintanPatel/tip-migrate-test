/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis Solutions
       date: 07/09/2022
   versions: 10.0.0.17
      issue: TWJ-7728
       desc: Change Grouping key for RI Project Description in Q_TYPE_FIELDS
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @projectDescID int
DECLARE @productSubGroupOrder int
SELECT @filename = 'm220912a'

EXECUTE @res = update_BEGIN_step @p_update_filename = @filename, @p_version = '10.0.0.17';
IF @res = 1
BEGIN
	PRINT 'skipped ' + @filename 
	RETURN
END
Else
BEGIN
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	
	SELECT @projectDescID = ID FROM Q_FIELD 
		WHERE DISPLAY_KEY = 'PROJECT_DESCRIPTION' AND GROUPING_KEY = 'SI_INFO_GROUP' AND ID < 100000;
	
	IF @projectDescID > 1
    BEGIN
	  UPDATE Q_TYPE_FIELDS SET GROUPING_KEY = 'RI_INFO_GROUP'
	  WHERE Q_FIELD_ID = @projectDescID;
    End; 

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_END_step @p_update_filename = @filename;
END
GO
