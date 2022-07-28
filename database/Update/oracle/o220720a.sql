/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Riley
       date: 07/20/2022
   versions: 10.0.0.17
      issue: TWJ-8006
       desc: Adding Business Unit to CA_ASSOCIATED_PARTS Join
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
	column_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o220720a';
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
		Execute Immediate
		'UPDATE Q_JOIN SET JOIN_TEXT = ''LEFT JOIN CA_ASSOCIATED_PARTS ON (CORRECT.CASN = CA_ASSOCIATED_PARTS.CASN AND CORRECT.BUSINESS_UNIT = CA_ASSOCIATED_PARTS.BUSINESS_UNIT)'' WHERE JOIN_TABLE = ''CORRECT'' AND Q_TYPE = ''CA'' AND JOIN_TEXT = ''LEFT JOIN CA_ASSOCIATED_PARTS ON (CORRECT.CASN = CA_ASSOCIATED_PARTS.CASN)'' ';
		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
	  update_end_step(filename);
      COMMIT;
	  
    END;
  End If;	 
END;
/
Exit;