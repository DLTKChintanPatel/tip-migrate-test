/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/09/2019
   versions: WEB
      issue: 
       desc: Add new query builder entries. 
 New Fields: 	
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190509l'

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
	INSERT INTO Q_FIELD VALUES(805, 'PART_NUMBER', 'MANUFAC_PLAN_INFO_GROUP', 'text', 'G_MANUFACTURING_PLAN.PART_NUMBER');
	INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('MANUFAC_PLAN', 805, 1);

	INSERT INTO Q_FIELD VALUES(806, 'PLAN_NUMBER', 'MANUFAC_PLAN_INFO_GROUP', 'number', 'G_MANUFACTURING_PLAN.PLAN_NUMBER');
	INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('MANUFAC_PLAN', 806, 2);

	INSERT INTO Q_FIELD VALUES(807, 'PLANNING_APPROVAL_TYPE', 'MANUFAC_PLAN_INFO_GROUP', 'text', 'G_MANUFACTURING_PLAN.PLANNING_APPROVAL_TYPE');
	INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('MANUFAC_PLAN', 807, 3);

	INSERT INTO Q_FIELD VALUES(808, 'PART_REVISION', 'MANUFAC_PLAN_INFO_GROUP', 'text', 'G_MANUFACTURING_PLAN.PART_REVISION');
	INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('MANUFAC_PLAN', 808, 4);

	INSERT INTO Q_FIELD VALUES(809, 'PLAN_APPROVAL_STATUS', 'MANUFAC_PLAN_INFO_GROUP', 'text', 'G_MANUFACTURING_PLAN.PLAN_APPROVAL_STATUS');
	INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('MANUFAC_PLAN', 809, 5);

	INSERT INTO Q_FIELD VALUES(810, 'PLANNING_TYPE', 'MANUFAC_PLAN_INFO_GROUP', 'text', 'G_MANUFACTURING_PLAN.PLANNING_TYPE');
	INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('MANUFAC_PLAN', 810, 6);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
