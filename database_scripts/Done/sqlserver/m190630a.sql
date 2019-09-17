/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/01/2019
   versions: WEB
      issue: 
       desc: Add additional options to Query Builder
 New Fields: 
*/


DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190630a'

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
	INSERT INTO Q_FIELD(ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(832, 'PLAN_NUMBER', 'SFE_WO_GROUP', 'number', 'G_WORK_ORDERS.PLAN_NUMBER');
	INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('SFE_WO', 832, 55, 'SFE_WO_GROUP', 'number', 'planNumberMRU', null);
	INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(833, 'PLAN_REVISION', 'SFE_WO_GROUP', 'number', 'G_WORK_ORDERS.PLAN_REVISION');
	INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('SFE_WO', 833, 56, 'SFE_WO_GROUP', 'number', 'planRevisionMRU', null);
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
	
