set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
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
	  
	  Execute Immediate
	  'ALTER TABLE TCM_INVENTORY_REQUALIFICATION DROP COLUMN INVENTORY_ITEM_NUMBER';
	  
	  Execute Immediate
	  'ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD TCM_INVENTORY_PK NUMBER(10,0) NOT NULL';
	  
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