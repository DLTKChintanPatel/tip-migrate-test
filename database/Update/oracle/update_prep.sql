-- --------------------------------------------------------------------------
-- Create SQL_UPDATE table if needed.  
-- --------------------------------------------------------------------------
declare 
  v_sql LONG;
  already_exists exception;
  pragma exception_init(already_exists, -955);
begin
  v_sql := 'CREATE TABLE SQL_UPDATE
  ( UPDATE_FILENAME VARCHAR2(15 char),
	VERSION VARCHAR2(10 char),
	STARTED DATE,
	COMPLETED DATE)';
  execute immediate v_sql;
exception
  WHEN already_exists THEN
    NULL; -- suppresses ORA-00955 exception
end;
/
Commit;

declare 
  v_sql LONG;
  already_exists exception;
  pragma exception_init(already_exists, -955);
begin
  v_sql := 'CREATE UNIQUE INDEX SQL_UPDATE_PK ON SQL_UPDATE(UPDATE_FILENAME)';
  execute immediate v_sql;
exception
  WHEN already_exists THEN
    NULL; -- suppresses ORA-00955 exception
end;
/
Commit;

-- --------------------------------------------------------------------------
--
-- Function to return a value of 0 or 1, depending on whether an update module 
-- should fail or continue, respectively.  A status is determined to "fail" if 
-- it has already been completed, if the previous step has not completed or if 
-- a SQL error happens in this function.
--
-- --------------------------------------------------------------------------

DECLARE
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  EXECUTE IMMEDIATE
  'CREATE OR REPLACE function update_begin_step (p_update_filename IN VARCHAR2, p_version IN VARCHAR2)
  RETURN NUMBER
  AS
    v_version varchar2(10 char);
    v_completed DATE;
    v_result NUMBER;
    v_count NUMBER;
  BEGIN
    v_result := 1;
    select count(*) into v_count from sql_update WHERE update_filename = p_update_filename;
    if v_count > 0 Then
      BEGIN
        SELECT version into v_version
          FROM sql_update
          WHERE update_filename = p_update_filename;
        
        SELECT completed into v_completed
          FROM sql_update
          WHERE update_filename = p_update_filename;  
        
        IF v_completed IS NULL then
          v_result := 0;
        ELSE
          v_result := 1;
        end if;  
      END;
    ELSE
      BEGIN
        insert into SQL_UPDATE (UPDATE_FILENAME, VERSION, STARTED)
          VALUES (p_update_filename, p_version, sysdate );
        v_result := 0;
      END;
    end if; 
    RETURN v_result;
  END;';
  EXCEPTION 
    WHEN editionable_error THEN NULL;
END;
/
Commit;

-- --------------------------------------------------------------------------
--
-- Function to return a value of 0 or 1, depending on whether an update module 
-- should fail or continue, respectively.  A status is determined to "fail" if 
-- it has already been completed, if the previous step has not completed or if 
-- a SQL error happens in this function.
--
-- --------------------------------------------------------------------------
begin
   execute immediate 'drop function update_end_step';
exception when others then
   if sqlcode != -4043 then
      raise;
   end if;
end;
/
Commit;


DECLARE
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  EXECUTE IMMEDIATE
  'CREATE OR REPLACE procedure update_end_step (p_update_filename IN VARCHAR2)
  AS
    v_result NUMBER;
  BEGIN
    select count(*) into v_result from sql_update WHERE update_filename = p_update_filename;
    if v_result > 0 Then
      UPDATE sql_update
        SET completed = sysdate
        WHERE update_filename = p_update_filename;
    end if;    
  END;';
  EXCEPTION
    WHEN editionable_error THEN NULL;
END;
/
Commit;
Exit;