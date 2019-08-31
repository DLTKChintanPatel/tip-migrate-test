/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Niraj Patel
       date: 08/13/2019
   versions: 10.0.0-TIPWEB.05	
      issue: Unknown
       desc: Script to add CA Status field in CA query builder quick find
 New Fields: N/A
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190813a'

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
	insert into Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) values ('CA', 81, 2, null, null, null);

	UPDATE Q_TYPE_QUICKFIELD SET Q_ORDER = Q_ORDER + 1 where Q_TYPE = 'CA' and Q_FIELD_ID not in (53, 81);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go