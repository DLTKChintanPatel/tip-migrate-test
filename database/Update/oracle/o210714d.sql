/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: tab
   date: 07/14/2021
   versions: 10.0.0.16
   issue: TWJ-5580
   desc: Setting PURCHASE_TYPE in STG_PO_LINE_ITEM to NOT NULL and default 'O'.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  is_nullable user_tab_columns.nullable%type;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o210714d';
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

	  BEGIN
          SELECT nullable INTO is_nullable FROM user_tab_columns WHERE table_name = 'STG_PO_LINE_ITEM' and column_name = 'PURCHASE_TYPE';
          if is_nullable = 'Y' then
            begin
    		  Execute Immediate 'ALTER TABLE STG_PO_LINE_ITEM MODIFY PURCHASE_TYPE VARCHAR2(1 CHAR) DEFAULT ''O'' NOT NULL';
            end;
          else
            select count(*) into res from user_tab_columns where table_name = 'STG_PO_LINE_ITEM' and column_name = 'PURCHASE_TYPE' and DATA_DEFAULT IS NOT NULL;
            if res = 0 then
              begin
                Execute Immediate 'ALTER TABLE STG_PO_LINE_ITEM MODIFY PURCHASE_TYPE VARCHAR2(1 CHAR) DEFAULT ''O''';
              end;
            end if;
          end if;
      EXCEPTION
          WHEN column_not_exists THEN
            NULL;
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
