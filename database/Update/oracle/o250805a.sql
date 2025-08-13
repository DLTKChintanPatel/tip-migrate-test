/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 08/05/2025
   versions: 10.19.5
      issue: 2440803
       desc: Fix incorrect trigger names and sequences for G_DASHBOARD_USER_WEB and G_DASHBOARD_CONFIG_WEB
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o250805a';
  res := update_begin_step(filename, '10.19.5');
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
	  
	  -- Ensure G_DASHBOARD_USER_WEB_SEQ sequence exists with proper start value
	  BEGIN
	    BEGIN
	      Execute Immediate 'DROP SEQUENCE G_DASHBOARD_USER_WEB_SEQ';
	      dbms_output.put_line('Dropped existing G_DASHBOARD_USER_WEB_SEQ sequence');
	    EXCEPTION WHEN OTHERS THEN 
	      IF SQLCODE = -2289 THEN
	        dbms_output.put_line('G_DASHBOARD_USER_WEB_SEQ sequence does not exist');
	      ELSE
	        RAISE;
	      END IF;
	    END;
	    
	    DECLARE seqval NUMBER; 
	    BEGIN 
	      SELECT (NVL(MAX(G_DASHBOARD_USER_WEB_PK),0) + 1) INTO seqval FROM G_DASHBOARD_USER_WEB; 
	      execute immediate('CREATE SEQUENCE G_DASHBOARD_USER_WEB_SEQ MINVALUE 0 START WITH '||seqval||' INCREMENT BY 1 CACHE 20'); 
	      dbms_output.put_line('Created G_DASHBOARD_USER_WEB_SEQ sequence starting with ' || seqval);
	    END;
	  EXCEPTION WHEN OTHERS THEN 
	    RAISE;
	  END;
	  
	  -- Ensure G_DASHBOARD_CONFIG_WEB_SEQ sequence exists with proper start value
	  BEGIN
	    BEGIN
	      Execute Immediate 'DROP SEQUENCE G_DASHBOARD_CONFIG_WEB_SEQ';
	      dbms_output.put_line('Dropped existing G_DASHBOARD_CONFIG_WEB_SEQ sequence');
	    EXCEPTION WHEN OTHERS THEN 
	      IF SQLCODE = -2289 THEN
	        dbms_output.put_line('G_DASHBOARD_CONFIG_WEB_SEQ sequence does not exist');
	      ELSE
	        RAISE;
	      END IF;
	    END;
	    
	    DECLARE seqval NUMBER; 
	    BEGIN 
	      SELECT (NVL(MAX(G_DASHBOARD_CONFIG_WEB_PK),0) + 1) INTO seqval FROM G_DASHBOARD_CONFIG_WEB; 
	      execute immediate('CREATE SEQUENCE G_DASHBOARD_CONFIG_WEB_SEQ MINVALUE 0 START WITH '||seqval||' INCREMENT BY 1 CACHE 20'); 
	      dbms_output.put_line('Created G_DASHBOARD_CONFIG_WEB_SEQ sequence starting with ' || seqval);
	    END;
	  EXCEPTION WHEN OTHERS THEN 
	    RAISE;
	  END;
	  
	  -- Drop incorrectly placed triggers first for safety
	  -- G_DASHBOARD_CONFIG_WEB_TRG is currently on G_DASHBOARD_USER_WEB table (wrong!)
	  BEGIN
	    Execute Immediate 'DROP TRIGGER G_DASHBOARD_CONFIG_WEB_TRG';
	    dbms_output.put_line('Dropped incorrectly placed G_DASHBOARD_CONFIG_WEB_TRG trigger');
	  EXCEPTION WHEN OTHERS THEN 
	    IF SQLCODE = -4080 THEN
	      dbms_output.put_line('G_DASHBOARD_CONFIG_WEB_TRG trigger does not exist');
	    ELSE
	      RAISE;
	    END IF;
	  END;
	  
	  -- G_DASHBOARD_USER_WEB_TRG is currently on G_DASHBOARD_CONFIG_WEB table (wrong!)
	  BEGIN
	    Execute Immediate 'DROP TRIGGER G_DASHBOARD_USER_WEB_TRG';
	    dbms_output.put_line('Dropped incorrectly placed G_DASHBOARD_USER_WEB_TRG trigger');
	  EXCEPTION WHEN OTHERS THEN 
	    IF SQLCODE = -4080 THEN
	      dbms_output.put_line('G_DASHBOARD_USER_WEB_TRG trigger does not exist');
	    ELSE
	      RAISE;
	    END IF;
	  END;
	  
	  -- Now create triggers on correct tables with correct sequences
	  -- Fix G_DASHBOARD_USER_WEB trigger (create on correct table)
	  BEGIN
	    Execute Immediate
	    'CREATE TRIGGER G_DASHBOARD_USER_WEB_TRG BEFORE INSERT ON G_DASHBOARD_USER_WEB FOR EACH ROW  WHEN ((NEW.G_DASHBOARD_USER_WEB_PK IS NULL) OR (NEW.G_DASHBOARD_USER_WEB_PK = 0)) BEGIN :NEW.G_DASHBOARD_USER_WEB_PK := G_DASHBOARD_USER_WEB_SEQ.NEXTVAL; END;';
	    Execute Immediate
	    'ALTER TRIGGER G_DASHBOARD_USER_WEB_TRG ENABLE';
	    dbms_output.put_line('Created G_DASHBOARD_USER_WEB_TRG on correct table with correct sequence');
	  EXCEPTION WHEN OTHERS THEN 
	    dbms_output.put_line('Error creating G_DASHBOARD_USER_WEB_TRG: ' || SQLERRM);
	    RAISE;
	  END;
	  
	  -- Fix G_DASHBOARD_CONFIG_WEB trigger (create on correct table)  
	  BEGIN
	    Execute Immediate
	    'CREATE TRIGGER G_DASHBOARD_CONFIG_WEB_TRG BEFORE INSERT ON G_DASHBOARD_CONFIG_WEB FOR EACH ROW  WHEN ((NEW.G_DASHBOARD_CONFIG_WEB_PK IS NULL) OR (NEW.G_DASHBOARD_CONFIG_WEB_PK = 0)) BEGIN :NEW.G_DASHBOARD_CONFIG_WEB_PK := G_DASHBOARD_CONFIG_WEB_SEQ.NEXTVAL; END;';
	    Execute Immediate
	    'ALTER TRIGGER G_DASHBOARD_CONFIG_WEB_TRG ENABLE';
	    dbms_output.put_line('Created G_DASHBOARD_CONFIG_WEB_TRG on correct table with correct sequence');
	  EXCEPTION WHEN OTHERS THEN 
	    dbms_output.put_line('Error creating G_DASHBOARD_CONFIG_WEB_TRG: ' || SQLERRM);
	    RAISE;
	  END;
	  
	  dbms_output.put_line('Fixed sequences and trigger names for dashboard web tables');
	  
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