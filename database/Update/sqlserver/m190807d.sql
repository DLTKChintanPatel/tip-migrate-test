/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/07/2019
   versions: WEB
      issue: TQ-167
       desc: INSERTED NEW ROW
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190807d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.10';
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
	if Not exists (select * from CONDITIONAL_FIELD where ID = 'timeLapseExpirationDate' AND MODULE_TYPE = 'SN')
	 INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES ('timeLapseExpirationDate', 'SN', 'TIME_LAPSE_EXPIRATION_DATE', 14, 'tcmDate');
	 
	if Not exists (select * from CONDITIONAL_FIELD where ID = 'timeLapseWarning' AND MODULE_TYPE = 'SN')
     INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES ('timeLapseWarning', 'SN', 'TIME_LAPSE_WARNING', 15, 'tcmDate');

    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------	
	execute update_end_step @p_update_filename = @filename;	
	
end
go
