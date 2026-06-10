/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
   mods by: TIP Development Team
   date: 03/04/2026
   versions: 10.20
   issue: PBI 2407204 - Multi-User Concurrent Editing Fix (Spring Session JDBC)
   desc: Create SPRING_SESSION and SPRING_SESSION_ATTRIBUTES tables required for
         Spring Session JDBC. These tables store HTTP sessions in the shared database
         so all Tomcat nodes share session state, enabling correct record locking
         behaviour across load-balanced servers.
*/

set serveroutput on;

DECLARE
  filename varchar(10);
  res NUMBER;
  v_table_exists NUMBER;
BEGIN
  filename := 'o260304a';
  res := update_begin_step(filename, '10.20');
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

      -- Create SPRING_SESSION table if it does not already exist
      SELECT COUNT(*) INTO v_table_exists
      FROM user_tables
      WHERE table_name = 'SPRING_SESSION';

      IF v_table_exists = 0 THEN
        dbms_output.put_line('Creating SPRING_SESSION table');
        Execute Immediate '
          CREATE TABLE SPRING_SESSION (
            PRIMARY_ID            VARCHAR2(36 CHAR)  NOT NULL,
            SESSION_ID            VARCHAR2(36 CHAR)  NOT NULL,
            CREATION_TIME         NUMBER(19,0)       NOT NULL,
            LAST_ACCESS_TIME      NUMBER(19,0)       NOT NULL,
            MAX_INACTIVE_INTERVAL NUMBER(10,0)       NOT NULL,
            EXPIRY_TIME           NUMBER(19,0)       NOT NULL,
            PRINCIPAL_NAME        VARCHAR2(100 CHAR),
            CONSTRAINT SPRING_SESSION_PK PRIMARY KEY (PRIMARY_ID)
          )';
        Execute Immediate 'CREATE UNIQUE INDEX SPRING_SESSION_IX1 ON SPRING_SESSION (SESSION_ID)';
        Execute Immediate 'CREATE INDEX SPRING_SESSION_IX2 ON SPRING_SESSION (EXPIRY_TIME)';
        Execute Immediate 'CREATE INDEX SPRING_SESSION_IX3 ON SPRING_SESSION (PRINCIPAL_NAME)';
        dbms_output.put_line('SPRING_SESSION table created successfully');
      ELSE
        dbms_output.put_line('SPRING_SESSION table already exists - skipping');
      END IF;

      -- Create SPRING_SESSION_ATTRIBUTES table if it does not already exist
      SELECT COUNT(*) INTO v_table_exists
      FROM user_tables
      WHERE table_name = 'SPRING_SESSION_ATTRIBUTES';

      IF v_table_exists = 0 THEN
        dbms_output.put_line('Creating SPRING_SESSION_ATTRIBUTES table');
        Execute Immediate '
          CREATE TABLE SPRING_SESSION_ATTRIBUTES (
            SESSION_PRIMARY_ID VARCHAR2(36 CHAR)   NOT NULL,
            ATTRIBUTE_NAME     VARCHAR2(200 CHAR)  NOT NULL,
            ATTRIBUTE_BYTES    BLOB                NOT NULL,
            CONSTRAINT SPRING_SESSION_ATTRIBUTES_PK PRIMARY KEY (SESSION_PRIMARY_ID, ATTRIBUTE_NAME),
            CONSTRAINT SPRING_SESSION_ATTRIBUTES_FK FOREIGN KEY (SESSION_PRIMARY_ID)
              REFERENCES SPRING_SESSION(PRIMARY_ID) ON DELETE CASCADE
          )';
        dbms_output.put_line('SPRING_SESSION_ATTRIBUTES table created successfully');
      ELSE
        dbms_output.put_line('SPRING_SESSION_ATTRIBUTES table already exists - skipping');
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
