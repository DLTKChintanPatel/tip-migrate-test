/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
    mods by: Aniket
       date: 07/02/2026
   versions: 10.20
      issue: 2722833
       desc: Backfill CA 5 Why Popup (G_DLL_FORMS form 82) for existing business units.
             The 5 Why feature (issue 2026445) shipped an upgrade backfill for NC only
             (o231221a); CA (82) and CH (83) had no corresponding backfill, so business
             units created before the feature never received form 82 and the CA 5 Why
             popup is not available in CA Type setup. Insert the missing row for every
             active business unit. Mirrors the NC backfill o231221a with CA form values.
*/

DECLARE
  filename VARCHAR(10);
  res NUMBER;
BEGIN
  filename := 'o260702a';
  res := update_begin_step(filename, '10.20');
  IF res = 1 THEN
    BEGIN
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    END;
  ELSE
    BEGIN
      dbms_output.put_line(concat('execute ', filename));
      -- ----------------------------------------------------------------------
      --            Put all SQL statements here
      -- ----------------------------------------------------------------------

      EXECUTE IMMEDIATE
      'INSERT INTO G_DLL_FORMS (DLL_FORM_SN, DLL_TYPE, DLL_NAME, MODULE, FORM_TYPE, FORM_ID,
         FORM_DESC, R_STATUS, WHO_MODIFIED, DATE_MODIFIED, APPLIES_TO_IDN, APPLIES_TO_DIS,
         APPLIES_TO_WCA, APPLIES_TO_WPD, APPLIES_TO_WD, APPLIES_TO_WCL, APPLIES_TO_PUR,
         APPLIES_TO_FLW, BUSINESS_UNIT, APPLIES_TO_EVAL, APPLIES_TO_COMP, ALLOW_NESTED_CODES)
       SELECT ''82'' AS DLL_FORM_SN, ''Q'' AS DLL_TYPE, ''capopup.dll'' AS DLL_NAME,
         ''CA'' AS MODULE, '''' AS FORM_TYPE, ''13'' AS FORM_ID,
         ''CA 5 Why Popup'' AS FORM_DESC, ''A'' AS R_STATUS,
         ''system'' AS WHO_MODIFIED, SYSDATE AS DATE_MODIFIED,
         ''T'' AS APPLIES_TO_IDN, ''T'' AS APPLIES_TO_DIS, ''T'' AS APPLIES_TO_WCA,
         ''F'' AS APPLIES_TO_WPD, ''F'' AS APPLIES_TO_WD, ''F'' AS APPLIES_TO_WCL,
         ''F'' AS APPLIES_TO_PUR, ''T'' AS APPLIES_TO_FLW, BU.BUSINESS_UNIT,
         ''F'' AS APPLIES_TO_EVAL, ''F'' AS APPLIES_TO_COMP,
         ''F'' AS ALLOW_NESTED_CODES
       FROM G_BUSINESS_UNIT BU
       WHERE BU.R_STATUS = ''A''
       AND NOT EXISTS (SELECT 1 FROM G_DLL_FORMS GD
                       WHERE GD.DLL_FORM_SN = 82 AND GD.MODULE = ''CA''
                         AND GD.BUSINESS_UNIT = BU.BUSINESS_UNIT)';

      -- ----------------------------------------------------------------------
      -- This EXECUTE MUST be here to prevent this batch from running again
      -- ----------------------------------------------------------------------
      update_end_step(filename);
      COMMIT;

    END;
  END IF;
END;
/

EXIT;
