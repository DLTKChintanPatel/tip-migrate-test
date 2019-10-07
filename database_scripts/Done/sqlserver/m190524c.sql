/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 05/24/2019
   versions: 7.10.9
      issue: 
       desc: Custom data fields joins to allow query against custom data
 New Fields: 	
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190524c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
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
	INSERT INTO Q_JOIN (JOIN_TABLE, Q_TYPE, JOIN_LEVEL, JOIN_TEXT) VALUES ('AM_CUSTOM_DATA', 'AM', 1, 'JOIN AM_CUSTOM_DATA %1% ON AM_RECORD.AMSN = %1%.AMSN AND AM_RECORD.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.SCREEN_NAME = ''%3%''');

	INSERT INTO Q_JOIN (JOIN_TABLE, Q_TYPE, JOIN_LEVEL, JOIN_TEXT) VALUES ('CA_CUSTOM_DATA', 'CA', 1, 'JOIN CA_CUSTOM_DATA %1% ON CORRECT.CASN = %1%.CASN AND CORRECT.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.SCREEN_NAME = ''%3%''');

	INSERT INTO Q_JOIN (JOIN_TABLE, Q_TYPE, JOIN_LEVEL, JOIN_TEXT) VALUES ('DM_CUSTOM_DATA', 'DM', 1, 'JOIN DM_CUSTOM_DATA %1% ON DM_DOCUMENT.DMSN = %1%.DMSN AND DM_DOCUMENT.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.SCREEN_NAME = ''%3%''');

	INSERT INTO Q_JOIN (JOIN_TABLE, Q_TYPE, JOIN_LEVEL, JOIN_TEXT) VALUES ('GT_CUSTOM_DATA', 'GT_MS', 1, 'JOIN GT_CUSTOM_DATA %1% ON GT_MASTER.TOOL_NUM = %1%.TOOL_NUM AND GT_MASTER.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.SCREEN_NAME = ''%3%''');

	INSERT INTO Q_JOIN (JOIN_TABLE, Q_TYPE, JOIN_LEVEL, JOIN_TEXT) VALUES ('IP_CUSTOM_DATA', 'IP', 1, 'JOIN IP_CUSTOM_DATA %1% ON IP_RECORD.IPSN = %1%.IPSN AND IP_IDENTIFICATION.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.SCREEN_NAME = ''%3%''');

	INSERT INTO Q_JOIN (JOIN_TABLE, Q_TYPE, JOIN_LEVEL, JOIN_TEXT) VALUES ('RI_CUSTOM_DATA', 'RI', 1, 'JOIN RI_CUSTOM_DATA %1% ON RI_RECORD.RISN = %1%.RISN AND RI_RECORD.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.SCREEN_NAME = ''%3%''');
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go 
