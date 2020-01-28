/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 10/13/2019
   versions:
      issue:
       desc: Update SEQUENCE of Table MATERIAL_EXPIR_SUP_OVERRIDE
 New Fields:	
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  seq_exists exception;
  pragma exception_init(seq_exists, -00955);
  seq_not_exists exception;
  pragma exception_init(seq_not_exists, -02289);
  trigger_exists exception;
  pragma exception_init(trigger_exists, -38824);
BEGIN
  filename := 'o191014a';
  res := update_begin_step(filename, '10.0.0.06');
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


	  Begin
	 		 Execute IMMEDIATE 'DROP SEQUENCE MATERIAL_EXPR_SUP_OVERRIDE_SEQ';
		 exception
			 WHEN seq_not_exists THEN
				NULL; 
	 	end;
	  
		begin
		  Execute Immediate
		  'CREATE SEQUENCE MAT_EXPIRE_SUP_OVERRIDE_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
		 	exception
		 		WHEN seq_exists THEN
		 			NULL;
		end;
		
		begin
      Execute Immediate
		    'CREATE OR REPLACE TRIGGER MAT_EXPR_SUP_OVERRIDE_TR
			BEFORE INSERT ON MATERIAL_EXPIR_SUP_OVERRIDE
			FOR EACH ROW 
			WHEN ((NEW.MATERIAL_EXPIR_SUP_OVERRIDE_PK IS NULL) OR (NEW.MATERIAL_EXPIR_SUP_OVERRIDE_PK < 1))
			BEGIN
			  :NEW.MATERIAL_EXPIR_SUP_OVERRIDE_PK := MAT_EXPIRE_SUP_OVERRIDE_SEQ.NEXTVAL;
			END;';
      exception
       WHEN trigger_exists THEN
        NULL;
    end;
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
