/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 11/19/2024
   versions: 10.19
   issue:2070476
   desc: Add column NEXT_WORK_CENTER to SN_TRANS_CURR,SN_TRANS_HIST table.      
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o241119a';
  res := update_begin_step(filename, '10.19');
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
        --SN_TRANS_CURR--
        BEGIN
            EXECUTE IMMEDIATE 'ALTER TABLE SN_TRANS_CURR ADD NEXT_WORK_CENTER VARCHAR2(30 CHAR)';
            EXCEPTION
                WHEN column_exists THEN
                    NULL;
        END;

        BEGIN
            EXECUTE IMMEDIATE 'ALTER TABLE SN_TRANS_CURR_AUDIT ADD NEXT_WORK_CENTER VARCHAR2(30 CHAR)';
            EXCEPTION
                WHEN column_exists THEN
                    NULL;
        END;

        --SN_TRANS_HIST--
        BEGIN
            EXECUTE IMMEDIATE 'ALTER TABLE SN_TRANS_HIST ADD NEXT_WORK_CENTER VARCHAR2(30 CHAR)';
            EXCEPTION
                WHEN column_exists THEN
                    NULL;
        END;

        BEGIN
            EXECUTE IMMEDIATE 'ALTER TABLE SN_TRANS_HIST_AUDIT ADD NEXT_WORK_CENTER VARCHAR2(30 CHAR)';
            EXCEPTION
                WHEN column_exists THEN
                    NULL;
        END;
        
        BEGIN
         EXECUTE IMMEDIATE 'UPDATE Q_FIELD SET DB_FIELD=''SN_TRANS_CURR.NEXT_WORK_CENTER'' WHERE ID=1396';
            EXCEPTION
                WHEN table_not_exists THEN NULL;
                WHEN column_not_exists THEN NULL;
        END;

        DELETE FROM Q_JOIN WHERE JOIN_TABLE = 'gwopnwc' AND Q_TYPE = 'SFE_WO';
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