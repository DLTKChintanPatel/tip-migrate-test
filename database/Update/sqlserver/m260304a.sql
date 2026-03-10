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

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm260304a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.20';
if @res = 1
Begin
  PRINT 'skipped ' + @filename
  RETURN
End
Else
Begin
  PRINT 'execute ' + @filename
  -- ----------------------------------------------------------------------
  --			Put all SQL statements here
  -- ----------------------------------------------------------------------

  -- Create SPRING_SESSION table if it does not already exist
  IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'SPRING_SESSION')
  BEGIN
    PRINT 'Creating SPRING_SESSION table';
    CREATE TABLE SPRING_SESSION (
      PRIMARY_ID            NVARCHAR(36)   NOT NULL,
      SESSION_ID            NVARCHAR(36)   NOT NULL,
      CREATION_TIME         NUMERIC(19,0)  NOT NULL,
      LAST_ACCESS_TIME      NUMERIC(19,0)  NOT NULL,
      MAX_INACTIVE_INTERVAL NUMERIC(10,0)  NOT NULL,
      EXPIRY_TIME           NUMERIC(19,0)  NOT NULL,
      PRINCIPAL_NAME        NVARCHAR(100),
      CONSTRAINT SPRING_SESSION_PK PRIMARY KEY (PRIMARY_ID)
    );
    CREATE UNIQUE INDEX SPRING_SESSION_IX1 ON SPRING_SESSION (SESSION_ID);
    CREATE INDEX        SPRING_SESSION_IX2 ON SPRING_SESSION (EXPIRY_TIME);
    CREATE INDEX        SPRING_SESSION_IX3 ON SPRING_SESSION (PRINCIPAL_NAME);
    PRINT 'SPRING_SESSION table created successfully';
  END
  ELSE
  BEGIN
    PRINT 'SPRING_SESSION table already exists - skipping';
  END

  -- Create SPRING_SESSION_ATTRIBUTES table if it does not already exist
  IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'SPRING_SESSION_ATTRIBUTES')
  BEGIN
    PRINT 'Creating SPRING_SESSION_ATTRIBUTES table';
    CREATE TABLE SPRING_SESSION_ATTRIBUTES (
      SESSION_PRIMARY_ID NVARCHAR(36)    NOT NULL,
      ATTRIBUTE_NAME     NVARCHAR(200)   NOT NULL,
      ATTRIBUTE_BYTES    VARBINARY(MAX)  NOT NULL,
      CONSTRAINT SPRING_SESSION_ATTRIBUTES_PK PRIMARY KEY (SESSION_PRIMARY_ID, ATTRIBUTE_NAME),
      CONSTRAINT SPRING_SESSION_ATTRIBUTES_FK FOREIGN KEY (SESSION_PRIMARY_ID)
        REFERENCES SPRING_SESSION(PRIMARY_ID) ON DELETE CASCADE
    );
    PRINT 'SPRING_SESSION_ATTRIBUTES table created successfully';
  END
  ELSE
  BEGIN
    PRINT 'SPRING_SESSION_ATTRIBUTES table already exists - skipping';
  END

  -- ----------------------------------------------------------------------
  -- This EXECUTE MUST be here to prevent this batch from running again
  -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
