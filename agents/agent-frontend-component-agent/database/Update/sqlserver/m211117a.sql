/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/17/2021
   versions: 10.0.0.16
      issue: TWJ-6014
       desc: Add Plan Number, Plan Revision and Priority query field for SFE query by TI and rename Plan to MFG plan in SFE query builder.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211117a'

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

    select @ex = count(1) from q_type_fields where q_type = 'SFE_TI' and q_field_id = 832;
    if @ex < 1
        BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE,Q_FIELD_ID,Q_ORDER,GROUPING_KEY,Q_OP_GROUP_NAME,MRU_NAME)
          VALUES ('SFE_TI',832,280,'SFE_WO_GROUP','number','planNumberMRU');
        END;
    
    select @ex = count(1) from q_type_fields where q_type = 'SFE_TI' and q_field_id = 833;
    if @ex < 1
        BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE,Q_FIELD_ID,Q_ORDER,GROUPING_KEY,Q_OP_GROUP_NAME,MRU_NAME)
			VALUES ('SFE_TI',833,290,'SFE_WO_GROUP','number','planRevisionMRU');
        END;
    
    select @ex = count(1) from q_type_fields where q_type = 'SFE_TI' and q_field_id = 872;
    if @ex < 1
        BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE,Q_FIELD_ID,Q_ORDER,GROUPING_KEY,Q_OP_GROUP_NAME)
			VALUES ('SFE_TI',872,300,'SFE_WO_GROUP','SFEpriority');
        END;

		UPDATE Q_FIELD SET DISPLAY_KEY='MFG_PLAN_NUMBER' WHERE ID=832;
		UPDATE Q_FIELD SET DISPLAY_KEY='MFG_PLAN_REVISION' WHERE ID=833;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
