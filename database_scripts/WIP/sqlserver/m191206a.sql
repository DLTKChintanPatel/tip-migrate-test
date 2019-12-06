/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Dhaivat
       date: 12/06/2019
   versions: 
      issue: 38844
       desc: UPDATE Z_NEXT_ID.NEXT_ID per SR_RECEIVER.SR_RECEIVER_ID


       
*/

--MSSQL

BEGIN

DECLARE bu_list CURSOR
    FOR select business_unit, MAX(SR_RECEIVER_ID) as SR_REC_ID
			from SR_RECEIVER
			group by BUSINESS_UNIT;
	
OPEN bu_list;

DECLARE @businessUnit NVARCHAR(3);
DECLARE @srRecId NUMERIC(10,0);

FETCH NEXT FROM bu_list INTO 
	@businessUnit,
	@srRecId;

WHILE @@FETCH_STATUS = 0  
BEGIN
	IF @businessUnit <> ''
	BEGIN
		UPDATE z_next_id SET next_id = @srRecId where z_next_id.table_name = 'SR_RECEIVER' and z_next_id.BUSINESS_UNIT = @businessUnit;
	END;
		
	FETCH NEXT FROM bu_list INTO 
	@businessUnit,
	@srRecId;
END;
	
CLOSE bu_list;

DEALLOCATE bu_list;

END;
  
