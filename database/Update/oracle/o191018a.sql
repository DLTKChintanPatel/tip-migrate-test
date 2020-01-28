set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o191018a';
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
	  Execute Immediate
	  'DELETE FROM TCM_INVENTORY_REQUALIFICATION';
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'INVENTORY_ITEM_NUMBER'
		  and upper(table_name) = 'TCM_INVENTORY_REQUALIFICATION';
	  if (v_column_exists = 1) then
		  Execute Immediate 'ALTER TABLE TCM_INVENTORY_REQUALIFICATION DROP COLUMN INVENTORY_ITEM_NUMBER';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'TCM_INVENTORY_PK'
		  and upper(table_name) = 'TCM_INVENTORY_REQUALIFICATION';
	  if (v_column_exists = 0) then
		  Execute Immediate 'ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD TCM_INVENTORY_PK NUMBER(10,0) NOT NULL';
	  end if;
	  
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