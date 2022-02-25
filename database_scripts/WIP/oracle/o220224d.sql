/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: mwi
       date: 02/24/2022
   versions: 10.0.0.17
      issue: TWJ-7493
       desc: Trim text saved text values for dropdown custom elements
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o220224d';
  res := update_BEGIN_step(filename, '10.0.0.17');
  IF res = 1 then
    BEGIN
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    END;
  Else
    BEGIN
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------
      Update Q_CHOICE Set Q_VALUE = TRIM(Q_VALUE) Where TRIM(Q_VALUE) IS NOT NULL;
	  
	  Update AM_CUSTOM_DATA Set TEXT_VALUE = TRIM(TEXT_VALUE) Where TRIM(TEXT_VALUE) IS NOT NULL And ELEMENT_ID In (Select Distinct ELEMENT_ID From G_UI_ELEMENTS Where ELEMENT_TYPE = 'dropdown');

      Update APQ_CUSTOM_DATA Set TEXT_VALUE = TRIM(TEXT_VALUE) Where TRIM(TEXT_VALUE) IS NOT NULL And ELEMENT_ID In (Select Distinct ELEMENT_ID From G_UI_ELEMENTS Where ELEMENT_TYPE = 'dropdown');

      Update CA_CUSTOM_DATA Set TEXT_VALUE = TRIM(TEXT_VALUE) Where TRIM(TEXT_VALUE) IS NOT NULL And ELEMENT_ID In (Select Distinct ELEMENT_ID From G_UI_ELEMENTS Where ELEMENT_TYPE = 'dropdown');

      Update CH_CUSTOM_DATA Set TEXT_VALUE = TRIM(TEXT_VALUE) Where TRIM(TEXT_VALUE) IS NOT NULL And ELEMENT_ID In (Select Distinct ELEMENT_ID From G_UI_ELEMENTS Where ELEMENT_TYPE = 'dropdown');

      Update CM_CUSTOM_DATA Set TEXT_VALUE = TRIM(TEXT_VALUE) Where TRIM(TEXT_VALUE) IS NOT NULL And ELEMENT_ID In (Select Distinct ELEMENT_ID From G_UI_ELEMENTS Where ELEMENT_TYPE = 'dropdown');

      Update DM_CUSTOM_DATA Set TEXT_VALUE = TRIM(TEXT_VALUE) Where TRIM(TEXT_VALUE) IS NOT NULL And ELEMENT_ID In (Select Distinct ELEMENT_ID From G_UI_ELEMENTS Where ELEMENT_TYPE = 'dropdown');

      Update FME_CUSTOM_DATA Set TEXT_VALUE = TRIM(TEXT_VALUE) Where TRIM(TEXT_VALUE) IS NOT NULL And ELEMENT_ID In (Select Distinct ELEMENT_ID From G_UI_ELEMENTS Where ELEMENT_TYPE = 'dropdown');

      Update GT_CUSTOM_DATA Set TEXT_VALUE = TRIM(TEXT_VALUE) Where TRIM(TEXT_VALUE) IS NOT NULL And ELEMENT_ID In (Select Distinct ELEMENT_ID From G_UI_ELEMENTS Where ELEMENT_TYPE = 'dropdown');

      Update IM_CUSTOM_DATA Set TEXT_VALUE = TRIM(TEXT_VALUE) Where TRIM(TEXT_VALUE) IS NOT NULL And ELEMENT_ID In (Select Distinct ELEMENT_ID From G_UI_ELEMENTS Where ELEMENT_TYPE = 'dropdown');

      Update IP_CUSTOM_DATA Set TEXT_VALUE = TRIM(TEXT_VALUE) Where TRIM(TEXT_VALUE) IS NOT NULL And ELEMENT_ID In (Select Distinct ELEMENT_ID From G_UI_ELEMENTS Where ELEMENT_TYPE = 'dropdown');

      Update NC_CUSTOM_DATA Set TEXT_VALUE = TRIM(TEXT_VALUE) Where TRIM(TEXT_VALUE) IS NOT NULL And ELEMENT_ID In (Select Distinct ELEMENT_ID From G_UI_ELEMENTS Where ELEMENT_TYPE = 'dropdown'); 

      Update RI_CUSTOM_DATA Set TEXT_VALUE = TRIM(TEXT_VALUE) Where TRIM(TEXT_VALUE) IS NOT NULL And ELEMENT_ID In (Select Distinct ELEMENT_ID From G_UI_ELEMENTS Where ELEMENT_TYPE = 'dropdown');

      Update RSK_CUSTOM_DATA Set TEXT_VALUE = TRIM(TEXT_VALUE) Where TRIM(TEXT_VALUE) IS NOT NULL And ELEMENT_ID In (Select Distinct ELEMENT_ID From G_UI_ELEMENTS Where ELEMENT_TYPE = 'dropdown');

      Update SN_CUSTOM_DATA Set TEXT_VALUE = TRIM(TEXT_VALUE) Where TRIM(TEXT_VALUE) IS NOT NULL And ELEMENT_ID In (Select Distinct ELEMENT_ID From G_UI_ELEMENTS Where ELEMENT_TYPE = 'dropdown');

      Update SR_CUSTOM_DATA Set TEXT_VALUE = TRIM(TEXT_VALUE) Where TRIM(TEXT_VALUE) IS NOT NULL And ELEMENT_ID In (Select Distinct ELEMENT_ID From G_UI_ELEMENTS Where ELEMENT_TYPE = 'dropdown');

      Update TRACEABLE_CUSTOM_DATA Set TEXT_VALUE = TRIM(TEXT_VALUE) Where TRIM(TEXT_VALUE) IS NOT NULL And ELEMENT_ID In (Select Distinct ELEMENT_ID From G_UI_ELEMENTS Where ELEMENT_TYPE = 'dropdown');

	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_END_step(filename);
	  commit;
	  
    END;
  END IF;	 
END;
/

Exit;