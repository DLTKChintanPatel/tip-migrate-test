/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 03/13/2025
   versions: 10.19
      issue: 2329277
       desc: Inserting a row with Q_VALUE='VD' in Q_CHOICE table for fmeStatus operation group.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select  @filename = 'm250313b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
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
	

	SELECT @ex = COUNT(1) FROM Q_CHOICE WHERE Q_VALUE = 'VD' AND OP_ID = 401;
    IF @ex < 1
    BEGIN
      INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
      VALUES(401, 6, 'VD', 'VD');
    End;
	 			

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go