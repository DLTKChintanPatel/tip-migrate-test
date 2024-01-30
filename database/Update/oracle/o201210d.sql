/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 12/10/2020
   versions: 10.0.0.15
   issue: TWJ-1682
   desc: Updated column length in different tables
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  allready_not_null EXCEPTION;
  PRAGMA EXCEPTION_INIT(allready_not_null, -1442);
BEGIN
  filename := 'o201210d';
  res := update_begin_step(filename, '10.0.0.15');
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
            Execute Immediate 'ALTER TABLE AC_ID_ASSOCIATION MODIFY ASSOCIATION VARCHAR2(12 CHAR) NOT NULL';
        EXCEPTION
        WHEN allready_not_null THEN
            NULL;
        END;

        BEGIN
            Execute Immediate 'ALTER TABLE AC_ID_ASSOCIATION_AUDIT MODIFY ASSOCIATION VARCHAR2(12 CHAR) NOT NULL';
        EXCEPTION
        WHEN allready_not_null THEN
            NULL;
        END;

        Execute Immediate 'ALTER TABLE SR_QIC_RANKS_AUDIT MODIFY REVISED_BY VARCHAR2(20 CHAR)';

        BEGIN
          Execute Immediate 'ALTER TABLE Q_JOIN MODIFY JOIN_TEXT VARCHAR2(1024 CHAR) NOT NULL';
        EXCEPTION
        WHEN allready_not_null THEN
            NULL;
        END;

        Execute Immediate 'ALTER TABLE SN_LOWER_LEVEL MODIFY ISSUED_QUANTITY NUMBER(16, 6)';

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