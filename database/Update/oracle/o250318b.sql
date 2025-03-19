/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 03/18/2025
   versions: 10.19
      issue: 2344061
       desc: Adding FindForm option for "Customer - Contained in List" query in NC, CA, RI, AM modules.
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
	
BEGIN
  filename := 'o250318b';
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
	  
	 
	  BEGIN
	  
			UPDATE Q_FIELD SET Q_OP_GROUP_NAME = 'textfind' WHERE ID IN (125, 56, 344, 39);
			
			UPDATE Q_TYPE_FIELDS SET Q_OP_GROUP_NAME = 'textfind', MODAL_NAME = 'customerFindForm' WHERE Q_FIELD_ID = 125 AND Q_TYPE = 'NC';
			UPDATE Q_TYPE_FIELDS SET Q_OP_GROUP_NAME = 'textfind', MODAL_NAME = 'customerFindForm' WHERE Q_FIELD_ID = 56 AND Q_TYPE = 'CA';
			UPDATE Q_TYPE_FIELDS SET Q_OP_GROUP_NAME = 'textfind', MODAL_NAME = 'customerFindForm' WHERE Q_FIELD_ID = 344 AND Q_TYPE = 'RI';
			UPDATE Q_TYPE_FIELDS SET Q_OP_GROUP_NAME = 'textfind', MODAL_NAME = 'customerFindForm'WHERE Q_FIELD_ID = 39 AND Q_TYPE = 'AM';
			
			EXCEPTION
				WHEN column_not_exists THEN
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
EXIT;