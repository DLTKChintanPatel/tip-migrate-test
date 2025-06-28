/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/17/2021
   versions: 10.0.0.16
      issue: TWJ-6014
       desc: Add Plan Number, Plan Revision and Priority query field for SFE query by TI and rename Plan to MFG plan in SFE query builder.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o211117a';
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
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE,Q_FIELD_ID,Q_ORDER,GROUPING_KEY,Q_OP_GROUP_NAME,MRU_NAME)
        VALUES ('SFE_TI',832,280,'SFE_WO_GROUP','number','planNumberMRU');
    EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        NULL;
    END;
    
    BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE,Q_FIELD_ID,Q_ORDER,GROUPING_KEY,Q_OP_GROUP_NAME,MRU_NAME)
			VALUES ('SFE_TI',833,290,'SFE_WO_GROUP','number','planRevisionMRU');
    EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        NULL;
    END;
    
    BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE,Q_FIELD_ID,Q_ORDER,GROUPING_KEY,Q_OP_GROUP_NAME)
			VALUES ('SFE_TI',872,300,'SFE_WO_GROUP','SFEpriority');
    EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        NULL;
    END;

		UPDATE Q_FIELD SET DISPLAY_KEY='MFG_PLAN_NUMBER' WHERE ID=832;
		UPDATE Q_FIELD SET DISPLAY_KEY='MFG_PLAN_REVISION' WHERE ID=833;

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
