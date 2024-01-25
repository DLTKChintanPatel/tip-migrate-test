/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Travis Bemann
       date: 06/24/2020
      issue: TWJ-245
       desc: Added Location Comments to GT > Master / Process > Query Quick Find and GT > Process > Query Query Builder.
*/

set serveroutput on;
DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200625e';
  res := update_begin_step(filename, '10.0.0.13');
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
		select count(1) into res from Q_TYPE_FIELDS where q_type = 'GT_PR' and Q_FIELD_ID = 895;
		if res = 0 then
			insert into Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
			values('GT_PR', 895, 26, NULL, NULL, NULL, NULL);
		end if;
		
		select count(1) into res from Q_TYPE_FIELDS where q_type = 'GT_PR' and Q_FIELD_ID = 895;
		if res = 0 then
			insert into Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
			values('GT_PR', 895, 55, NULL, NULL, NULL);
		end if;
		
		select count(1) into res from Q_TYPE_QUICKFIELD where q_type = 'GT_MS' and Q_FIELD_ID = 895;
		if res = 0 then
			insert into Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
			values('GT_MS', 895, 80, NULL, NULL, NULL);
		end if;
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