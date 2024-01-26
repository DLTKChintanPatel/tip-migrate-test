/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Niraj Patel
       date: 03/02/2020
      issue: 39944
       desc: Added find form for Category Code and Keyword in DM query
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200302a';
  res := update_begin_step(filename, '10.0.0.11');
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

		execute immediate
		'UPDATE Q_TYPE_QUICKFIELD
		SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''dmCategoryFindForm''
		WHERE Q_FIELD_ID = 401';
		
		execute immediate
		'UPDATE Q_TYPE_FIELDS
		SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''dmCategoryFindForm''
		WHERE Q_FIELD_ID = 401';
		
		execute immediate
		'UPDATE Q_TYPE_QUICKFIELD
		SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''keywordFindForm''
		WHERE Q_FIELD_ID = 409';
		
		execute immediate
		'UPDATE Q_TYPE_FIELDS
		SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''keywordFindForm''
		WHERE Q_FIELD_ID = 409';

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