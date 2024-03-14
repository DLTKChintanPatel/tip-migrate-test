/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/02/2021
   versions: 10.0.0.16
      issue: TWJ-5941
       desc: Move First Name and Last Name down to the Login ID and Personnel ID
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm211102a'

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
    
    UPDATE Q_TYPE_QUICKFIELD SET Q_ORDER = Q_ORDER + 2 WHERE Q_TYPE = 'TM_PM' AND Q_FIELD_ID IN (655, 656);
    UPDATE Q_TYPE_QUICKFIELD SET Q_ORDER = Q_ORDER - 2 WHERE Q_TYPE = 'TM_PM' AND Q_FIELD_ID IN (653, 654);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go