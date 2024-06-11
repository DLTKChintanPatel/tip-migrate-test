/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 06/11/2024
   versions: 10.18.2
   issue: 2108536
   desc: Update Q_OP_GROUP table's data as per default script Q_OP_GROUP.sql. 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm240611a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18.1';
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

	SELECT @ex = COUNT(1) FROM q_op_group WHERE name = 'srcat' AND query IS NULL;
	IF @ex = 1 
	BEGIN
		UPDATE Q_OP_GROUP  SET QUERY = 'select sr_category as "VAL" from sr_setup where business_unit in (:buList) and r_status = ''A''' WHERE NAME = 'srcat';
	END;

	
	SELECT @ex = COUNT(1) FROM q_op_group WHERE name = 'suptype' AND query IS NULL;
	IF @ex = 1 
	BEGIN
		UPDATE Q_OP_GROUP  SET QUERY = 'select vendor_type as "VAL" from sr_vendor_type where business_unit in (:buList) and r_status = ''A''' WHERE NAME = 'suptype';
	END;

	
	SELECT @ex = COUNT(1) FROM q_op_group WHERE name = 'SFEwoType' AND query IS NULL;
	IF @ex = 1 
	BEGIN
		UPDATE Q_OP_GROUP  SET QUERY = 'select work_order_type as "VAL" from g_work_order_type where business_unit in (:buList) and r_status = ''A''' WHERE NAME = 'SFEwoType';
	END;

	
	SELECT @ex = COUNT(1) FROM q_op_group WHERE name = 'fracasid' AND query IS NULL;
	IF @ex = 1 
	BEGIN
		UPDATE Q_OP_GROUP  SET QUERY = 'select fracas_identifier as "VAL" from g_fracas_identifier where business_unit in (:buList) and r_status = ''A''' WHERE NAME = 'fracasid';
	END;

	
	SELECT @ex = COUNT(1) FROM q_op_group WHERE name = 'ncType' AND query IS NULL;
	IF @ex = 1 
	BEGIN
		UPDATE Q_OP_GROUP  SET QUERY = 'select type_code as "VAL" from nc_type where business_unit in ( :buList ) order by type_order, type_code' WHERE NAME = 'ncType';
	END;

	SELECT @ex = COUNT(1) FROM q_op_group WHERE name = 'amType' AND query IS NULL;
	IF @ex = 1 
	BEGIN
		UPDATE Q_OP_GROUP  SET QUERY = 'select audit_type_code as "VAL" from am_type where business_unit in ( :buList ) and r_status = ''A''' WHERE NAME = 'amType';
	END;

	
	SELECT @ex = COUNT(1) FROM q_op_group WHERE name = 'humanFactCat' AND query IS NULL;
	IF @ex = 1 
	BEGIN
		UPDATE Q_OP_GROUP  SET QUERY = 'select human_factor_category as "VAL" from ca_human_factor_category where business_unit in ( :buList ) and r_status = ''A''' WHERE NAME = 'humanFactCat';
	END;


	SELECT @ex = COUNT(1) FROM q_op_group WHERE name = 'gtCat' AND query IS NULL;
	IF @ex = 1 
	BEGIN
		UPDATE Q_OP_GROUP  SET QUERY = 'select category as "VAL" from gt_category where business_unit in ( :buList ) and r_status = ''A''' WHERE NAME = 'gtCat';
	END;

	
	SELECT @ex = COUNT(1) FROM q_op_group WHERE name = 'gtStatCode' AND query IS NULL;
	IF @ex = 1 
	BEGIN
		UPDATE Q_OP_GROUP  SET QUERY = 'select gt_status_code as "VAL" from gt_status where business_unit in ( :buList ) and r_status = ''A''' WHERE NAME = 'gtStatCode';
	END;

	
	SELECT @ex = COUNT(1) FROM q_op_group WHERE name = 'gtToolCrit' AND query IS NULL;
	IF @ex = 1 
	BEGIN
		UPDATE Q_OP_GROUP  SET QUERY = 'select tool_criticality_code as "VAL" from gt_tool_criticality where business_unit in ( :buList ) and r_status = ''A''' WHERE NAME = 'gtToolCrit';
	END;

	
	SELECT @ex = COUNT(1) FROM q_op_group WHERE name = 'gtToolClass' AND query IS NULL;
	IF @ex = 1 
	BEGIN
		UPDATE Q_OP_GROUP  SET QUERY = 'select tool_class as "VAL" from gt_tool_class where business_unit in ( :buList ) and r_status = ''A''' WHERE NAME = 'gtToolClass';
	END;

	
	SELECT @ex = COUNT(1) FROM q_op_group WHERE name = 'gtToolFam' AND query IS NULL;
	IF @ex = 1 
	BEGIN
		UPDATE Q_OP_GROUP  SET QUERY = 'select tool_family as "VAL" from gt_tool_family where business_unit in ( :buList ) and r_status = ''A''' WHERE NAME = 'gtToolFam';
	END;


	SELECT @ex = COUNT(1) FROM q_op_group WHERE name = 'trainMethod' AND query IS NULL;
	IF @ex = 1 
	BEGIN
		UPDATE Q_OP_GROUP  SET QUERY = 'select training_method as "VAL" from tm_training_method where business_unit in ( :buList ) and r_status = ''A''' WHERE NAME = 'trainMethod';
	END;


	SELECT @ex = COUNT(1) FROM q_op_group WHERE name = 'roomSetup' AND query IS NULL;
	IF @ex = 1 
	BEGIN
		UPDATE Q_OP_GROUP  SET QUERY = 'select room_setup as "VAL" from tm_room_setup where business_unit in ( :buList ) and r_status = ''A''' WHERE NAME = 'roomSetup';
	END;


	SELECT @ex = COUNT(1) FROM q_op_group WHERE name = 'surveyFreq' AND query IS NULL;
	IF @ex = 1 
	BEGIN
		UPDATE Q_OP_GROUP  SET QUERY = 'select survey_freq as "VAL" from tm_survey_freq where business_unit in ( :buList ) and r_status = ''A''' WHERE NAME = 'surveyFreq';
	END;


	SELECT @ex = COUNT(1) FROM q_op_group WHERE name = 'tmPersonnelClass' AND query IS NULL;
	IF @ex = 1 
	BEGIN
		UPDATE Q_OP_GROUP  SET QUERY = 'select personnel_class as "VAL" from tm_personnel_class where business_unit in ( :buList ) and r_status = ''A''' WHERE NAME = 'tmPersonnelClass';
	END;


	SELECT @ex = COUNT(1) FROM q_op_group WHERE name = 'tmPersonnelType' AND query IS NULL;
	IF @ex = 1 
	BEGIN
		UPDATE Q_OP_GROUP  SET QUERY = 'select personnel_type as "VAL" from tm_personnel_type where business_unit in ( :buList ) and r_status = ''A''' WHERE NAME = 'tmPersonnelType';
	END;


	SELECT @ex = COUNT(1) FROM q_op_group WHERE name = 'tmWorkShift' AND query IS NULL;
	IF @ex = 1 
	BEGIN
		UPDATE Q_OP_GROUP  SET QUERY = 'select work_shift as "VAL" from tm_work_shift where business_unit in ( :buList ) and r_status = ''A''' WHERE NAME = 'tmWorkShift';
	END;


	SELECT @ex = COUNT(1) FROM q_op_group WHERE name = 'dmType' AND query IS NULL;
	IF @ex = 1 
	BEGIN
		UPDATE Q_OP_GROUP  SET QUERY = 'select dm_type_code as "VAL" from dm_type where business_unit in ( :buList ) order by dm_type_code' WHERE NAME = 'dmType';
	END;


	SELECT @ex = COUNT(1) FROM q_op_group WHERE name = 'caType' AND query IS NULL;
	IF @ex = 1 
	BEGIN
		UPDATE Q_OP_GROUP  SET QUERY = 'select type as "VAL" from ca_type where business_unit in ( :buList ) order by type_order, type' WHERE NAME = 'caType';
	END;


	SELECT @ex = COUNT(1) FROM q_op_group WHERE name = 'SFEpriority' AND query IS NULL;
	IF @ex = 1 
	BEGIN
		UPDATE Q_OP_GROUP  SET QUERY = 'SELECT PRIORITY as "VAL" FROM SFE_WORK_ORDER_PRIORITY where business_unit in (:buList) and r_status = ''A'' ORDER BY PRIORITY_SEQUENCE' WHERE NAME = 'SFEpriority';
	END;



	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
