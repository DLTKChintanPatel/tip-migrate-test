/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/29/2020
   versions: 10.0.0.15
      issue: TWJ-980
       desc: Update Part Group search fields in QueryBuilder/QuickFind for Ip and Ri
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200929b';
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
      --            Put all SQL statements here
      -- ----------------------------------------------------------------------
      
      UPDATE Q_TYPE_FIELDS SET MODAL_NAME='partGroupFindForm',Q_OP_GROUP_NAME='textfind'
		WHERE Q_TYPE='RI' AND Q_FIELD_ID=105 AND Q_OP_GROUP_NAME = 'text' AND MODAL_NAME IS NULL;
      
      BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE,Q_FIELD_ID,Q_ORDER,Q_OP_GROUP_NAME,MODAL_NAME)
		    VALUES ('RI',105,4,'textfind','partGroupFindForm');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
	  
	 UPDATE Q_TYPE_FIELDS SET MODAL_NAME='partGroupFindForm',Q_OP_GROUP_NAME='textfind' 
		WHERE Q_TYPE='IP' AND Q_FIELD_ID=523 AND Q_OP_GROUP_NAME = 'text' AND MODAL_NAME IS NULL;
		
      BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE,Q_FIELD_ID,Q_ORDER,Q_OP_GROUP_NAME,MODAL_NAME) 
		VALUES ('IP',523,6,'textfind','partGroupFindForm');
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