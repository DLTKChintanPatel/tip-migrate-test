/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 10/26/2022
   versions: 10.0.0.17
   issue: TWJ-8643
   desc:  Create new table G_AGENT_LOG
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o221026a';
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

	  BEGIN
       EXECUTE IMMEDIATE    
         'CREATE TABLE G_AGENT_LOG (
            LOG_ID NUMBER(10,0) NOT NULL,
            LOG_DATE DATE NOT NULL,
            LOG_LEVEL NUMBER(1) NOT NULL,
            LOG_TRACE VARCHAR2(255) NOT NULL,
            LOG_ID_FOR_EACH_RUN NUMBER(10,0) NOT NULL,
            SERVICE_TYPE VARCHAR2(20) NOT NULL,
            PROCESS_TYPE VARCHAR2(20) NOT NULL,
            AGENT_TYPE VARCHAR2(20) NOT NULL,
            BUSINESS_UNIT VARCHAR2(3) NOT NULL,
            CONSTRAINT G_AGENT_LOG_PK PRIMARY KEY (LOG_ID)
            )';
       EXCEPTION
         WHEN object_exists THEN
          NULL;
    END;

    BEGIN
       EXECUTE IMMEDIATE
          'CREATE  INDEX G_AGENT_LOG001 ON G_AGENT_LOG (SERVICE_TYPE, PROCESS_TYPE, AGENT_TYPE, BUSINESS_UNIT)';
           EXCEPTION
             WHEN object_exists THEN
              NULL;
    END;

    BEGIN
       EXECUTE IMMEDIATE
          'CREATE INDEX G_AGENT_LOG002 ON G_AGENT_LOG (LOG_ID_FOR_EACH_RUN, LOG_DATE)';
           EXCEPTION
              WHEN object_exists THEN
                NULL;
    END;

    BEGIN
       EXECUTE IMMEDIATE
           'CREATE SEQUENCE  G_AGENT_LOG_SEQ  MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
           EXCEPTION
             WHEN object_exists THEN
              NULL;
    END;

    BEGIN
       EXECUTE IMMEDIATE
          'CREATE OR REPLACE TRIGGER G_AGENT_LOG_TRG BEFORE INSERT ON G_AGENT_LOG FOR EACH ROW WHEN ((NEW.LOG_ID IS NULL) OR (NEW.LOG_ID < 1)) BEGIN :NEW.LOG_ID := G_AGENT_LOG_SEQ.NEXTVAL; END;';
    EXCEPTION
		WHEN editionable_error THEN NULL;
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