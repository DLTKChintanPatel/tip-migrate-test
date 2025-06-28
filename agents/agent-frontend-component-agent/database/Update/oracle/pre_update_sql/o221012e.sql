/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: mwi
   date: 10/12/2022
   versions: 10.0.0.17
   issue: TWJ-8599
   desc: Clear non-updated Memos and Attachments from copied GT Assets
*/


DECLARE 
	filename VARCHAR(10);
	res NUMBER;
BEGIN
  filename := 'o221012e';
  res := update_begin_step(filename, '10.0.0.17');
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
		UPDATE GT_MASTER 
		Set GT_MASTER_MTSN = 0 
		WHERE rowid IN (SELECT rid FROM ( SELECT rowid rid, ROW_NUMBER()OVER(PARTITION BY GT_MASTER_MTSN, BUSINESS_UNIT ORDER BY GT_MASTER_PK ASC) RN FROM GT_MASTER Where GT_MASTER_MTSN > 0  ) where rn > 1);
		
		UPDATE GT_MASTER 
		Set ATTACHMENT_GRP = 0 
		WHERE rowid IN (SELECT rid FROM ( SELECT rowid rid, ROW_NUMBER()OVER(PARTITION BY ATTACHMENT_GRP, BUSINESS_UNIT ORDER BY GT_MASTER_PK ASC) RN FROM GT_MASTER Where ATTACHMENT_GRP > 0  ) where rn > 1);
		
		UPDATE GT_MASTER 
		Set CATALOG_MTSN = 0 
		WHERE rowid IN (SELECT rid FROM ( SELECT rowid rid, ROW_NUMBER()OVER(PARTITION BY CATALOG_MTSN, BUSINESS_UNIT ORDER BY GT_MASTER_PK ASC) RN FROM GT_MASTER Where CATALOG_MTSN > 0  ) where rn > 1);
		
		UPDATE GT_MASTER 
		Set TOOL_LIMITATION_MTSN = 0 
		WHERE rowid IN (SELECT rid FROM ( SELECT rowid rid, ROW_NUMBER()OVER(PARTITION BY TOOL_LIMITATION_MTSN, BUSINESS_UNIT ORDER BY GT_MASTER_PK ASC) RN FROM GT_MASTER Where TOOL_LIMITATION_MTSN > 0  ) where rn > 1);
		
		UPDATE GT_MASTER 
		Set TOOL_LIMITATION_ATTACH_GRP = 0 
		WHERE rowid IN (SELECT rid FROM ( SELECT rowid rid, ROW_NUMBER()OVER(PARTITION BY TOOL_LIMITATION_ATTACH_GRP, BUSINESS_UNIT ORDER BY GT_MASTER_PK ASC) RN FROM GT_MASTER Where TOOL_LIMITATION_ATTACH_GRP > 0  ) where rn > 1);
		
		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
		update_end_step(filename);
		COMMIT;
	  
    END;
  End If;	 
END;
/
Exit;