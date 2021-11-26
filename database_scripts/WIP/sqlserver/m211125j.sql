/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/25/2021
   versions: 10.0.0.16
      issue: TWJ-5940
      desc: Added Author to the quick find
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm211125j'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
if @res = 1
Begin
  PRINT 'skipped ' + @filename 
  RETURN
End
Else
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------a
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

    select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'NC' and Q_FIELD_ID = 131;

    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('NC', 131, 23, 'textfind', NULL, 'loginIdFindForm');
    END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go