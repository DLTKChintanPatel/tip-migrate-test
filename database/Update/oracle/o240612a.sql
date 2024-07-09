/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 06/12/2024
   versions: 10.18.2
   issue: 2108536
   desc: Update Q_OP_GROUP table's data as per default script Q_OP_GROUP.sql.
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
	
BEGIN
	filename := 'o240612a';
	res := update_begin_step(filename, '10.18.2');
	
	IF res = 1 THEN
	BEGIN
		dbms_output.put_line(CONCAT('skipped ', filename));
		RETURN;
	END;
	
	ELSE
	BEGIN
		dbms_output.put_line(CONCAT('execute ', filename));
		-- ----------------------------------------------------------------------
		--			Put all SQL statements here
		-- ----------------------------------------------------------------------
	select count(1) into res from q_op_group where name = 'srcat' and query IS NULL;
	if res = 1 then	
		UPDATE Q_OP_GROUP  SET QUERY = 'select sr_category as "VAL" from sr_setup where business_unit in (:buList) and r_status = ''A''' WHERE NAME = 'srcat';
	end if;
	
	
	select count(1) into res from q_op_group where name = 'suptype' and query IS NULL;
	if res = 1 then	
		UPDATE Q_OP_GROUP  SET QUERY = 'select vendor_type as "VAL" from sr_vendor_type where business_unit in (:buList) and r_status = ''A''' WHERE NAME = 'suptype';
	end if;
	
	
	select count(1) into res from q_op_group where name = 'SFEwoType' and query IS NULL;
	if res = 1 then	
		UPDATE Q_OP_GROUP  SET QUERY = 'select work_order_type as "VAL" from g_work_order_type where business_unit in (:buList) and r_status = ''A''' WHERE NAME = 'SFEwoType';
	end if;
	
	
	select count(1) into res from q_op_group where name = 'fracasid' and query IS NULL;
	if res = 1 then	
		UPDATE Q_OP_GROUP  SET QUERY = 'select fracas_identifier as "VAL" from g_fracas_identifier where business_unit in (:buList) and r_status = ''A''' WHERE NAME = 'fracasid';
	end if;
	
	
	select count(1) into res from q_op_group where name = 'ncType' and query IS NULL;
	if res = 1 then	
		UPDATE Q_OP_GROUP  SET QUERY = 'select type_code as "VAL" from nc_type where business_unit in ( :buList ) order by type_order, type_code' WHERE NAME = 'ncType';
	end if;
	
	
	select count(1) into res from q_op_group where name = 'amType' and query IS NULL;
	if res = 1 then	
		UPDATE Q_OP_GROUP  SET QUERY = 'select audit_type_code as "VAL" from am_type where business_unit in ( :buList ) and r_status = ''A''' WHERE NAME = 'amType';
	end if;
	
	
	select count(1) into res from q_op_group where name = 'humanFactCat' and query IS NULL;
	if res = 1 then	
		UPDATE Q_OP_GROUP  SET QUERY = 'select human_factor_category as "VAL" from ca_human_factor_category where business_unit in ( :buList ) and r_status = ''A''' WHERE NAME = 'humanFactCat';
	end if;
	
	
	select count(1) into res from q_op_group where name = 'gtCat' and query IS NULL;
	if res = 1 then	
		UPDATE Q_OP_GROUP  SET QUERY = 'select category as "VAL" from gt_category where business_unit in ( :buList ) and r_status = ''A''' WHERE NAME = 'gtCat';
	end if;
	
	
	select count(1) into res from q_op_group where name = 'gtStatCode' and query IS NULL;
	if res = 1 then	
		UPDATE Q_OP_GROUP  SET QUERY = 'select gt_status_code as "VAL" from gt_status where business_unit in ( :buList ) and r_status = ''A''' WHERE NAME = 'gtStatCode';
	end if;
	
	
	select count(1) into res from q_op_group where name = 'gtToolCrit' and query IS NULL;
	if res = 1 then	
		UPDATE Q_OP_GROUP  SET QUERY = 'select tool_criticality_code as "VAL" from gt_tool_criticality where business_unit in ( :buList ) and r_status = ''A''' WHERE NAME = 'gtToolCrit';
	end if;
	
	
	select count(1) into res from q_op_group where name = 'gtToolClass' and query IS NULL;
	if res = 1 then	
		UPDATE Q_OP_GROUP  SET QUERY = 'select tool_class as "VAL" from gt_tool_class where business_unit in ( :buList ) and r_status = ''A''' WHERE NAME = 'gtToolClass';
	end if;
	
	
	select count(1) into res from q_op_group where name = 'gtToolFam' and query IS NULL;
	if res = 1 then	
		UPDATE Q_OP_GROUP  SET QUERY = 'select tool_family as "VAL" from gt_tool_family where business_unit in ( :buList ) and r_status = ''A''' WHERE NAME = 'gtToolFam';
	end if;
	
	
	select count(1) into res from q_op_group where name = 'trainMethod' and query IS NULL;
	if res = 1 then	
		UPDATE Q_OP_GROUP  SET QUERY = 'select training_method as "VAL" from tm_training_method where business_unit in ( :buList ) and r_status = ''A''' WHERE NAME = 'trainMethod';
	end if;
	
	
	select count(1) into res from q_op_group where name = 'roomSetup' and query IS NULL;
	if res = 1 then	
		UPDATE Q_OP_GROUP  SET QUERY = 'select room_setup as "VAL" from tm_room_setup where business_unit in ( :buList ) and r_status = ''A''' WHERE NAME = 'roomSetup';
	end if;
	
	
	select count(1) into res from q_op_group where name = 'surveyFreq' and query IS NULL;
	if res = 1 then	
		UPDATE Q_OP_GROUP  SET QUERY = 'select survey_freq as "VAL" from tm_survey_freq where business_unit in ( :buList ) and r_status = ''A''' WHERE NAME = 'surveyFreq';
	end if;
	
	
	select count(1) into res from q_op_group where name = 'tmPersonnelClass' and query IS NULL;
	if res = 1 then	
		UPDATE Q_OP_GROUP  SET QUERY = 'select personnel_class as "VAL" from tm_personnel_class where business_unit in ( :buList ) and r_status = ''A''' WHERE NAME = 'tmPersonnelClass';
	end if;
	
	
	select count(1) into res from q_op_group where name = 'tmPersonnelType' and query IS NULL;
	if res = 1 then	
		UPDATE Q_OP_GROUP  SET QUERY = 'select personnel_type as "VAL" from tm_personnel_type where business_unit in ( :buList ) and r_status = ''A''' WHERE NAME = 'tmPersonnelType';
	end if;
	
	
	select count(1) into res from q_op_group where name = 'tmWorkShift' and query IS NULL;
	if res = 1 then	
		UPDATE Q_OP_GROUP  SET QUERY = 'select work_shift as "VAL" from tm_work_shift where business_unit in ( :buList ) and r_status = ''A''' WHERE NAME = 'tmWorkShift';
	end if;
	
	
	select count(1) into res from q_op_group where name = 'dmType' and query IS NULL;
	if res = 1 then	
		UPDATE Q_OP_GROUP  SET QUERY = 'select dm_type_code as "VAL" from dm_type where business_unit in ( :buList ) order by dm_type_code' WHERE NAME = 'dmType';
	end if;
	
	
	select count(1) into res from q_op_group where name = 'caType' and query IS NULL;
	if res = 1 then	
		UPDATE Q_OP_GROUP  SET QUERY = 'select type as "VAL" from ca_type where business_unit in ( :buList ) order by type_order, type' WHERE NAME = 'caType';
	end if;
	
	
	select count(1) into res from q_op_group where name = 'SFEpriority' and query IS NULL;
	if res = 1 then	
		UPDATE Q_OP_GROUP  SET QUERY = 'SELECT PRIORITY as "VAL" FROM SFE_WORK_ORDER_PRIORITY where business_unit in (:buList) and r_status = ''A'' ORDER BY PRIORITY_SEQUENCE' WHERE NAME = 'SFEpriority';
	end if;
		
		
	
		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
		update_end_step(filename);
		COMMIT;
	END;
	
	END IF;
END;

/
EXIT;