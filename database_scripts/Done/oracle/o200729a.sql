/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 07/29/2020
   versions: 10.0.0.14
      issue: TWJ-516
       desc: Added script to modify faulty join clause in Q_JOIN entity and remove duplicate data from Q_OPERATION entity
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200729a';
  res := update_begin_step(filename, '10.0.0.14');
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
	  	-- JOIN Clause Modification
		UPDATE Q_JOIN
		SET JOIN_TEXT = 'JOIN IP_CUSTOM_DATA %1% ON IP_RECORD.IPSN = %1%.IPSN AND IP_RECORD.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2%'
		WHERE JOIN_TABLE = 'IP_CUSTOM_DATA' AND Q_TYPE = 'IP' AND JOIN_TEXT = 'JOIN IP_CUSTOM_DATA %1% ON IP_RECORD.IPSN = %1%.IPSN AND IP_IDENTIFICATION.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.SCREEN_NAME = ''%3%''';
	
		UPDATE Q_JOIN
		SET JOIN_TEXT = 'JOIN RI_CUSTOM_DATA %1% ON RI_RECORD.RISN = %1%.RISN AND RI_RECORD.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2%'
		WHERE JOIN_TABLE = 'RI_CUSTOM_DATA' AND Q_TYPE = 'RI' AND JOIN_TEXT = 'JOIN RI_CUSTOM_DATA %1% ON RI_RECORD.RISN = %1%.RISN AND RI_RECORD.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.SCREEN_NAME = ''%3%''';
	
		-- Removing duplicate operations
		DELETE FROM Q_OPERATION A 
		WHERE A.DISPLAY_KEY='WHICH_IS_BLANK' AND A.Q_OP_GROUP_NAME='ipType'
	 	AND A.TEMPLATE='(col is null or col = '''')' AND A.VALUE_TYPE='text'AND A.VALUE_ALLOWED='F'
		AND ROWID > (SELECT MIN(ROWID) FROM Q_OPERATION B WHERE B.DISPLAY_KEY='WHICH_IS_BLANK' AND B.Q_OP_GROUP_NAME='ipType'
 			   	     AND B.TEMPLATE='(col is null or col = '''')' AND B.VALUE_TYPE='text'AND B.VALUE_ALLOWED='F');
	
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
	  commit;
	  
    end;
  End If;	 
END;
/
