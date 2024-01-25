/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 10/22/2021
   versions: 10.0.0.16
      issue: TWJ-5941
       desc: Add First Name and Last in Personnel Master Quick Find
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm211022a'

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
    
    UPDATE Q_TYPE_QUICKFIELD SET Q_ORDER = Q_ORDER + 2 WHERE Q_TYPE = 'TM_PM';

    select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'TM_PM' and q_field_id = 655;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('TM_PM', 655, 1, 'text', NULL, NULL);
    END;

    select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_type = 'TM_PM' and q_field_id = 656;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('TM_PM', 656, 2, 'text', NULL, NULL);
    END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go