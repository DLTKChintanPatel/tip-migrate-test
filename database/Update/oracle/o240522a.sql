/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Nikita Patel
       date: 05/22/2024
   versions: 10.18.1
      issue: 2144823
       desc: Populate default query for 'dmType' in Q_OP_GROUP table
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o240522a';
  res := update_begin_step(filename, '10.18.1');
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
		Execute Immediate 'UPDATE Q_OP_GROUP SET QUERY = ''select dm_type_code as "VAL" from dm_type where business_unit in ( :buList ) order by dm_type_code'' WHERE NAME = ''dmType''';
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
