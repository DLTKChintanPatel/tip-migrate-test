/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 10/11/2022
   versions: 10.0.0.17
      issue: TWJ-8727
       desc: Update database field for standard asset number in GT Master> Query Builder.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
BEGIN
  filename := 'o221110a';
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

        BEGIN
            Execute Immediate 'UPDATE Q_FIELD SET DB_FIELD = ''GT_STD_USED.STD_TOOL_NUM'' WHERE ID = 970';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
		
		
		BEGIN
			SELECT count(1) INTO res FROM Q_JOIN WHERE JOIN_TABLE = 'GT_STD_USED' AND Q_TYPE = 'GT_MS' AND JOIN_LEVEL = 1;
			IF res = 0 THEN
				INSERT INTO Q_JOIN (JOIN_TABLE, Q_TYPE, JOIN_LEVEL, JOIN_TEXT) VALUES ('GT_STD_USED', 'GT_MS', 1, 'JOIN GT_STD_USED ON GT_MASTER.TOOL_NUM = GT_STD_USED.TOOL_NUM AND GT_STD_USED.BUSINESS_UNIT IN ( :buList )');
			END IF;
		END;
	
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
