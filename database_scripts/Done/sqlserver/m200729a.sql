/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 07/29/2020
   versions: 10.0.0.14
      issue: TWJ-516
       desc: Added script to modify faulty join clause in Q_JOIN entity and remove duplicate data from Q_OPERATION entity
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm200729a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.14';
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
	-- JOIN Clause Modification
	UPDATE Q_JOIN
	SET JOIN_TEXT = 'JOIN IP_CUSTOM_DATA %1% ON IP_RECORD.IPSN = %1%.IPSN AND IP_RECORD.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2%'
	WHERE JOIN_TABLE = 'IP_CUSTOM_DATA' AND Q_TYPE = 'IP' AND JOIN_TEXT = 'JOIN IP_CUSTOM_DATA %1% ON IP_RECORD.IPSN = %1%.IPSN AND IP_IDENTIFICATION.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.SCREEN_NAME = ''%3%''';

	UPDATE Q_JOIN
	SET JOIN_TEXT = 'JOIN RI_CUSTOM_DATA %1% ON RI_RECORD.RISN = %1%.RISN AND RI_RECORD.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2%'
	WHERE JOIN_TABLE = 'RI_CUSTOM_DATA' AND Q_TYPE = 'RI' AND JOIN_TEXT = 'JOIN RI_CUSTOM_DATA %1% ON RI_RECORD.RISN = %1%.RISN AND RI_RECORD.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.SCREEN_NAME = ''%3%''';

	-- Removing duplicate operations
	WITH cte AS (
		SELECT ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED
		, ROW_NUMBER() OVER (
				            PARTITION BY 
				                DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED
				            ORDER BY 
				                ID
				        ) row_num
	    FROM Q_OPERATION WHERE DISPLAY_KEY='WHICH_IS_BLANK' AND Q_OP_GROUP_NAME='ipType'
		AND TEMPLATE='(col is null or col = '''')' AND VALUE_TYPE='text'AND VALUE_ALLOWED='F'
	)
	DELETE FROM cte
	WHERE row_num > 1;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go