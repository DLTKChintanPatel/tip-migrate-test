/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Database Schema Lock Enhancement Agent
       date: 07/30/2025
   versions: Next Release
      issue: Record Locking Enhancement - Ticket 2224393
       desc: Create indexes for NC_LOCKS table for optimal query performance
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN

  filename := 'o250730b';
  res := update_begin_step(filename, 'Next Release');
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

    -- Index for fast lookup by NC_ID (most common query pattern)
    BEGIN
        EXECUTE IMMEDIATE 'CREATE INDEX IDX_NC_LOCKS_NC_ID ON NC_LOCKS (NC_ID)';
        dbms_output.put_line('Created IDX_NC_LOCKS_NC_ID index');
    EXCEPTION
        WHEN OTHERS THEN
            IF SQLCODE = -955 THEN -- Index already exists
                dbms_output.put_line('IDX_NC_LOCKS_NC_ID index already exists');
            ELSE
                RAISE;
            END IF;
    END;

    -- Index for fast lookup by USER_ID
    BEGIN
        EXECUTE IMMEDIATE 'CREATE INDEX IDX_NC_LOCKS_USER_ID ON NC_LOCKS (USER_ID)';
        dbms_output.put_line('Created IDX_NC_LOCKS_USER_ID index');
    EXCEPTION
        WHEN OTHERS THEN
            IF SQLCODE = -955 THEN -- Index already exists
                dbms_output.put_line('IDX_NC_LOCKS_USER_ID index already exists');
            ELSE
                RAISE;
            END IF;
    END;

    -- Index for fast lookup by SESSION_ID
    BEGIN
        EXECUTE IMMEDIATE 'CREATE INDEX IDX_NC_LOCKS_SESSION_ID ON NC_LOCKS (SESSION_ID)';
        dbms_output.put_line('Created IDX_NC_LOCKS_SESSION_ID index');
    EXCEPTION
        WHEN OTHERS THEN
            IF SQLCODE = -955 THEN -- Index already exists
                dbms_output.put_line('IDX_NC_LOCKS_SESSION_ID index already exists');
            ELSE
                RAISE;
            END IF;
    END;

    -- Composite index for timeout cleanup queries
    BEGIN
        EXECUTE IMMEDIATE 'CREATE INDEX IDX_NC_LOCKS_TIMEOUT ON NC_LOCKS (LAST_ACTIVITY, LOCK_TYPE)';
        dbms_output.put_line('Created IDX_NC_LOCKS_TIMEOUT index');
    EXCEPTION
        WHEN OTHERS THEN
            IF SQLCODE = -955 THEN -- Index already exists
                dbms_output.put_line('IDX_NC_LOCKS_TIMEOUT index already exists');
            ELSE
                RAISE;
            END IF;
    END;

    -- Composite index for user session queries
    BEGIN
        EXECUTE IMMEDIATE 'CREATE INDEX IDX_NC_LOCKS_USER_SESSION ON NC_LOCKS (USER_ID, SESSION_ID)';
        dbms_output.put_line('Created IDX_NC_LOCKS_USER_SESSION index');
    EXCEPTION
        WHEN OTHERS THEN
            IF SQLCODE = -955 THEN -- Index already exists
                dbms_output.put_line('IDX_NC_LOCKS_USER_SESSION index already exists');
            ELSE
                RAISE;
            END IF;
    END;

    -- Index for lock type queries
    BEGIN
        EXECUTE IMMEDIATE 'CREATE INDEX IDX_NC_LOCKS_TYPE ON NC_LOCKS (LOCK_TYPE, LOCK_TIMESTAMP)';
        dbms_output.put_line('Created IDX_NC_LOCKS_TYPE index');
    EXCEPTION
        WHEN OTHERS THEN
            IF SQLCODE = -955 THEN -- Index already exists
                dbms_output.put_line('IDX_NC_LOCKS_TYPE index already exists');
            ELSE
                RAISE;
            END IF;
    END;

    -- Composite index for comprehensive lock queries
    BEGIN
        EXECUTE IMMEDIATE 'CREATE INDEX IDX_NC_LOCKS_COMPREHENSIVE ON NC_LOCKS (NC_ID, USER_ID, LOCK_TYPE, LAST_ACTIVITY)';
        dbms_output.put_line('Created IDX_NC_LOCKS_COMPREHENSIVE index');
    EXCEPTION
        WHEN OTHERS THEN
            IF SQLCODE = -955 THEN -- Index already exists
                dbms_output.put_line('IDX_NC_LOCKS_COMPREHENSIVE index already exists');
            ELSE
                RAISE;
            END IF;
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