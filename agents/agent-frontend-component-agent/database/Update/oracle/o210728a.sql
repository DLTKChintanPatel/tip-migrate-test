/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 07/28/2021
   versions: 10.0.0.16
      issue: TWJ-2849
       desc: Migrate SR_QIC_RANKS records to SR_QIC_RANKS_AUDIT
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o210728a';
  res := update_begin_step(filename, '10.0.0.16');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------
    
    INSERT INTO SR_QIC_RANKS_AUDIT
      (SUPPLIER_NUMBER, QIC_CODE, QIC_WEIGHT, QIC_RANK, BUSINESS_UNIT, SR_CATEGORY, SITE_CODE, COMMENTS_MTSN, ATTACHMENT_GRP, REVISED_BY, DATE_REVISED, REVISION)
    SELECT mainTable.SUPPLIER_NUMBER, mainTable.QIC_CODE, mainTable.QIC_WEIGHT, mainTable.QIC_RANK, mainTable.BUSINESS_UNIT, mainTable.SR_CATEGORY, mainTable.SITE_CODE, mainTable.COMMENTS_MTSN, mainTable.ATTACHMENT_GRP, 'system', sysdate, mainTable.REVISION
    FROM SR_QIC_RANKS mainTable
    LEFT JOIN SR_QIC_RANKS_AUDIT auditTable ON mainTable.SUPPLIER_NUMBER = auditTable.SUPPLIER_NUMBER 
      AND mainTable.QIC_CODE = auditTable.QIC_CODE
      AND mainTable.SR_CATEGORY = auditTable.SR_CATEGORY 
      AND mainTable.SITE_CODE = auditTable.SITE_CODE
      AND mainTable.BUSINESS_UNIT = auditTable.BUSINESS_UNIT
      AND mainTable.REVISION = auditTable.REVISION
    WHERE auditTable.REVISION IS NULL;

	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;

    end;
  End If;
END;
/

Exit;
