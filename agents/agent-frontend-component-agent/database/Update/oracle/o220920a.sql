/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: mwi
       date: 09/20/2022
   versions: 10.0.0.17
      issue: TWJ-8453
       desc: Update the R_STATUS of GT_MASTER related memos to match the R_STATUS of the GT_MASTER record
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o220920a';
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
        Update GT_MEMO_TEXT
		Set R_STATUS = 
		(Select R_STATUS
		From GT_MASTER
		Where GT_MASTER.BUSINESS_UNIT = GT_MEMO_TEXT.BUSINESS_UNIT
		And GT_MASTER.GT_MASTER_MTSN = GT_MEMO_TEXT.MTSN
		And GT_MASTER.R_STATUS <> GT_MEMO_TEXT.R_STATUS)
		Where Exists
		(Select 1
		From GT_MASTER
		Where GT_MASTER.BUSINESS_UNIT = GT_MEMO_TEXT.BUSINESS_UNIT
		And GT_MASTER.GT_MASTER_MTSN = GT_MEMO_TEXT.MTSN
		And GT_MASTER.R_STATUS <> GT_MEMO_TEXT.R_STATUS); 

		Update GT_MEMO_TEXT
		Set R_STATUS = 
		(Select R_STATUS
		From GT_MASTER
		Where GT_MASTER.BUSINESS_UNIT = GT_MEMO_TEXT.BUSINESS_UNIT
		And GT_MASTER.CATALOG_MTSN = GT_MEMO_TEXT.MTSN
		And GT_MASTER.R_STATUS <> GT_MEMO_TEXT.R_STATUS)
		Where Exists
		(Select 1
		From GT_MASTER
		Where GT_MASTER.BUSINESS_UNIT = GT_MEMO_TEXT.BUSINESS_UNIT
		And GT_MASTER.CATALOG_MTSN = GT_MEMO_TEXT.MTSN
		And GT_MASTER.R_STATUS <> GT_MEMO_TEXT.R_STATUS);

		Update GT_MEMO_TEXT
		Set R_STATUS = 
		(Select R_STATUS
		From GT_MASTER
		Where GT_MASTER.BUSINESS_UNIT = GT_MEMO_TEXT.BUSINESS_UNIT
		And GT_MASTER.TOOL_LIMITATION_MTSN = GT_MEMO_TEXT.MTSN
		And GT_MASTER.R_STATUS <> GT_MEMO_TEXT.R_STATUS)
		Where Exists
		(Select 1
		From GT_MASTER
		Where GT_MASTER.BUSINESS_UNIT = GT_MEMO_TEXT.BUSINESS_UNIT
		And GT_MASTER.TOOL_LIMITATION_MTSN = GT_MEMO_TEXT.MTSN
		And GT_MASTER.R_STATUS <> GT_MEMO_TEXT.R_STATUS); 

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