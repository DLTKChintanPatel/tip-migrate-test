/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 10/22/2021
   versions: 10.0.0.16
      issue: TWJ-5941
       desc: Add First Name and Last in Personnel Master Quick Find
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o211022a';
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

        UPDATE Q_TYPE_QUICKFIELD SET Q_ORDER = Q_ORDER + 2 WHERE Q_TYPE = 'TM_PM';

        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('TM_PM', 655, 1, 'text', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('TM_PM', 656, 2, 'text', NULL, NULL);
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