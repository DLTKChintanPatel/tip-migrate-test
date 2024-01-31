/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 10/26/2022
   versions: WEB
      issue: TWJ-8643
       desc: Insert Z_NEXT_ID for G_AGENT_LOG table for all Business Units
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  BusinessUnit varchar2(3 char);
  zNextId NUMBER;
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
   
  CURSOR business_unit_cursor is 
    SELECT DISTINCT BUSINESS_UNIT FROM G_BUSINESS_UNIT;
BEGIN
  filename := 'o221026d';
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
	  OPEN business_unit_cursor; 
	   LOOP 
	   FETCH business_unit_cursor into BusinessUnit; 
		  EXIT WHEN business_unit_cursor%notfound;    
		 
		DECLARE max_id number := 0;
		    BEGIN
            SELECT NVL(MAX(LOG_ID_FOR_EACH_RUN),0) INTO max_id FROM G_AGENT_LOG;
            SELECT NEXT_ID + 1 INTO zNextId FROM Z_NEXT_ID zni 
                WHERE zni.TABLE_NAME = 'G_AGENT_LOG' AND zni.BUSINESS_UNIT = BusinessUnit AND zni.FIELD_NAME = 'LOG_ID_FOR_EACH_RUN';
            UPDATE Z_NEXT_ID SET NEXT_ID = max_id WHERE TABLE_NAME = 'G_AGENT_LOG' AND BUSINESS_UNIT = BusinessUnit AND FIELD_NAME = 'LOG_ID_FOR_EACH_RUN';
            EXCEPTION
                WHEN NO_DATA_FOUND THEN
                BEGIN 
                SELECT NVL(MAX(LOG_ID_FOR_EACH_RUN),0) INTO max_id FROM G_AGENT_LOG;
                INSERT INTO Z_NEXT_ID (BUSINESS_UNIT , FIELD_NAME , TABLE_NAME , NEXT_ID )
                    VALUES(BusinessUnit, 'LOG_ID_FOR_EACH_RUN', 'G_AGENT_LOG', max_id);
                    zNextId := 1; 
                END;
               WHEN table_not_exists THEN NULL;
            END;
	   END LOOP; 
	   CLOSE business_unit_cursor; 
	  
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