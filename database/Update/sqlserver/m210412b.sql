/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 04/12/2021
   versions: 10.0.0.16
      issue: TWJ-4577
       desc: Add APQ Task Schedule Status in APQ Find Query
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm210412b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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


    -- Delete SQL only for MSSQL script, since it was mistakenly added only in MSSQL database but not in Oracle --

	select @cnt = count(1) from Q_FIELD where ID = 1041;
    if @cnt > 0
    BEGIN
		DELETE FROM Q_FIELD WHERE ID = 1041;
	END;
	
	select @cnt = count(1) from Q_TYPE_FIELDS where ID = 1041;
    if @cnt > 0
    BEGIN
		DELETE FROM Q_TYPE_FIELDS WHERE ID = 1041;
	END;

    select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'APQ' and Q_FIELD_ID = 1043;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME) VALUES('APQ', 1043, 14, 'apqTskScheduleStatus');
    END;
    

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go