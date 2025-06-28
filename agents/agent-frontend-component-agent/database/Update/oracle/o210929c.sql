/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/29/2021
   versions: 10.0.0.16
      issue: TWJ-5996
       desc: Rename triggers to match name with corresponding HBM file
*/



DECLARE
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  trigger_count integer;
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o210929c';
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
	 
	  SELECT COUNT(*) INTO trigger_count  FROM ALL_TRIGGERS where TRIGGER_NAME = 'AC_ID_ASSOCIATION_SEQ_TR'
	  AND TABLE_NAME = 'AC_ID_ASSOCIATION'
	  AND OWNER = (SELECT SYS_CONTEXT( 'userenv', 'current_schema' ) FROM DUAL);
	  IF trigger_count > 0 THEN
	  	BEGIN
		  EXECUTE IMMEDIATE 'DROP TRIGGER AC_ID_ASSOCIATION_SEQ_TR';
		  BEGIN
			EXECUTE IMMEDIATE 'CREATE OR REPLACE TRIGGER AC_ID_ASSOCIATION_TRG BEFORE INSERT ON AC_ID_ASSOCIATION 
							 FOR EACH ROW WHEN ((NEW.AC_ID_ASSOCIATION_PK IS NULL) OR (NEW.AC_ID_ASSOCIATION_PK < 1)) 
							 BEGIN :NEW.AC_ID_ASSOCIATION_PK := AC_ID_ASSOCIATION_SEQ.NEXTVAL; END;';
           EXCEPTION
            WHEN editionable_error THEN NULL;
		  END;
	  	END;
	  END IF;
	 
	  SELECT COUNT(*) INTO trigger_count  FROM ALL_TRIGGERS where TRIGGER_NAME = 'AC_ID_ASSOCIATION_AUDIT_SEQ_TR'
	  AND TABLE_NAME = 'AC_ID_ASSOCIATION_AUDIT'
	  AND OWNER = (SELECT SYS_CONTEXT( 'userenv', 'current_schema' ) FROM DUAL);
	  IF trigger_count > 0 THEN
	  	BEGIN
		  EXECUTE IMMEDIATE 'DROP TRIGGER AC_ID_ASSOCIATION_AUDIT_SEQ_TR';
		  	 
		  BEGIN
		  EXECUTE IMMEDIATE 'CREATE OR REPLACE TRIGGER AC_ID_ASSOCIATION_AUDIT_TRG BEFORE INSERT ON AC_ID_ASSOCIATION_AUDIT
							 FOR EACH ROW WHEN ((NEW.AC_ID_ASSOCIATION_AUDIT_PK IS NULL) OR (NEW.AC_ID_ASSOCIATION_AUDIT_PK < 1))
							 BEGIN :NEW.AC_ID_ASSOCIATION_AUDIT_PK := AC_ID_ASSOCIATION_AUDIT_SEQ.NEXTVAL; END;';
           EXCEPTION
            WHEN editionable_error THEN NULL;
		  END;

	  	END;
	  END IF;
	 
	  SELECT COUNT(*) INTO trigger_count  FROM ALL_TRIGGERS where TRIGGER_NAME = 'Q_SAVED_QUERY_SEC_GRP_REL_TR'
	  AND TABLE_NAME = 'Q_SAVED_QUERY_SEC_GRP_REL'
	  AND OWNER = (SELECT SYS_CONTEXT( 'userenv', 'current_schema' ) FROM DUAL);
	  IF trigger_count > 0 THEN
	  	BEGIN
		  EXECUTE IMMEDIATE 'DROP TRIGGER Q_SAVED_QUERY_SEC_GRP_REL_TR';
		   BEGIN  	
			EXECUTE IMMEDIATE 'CREATE OR REPLACE TRIGGER Q_SAVED_QUERY_SEC_GRP_REL_TRG BEFORE INSERT ON Q_SAVED_QUERY_SEC_GRP_REL
							 FOR EACH ROW WHEN ((NEW.Q_SAVED_QUERY_SEC_GRP_REL_PK IS NULL) OR (NEW.Q_SAVED_QUERY_SEC_GRP_REL_PK < 1)) 
							 BEGIN :NEW.Q_SAVED_QUERY_SEC_GRP_REL_PK := Q_SAVED_QUERY_SEC_GRP_REL_SEQ.NEXTVAL; END;';
           EXCEPTION
            WHEN editionable_error THEN NULL;
		  END;
	  	END;
	   END IF;
	 
	 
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