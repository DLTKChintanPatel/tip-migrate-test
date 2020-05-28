/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/12/2019
   versions: WEB
      issue: 
       desc: Add new query builder entries in Q_TYPE_FIELDS.
 New Fields: 	
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190912a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.05';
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
	if Not exists (select * from Q_TYPE_FIELDS where Q_TYPE = 'MANUFAC_PLAN' AND Q_FIELD_ID = 822)
	 INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES('MANUFAC_PLAN', 822, 1, 'MANUFACTURING_PLAN_INFO_FIELDS');
	if Not exists (select * from Q_TYPE_FIELDS where Q_TYPE = 'MANUFAC_PLAN' AND Q_FIELD_ID = 823)
     INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES('MANUFAC_PLAN', 823, 2, 'MANUFACTURING_PLAN_INFO_FIELDS');
	if Not exists (select * from Q_TYPE_FIELDS where Q_TYPE = 'MANUFAC_PLAN' AND Q_FIELD_ID = 824)
     INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES('MANUFAC_PLAN', 824, 3, 'MANUFACTURING_PLAN_INFO_FIELDS');
	if Not exists (select * from Q_TYPE_FIELDS where Q_TYPE = 'MANUFAC_PLAN' AND Q_FIELD_ID = 825)
     INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES('MANUFAC_PLAN', 825, 4, 'MANUFACTURING_PLAN_INFO_FIELDS');
	if Not exists (select * from Q_TYPE_FIELDS where Q_TYPE = 'MANUFAC_PLAN' AND Q_FIELD_ID = 826)
     INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES('MANUFAC_PLAN', 826, 5, 'MANUFACTURING_PLAN_INFO_FIELDS');
	if Not exists (select * from Q_TYPE_FIELDS where Q_TYPE = 'MANUFAC_PLAN' AND Q_FIELD_ID = 827)
     INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES('MANUFAC_PLAN', 827, 6, 'MANUFACTURING_PLAN_INFO_FIELDS');

    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------	
	execute update_end_step @p_update_filename = @filename;	
	
end
go
