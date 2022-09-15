/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 09/15/2022
   versions: 10.0.0.17
      issue: TWJ-7872
       desc: Ability to query by Operator in SFE Shop Floor query builder
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @maxId int
select @filename = 'm220915zz'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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
	SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE GROUPING_KEY = 'SFE_WO_OP_GROUP' AND DISPLAY_KEY = 'OPERATOR';
	IF @cnt < 1
	  BEGIN
		  SELECT @maxId = MAX(ID) FROM Q_FIELD WHERE id < 100000;
		  INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
		  VALUES (@maxId + 1, 'OPERATOR', 'SFE_WO_OP_GROUP', 'text', 'G_WORK_ORDER_OPERATION_STEPS.OPERATOR', 'F');

		  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME )
		  VALUES ('SFE_WO', @maxId + 1, 337, 'SFE_WO_OP_GROUP', 'text', NULL, NULL);
	  END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
