/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: mwi
       date: 02/24/2022
   versions: 10.0.0.17
      issue: TWJ-7493
       desc: Trim text saved text values for dropdown custom elements
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm220224d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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
	Update Q_CHOICE Set Q_VALUE = RTRIM(LTRIM(Q_VALUE))  Where RTRIM(LTRIM(Q_VALUE)) IS NOT NULL And RTRIM(LTRIM(Q_VALUE)) <> '';
	
	Update AM_CUSTOM_DATA Set TEXT_VALUE = RTRIM(LTRIM(TEXT_VALUE)) Where RTRIM(LTRIM(TEXT_VALUE)) IS NOT NULL And RTRIM(LTRIM(TEXT_VALUE)) <> '' And ELEMENT_ID In (Select Distinct ELEMENT_ID From G_UI_ELEMENTS Where ELEMENT_TYPE = 'dropdown');

    Update APQ_CUSTOM_DATA Set TEXT_VALUE = RTRIM(LTRIM(TEXT_VALUE)) Where RTRIM(LTRIM(TEXT_VALUE)) IS NOT NULL And RTRIM(LTRIM(TEXT_VALUE)) <> '' And  ELEMENT_ID In (Select Distinct ELEMENT_ID From G_UI_ELEMENTS Where ELEMENT_TYPE = 'dropdown');

    Update CA_CUSTOM_DATA Set TEXT_VALUE = RTRIM(LTRIM(TEXT_VALUE)) Where RTRIM(LTRIM(TEXT_VALUE)) IS NOT NULL And RTRIM(LTRIM(TEXT_VALUE)) <> '' And  ELEMENT_ID In (Select Distinct ELEMENT_ID From G_UI_ELEMENTS Where ELEMENT_TYPE = 'dropdown');

    Update CH_CUSTOM_DATA Set TEXT_VALUE = RTRIM(LTRIM(TEXT_VALUE)) Where RTRIM(LTRIM(TEXT_VALUE)) IS NOT NULL And RTRIM(LTRIM(TEXT_VALUE)) <> '' And  ELEMENT_ID In (Select Distinct ELEMENT_ID From G_UI_ELEMENTS Where ELEMENT_TYPE = 'dropdown');

    Update CM_CUSTOM_DATA Set TEXT_VALUE = RTRIM(LTRIM(TEXT_VALUE)) Where RTRIM(LTRIM(TEXT_VALUE)) IS NOT NULL And RTRIM(LTRIM(TEXT_VALUE)) <> '' And  ELEMENT_ID In (Select Distinct ELEMENT_ID From G_UI_ELEMENTS Where ELEMENT_TYPE = 'dropdown');

    Update DM_CUSTOM_DATA Set TEXT_VALUE = RTRIM(LTRIM(TEXT_VALUE)) Where RTRIM(LTRIM(TEXT_VALUE)) IS NOT NULL And RTRIM(LTRIM(TEXT_VALUE)) <> '' And  ELEMENT_ID In (Select Distinct ELEMENT_ID From G_UI_ELEMENTS Where ELEMENT_TYPE = 'dropdown');

    Update FME_CUSTOM_DATA Set TEXT_VALUE = RTRIM(LTRIM(TEXT_VALUE)) Where RTRIM(LTRIM(TEXT_VALUE)) IS NOT NULL And RTRIM(LTRIM(TEXT_VALUE)) <> '' And  ELEMENT_ID In (Select Distinct ELEMENT_ID From G_UI_ELEMENTS Where ELEMENT_TYPE = 'dropdown');

    Update GT_CUSTOM_DATA Set TEXT_VALUE = RTRIM(LTRIM(TEXT_VALUE)) Where RTRIM(LTRIM(TEXT_VALUE)) IS NOT NULL And RTRIM(LTRIM(TEXT_VALUE)) <> '' And  ELEMENT_ID In (Select Distinct ELEMENT_ID From G_UI_ELEMENTS Where ELEMENT_TYPE = 'dropdown');

    Update IM_CUSTOM_DATA Set TEXT_VALUE = RTRIM(LTRIM(TEXT_VALUE)) Where RTRIM(LTRIM(TEXT_VALUE)) IS NOT NULL And RTRIM(LTRIM(TEXT_VALUE)) <> '' And  ELEMENT_ID In (Select Distinct ELEMENT_ID From G_UI_ELEMENTS Where ELEMENT_TYPE = 'dropdown');

    Update IP_CUSTOM_DATA Set TEXT_VALUE = RTRIM(LTRIM(TEXT_VALUE)) Where RTRIM(LTRIM(TEXT_VALUE)) IS NOT NULL And RTRIM(LTRIM(TEXT_VALUE)) <> '' And  ELEMENT_ID In (Select Distinct ELEMENT_ID From G_UI_ELEMENTS Where ELEMENT_TYPE = 'dropdown');

    Update NC_CUSTOM_DATA Set TEXT_VALUE = RTRIM(LTRIM(TEXT_VALUE)) Where RTRIM(LTRIM(TEXT_VALUE)) IS NOT NULL And RTRIM(LTRIM(TEXT_VALUE)) <> '' And  ELEMENT_ID In (Select Distinct ELEMENT_ID From G_UI_ELEMENTS Where ELEMENT_TYPE = 'dropdown'); 

    Update RI_CUSTOM_DATA Set TEXT_VALUE = RTRIM(LTRIM(TEXT_VALUE)) Where RTRIM(LTRIM(TEXT_VALUE)) IS NOT NULL And RTRIM(LTRIM(TEXT_VALUE)) <> '' And  ELEMENT_ID In (Select Distinct ELEMENT_ID From G_UI_ELEMENTS Where ELEMENT_TYPE = 'dropdown');

    Update RSK_CUSTOM_DATA Set TEXT_VALUE = RTRIM(LTRIM(TEXT_VALUE)) Where RTRIM(LTRIM(TEXT_VALUE)) IS NOT NULL And RTRIM(LTRIM(TEXT_VALUE)) <> '' And  ELEMENT_ID In (Select Distinct ELEMENT_ID From G_UI_ELEMENTS Where ELEMENT_TYPE = 'dropdown');

    Update SN_CUSTOM_DATA Set TEXT_VALUE = RTRIM(LTRIM(TEXT_VALUE)) Where RTRIM(LTRIM(TEXT_VALUE)) IS NOT NULL And RTRIM(LTRIM(TEXT_VALUE)) <> '' And  ELEMENT_ID In (Select Distinct ELEMENT_ID From G_UI_ELEMENTS Where ELEMENT_TYPE = 'dropdown');

    Update SR_CUSTOM_DATA Set TEXT_VALUE = RTRIM(LTRIM(TEXT_VALUE)) Where RTRIM(LTRIM(TEXT_VALUE)) IS NOT NULL And RTRIM(LTRIM(TEXT_VALUE)) <> '' And  ELEMENT_ID In (Select Distinct ELEMENT_ID From G_UI_ELEMENTS Where ELEMENT_TYPE = 'dropdown');

    Update TRACEABLE_CUSTOM_DATA Set TEXT_VALUE = RTRIM(LTRIM(TEXT_VALUE)) Where RTRIM(LTRIM(TEXT_VALUE)) IS NOT NULL And RTRIM(LTRIM(TEXT_VALUE)) <> '' And  ELEMENT_ID In (Select Distinct ELEMENT_ID From G_UI_ELEMENTS Where ELEMENT_TYPE = 'dropdown');

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go