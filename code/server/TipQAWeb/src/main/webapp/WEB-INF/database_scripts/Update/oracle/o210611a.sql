/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: njp
       date: 06/11/2021
   versions: 10.0.0.16
      issue: TWJ-5300, TWJ-5301, TWJ-5302	
       desc: Adding Date Idnetified, Customer CA Number and Customer Due Date to quick find query
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o210611a';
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
            INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('CA', 291, 19);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('CA', 277, 20);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;
		
		BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('CA', 290, 21);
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