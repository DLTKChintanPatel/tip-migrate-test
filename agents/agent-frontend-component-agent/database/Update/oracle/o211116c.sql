/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/16/2021
   versions: 10.0.0.16
      issue: TWJ-6015
       desc: Add DATE_RELEASED to sfe query builder for both WO and TI
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o211116c';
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

    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(1325, 'DATE_RELEASED', 'SFE_WO_GROUP', 'date', 'G_WORK_ORDERS.JOBDATE', 'F');
    EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        NULL;
    END;

    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('SFE_WO', 1325, 310, 'date', NULL, NULL);
    EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        NULL;
    END; 

    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('SFE_TI', 1325, 270, 'date', NULL, NULL);
    EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        NULL;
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