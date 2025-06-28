/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 08/28/2020
   versions: 10.0.0.14
   issue: TWJ-233
   desc: UPDATE JOIN_TEXT FOR SFE_WORK_ORDER_GROUPS IN Q_JOIN
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm200828a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.14';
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
		
		select @cnt = count(1) from q_join where join_table = 'SFE_WORK_ORDER_GROUPS' and q_type = 'SFE_WO' and join_level = 2;
		if @cnt < 1
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('SFE_WORK_ORDER_GROUPS', 'SFE_WO', 'JOIN SFE_WORK_ORDER_GROUPS ON SFE_WORK_ORDER_GROUPS.SNSN=(SELECT MIN(STEP_SN) FROM G_WORK_ORDER_OPERATION_STEPS Z WHERE Z.OPERATION_CODE=WOS.OPERATION_CODE AND Z.STEP_ORDER=WOS.STEP_ORDER AND Z.STEP_ORDER_SUB=WOS.STEP_ORDER_SUB AND Z.BUSINESS_UNIT=WOS.BUSINESS_UNIT AND Z.WORK_ORDER=WOS.WORK_ORDER)', 2);
		End;
		else
		BEGIN
			UPDATE q_join SET join_text = 'JOIN SFE_WORK_ORDER_GROUPS ON SFE_WORK_ORDER_GROUPS.SNSN=(SELECT MIN(STEP_SN) FROM G_WORK_ORDER_OPERATION_STEPS Z WHERE Z.OPERATION_CODE=WOS.OPERATION_CODE AND Z.STEP_ORDER=WOS.STEP_ORDER AND Z.STEP_ORDER_SUB=WOS.STEP_ORDER_SUB AND Z.BUSINESS_UNIT=WOS.BUSINESS_UNIT AND Z.WORK_ORDER=WOS.WORK_ORDER)' 
			WHERE join_table = 'SFE_WORK_ORDER_GROUPS' and q_type = 'SFE_WO' and join_level = 2;
		END;	
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go