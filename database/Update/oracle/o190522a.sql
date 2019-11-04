/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 05/22/2019
   versions: 7.10.9
      issue: 
       desc: Update Query Builder values
 New Fields: 	
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o190522a';
  res := update_begin_step(filename, '7.10.9');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------
		Execute Immediate
		'delete from q_op_group where q_op_group.name not in (select distinct q_op_group_name from q_operation where id >= 100000)';

		Execute Immediate
		'insert into q_op_group (name) values (''text'')';

		Execute Immediate
		'insert into q_op_group (name) values (''number'')';

		Execute Immediate
		'insert into q_op_group (name) values (''date'')';

		Execute Immediate
		'insert into q_op_group (name) values (''textmru'')';

		Execute Immediate
		'insert into q_op_group (name) values (''textfind'')';

		Execute Immediate
		'insert into q_op_group (name) values (''textfindmru'')';

		Execute Immediate
		'insert into q_op_group (name) values (''mrp'')';

		Execute Immediate
		'insert into q_op_group (name) values (''CAstatus'')';

		Execute Immediate
		'insert into q_op_group (name) values (''NCstatus'')';

		Execute Immediate
		'insert into q_op_group (name) values (''SFEwoStatus'')';

		Execute Immediate
		'insert into q_op_group (name) values (''SFEroutingType'')';

		Execute Immediate
		'insert into q_op_group (name) values (''trueFalse'')';

		Execute Immediate
		'insert into q_op_group (name) values (''tfOnly'')';

		Execute Immediate
		'insert into q_op_group (name) values (''checkedStatus'')';

		Execute Immediate
		'insert into q_op_group (name) values (''typeSrClass'')';

		Execute Immediate
		'insert into q_op_group (name) values (''trueOnly'')';

		Execute Immediate
		'insert into q_op_group (name) values (''auditStatus'')';

		Execute Immediate
		'insert into q_op_group (name) values (''passFailNa'')';

		Execute Immediate
		'insert into q_op_group (name) values (''caTypeClass'')';

		Execute Immediate
		'insert into q_op_group (name) values (''subTierType'')';

		Execute Immediate
		'insert into q_op_group (name) values (''inspPriority'')';

		Execute Immediate
		'insert into q_op_group (name) values (''inspType'')';

		Execute Immediate
		'insert into q_op_group (name) values (''itemType'')';

		Execute Immediate
		'insert into q_op_group (name) values (''critType'')';

		Execute Immediate
		'insert into q_op_group (name) values (''docApprStat'')';

		Execute Immediate
		'insert into q_op_group (name) values (''dmStatus'')';

		Execute Immediate
		'insert into q_op_group (name) values (''chIdent'')';

		Execute Immediate
		'insert into q_op_group (name) values (''chStatus'')';

		Execute Immediate
		'insert into q_op_group (name) values (''ipType'')';

		Execute Immediate
		'insert into q_op_group (name) values (''pfPassFail'')';

		Execute Immediate
		'insert into q_op_group (name) values (''durationType'')';

		Execute Immediate
		'insert into q_op_group (name) values (''includeTrans'')';

		Execute Immediate
		'insert into q_op_group (name) values (''inOut'')';

		Execute Immediate
		'insert into q_op_group (name) values (''tmInstType'')';

		Execute Immediate
		'insert into q_op_group (name) values (''skillModule'')';

		Execute Immediate
		'insert into q_op_group (name) values (''activeInactive'')';

		Execute Immediate
		'insert into q_op_group (name, query) values ( ''srcat'', ''select sr_category as "VAL" from sr_setup where business_unit in (:buList) and r_status = ''''A'''''')';

		Execute Immediate
		'insert into q_op_group (name, query) values ( ''suptype'', ''select vendor_type as "VAL" from sr_vendor_type where business_unit in (:buList) and r_status = ''''A'''''')';

		Execute Immediate
		'insert into q_op_group (name, query) values ( ''SFEwoType'', ''select work_order_type as "VAL" from g_work_order_type where business_unit in (:buList) and r_status = ''''A'''''')';

		Execute Immediate
		'insert into q_op_group (name, query) values ( ''fracasid'', ''select fracas_identifier as "VAL" from g_fracas_identifier where business_unit in (:buList) and r_status = ''''A'''''')';

		Execute Immediate
		'insert into q_op_group (name, query) values ( ''ncType'', ''select type_code as "VAL" from nc_type where business_unit in ( :buList ) order by type_order, type_code'')';

		Execute Immediate
		'insert into q_op_group (name, query) values ( ''amType'', ''select audit_type_code as "VAL" from am_type where business_unit in ( :buList ) and r_status = ''''A'''''')';

		Execute Immediate
		'insert into q_op_group (name, query) values ( ''humanFactCat'', ''select human_factor_category as "VAL" from ca_human_factor_category where business_unit in ( :buList ) and r_status = ''''A'''''')';

		Execute Immediate
		'insert into q_op_group (name, query) values ( ''gtCat'', ''select category as "VAL" from gt_category where business_unit in ( :buList ) and r_status = ''''A'''''')';

		Execute Immediate
		'insert into q_op_group (name, query) values ( ''gtStatCode'', ''select gt_status_code as "VAL" from gt_status where business_unit in ( :buList ) and r_status = ''''A'''''')';

		Execute Immediate
		'insert into q_op_group (name, query) values ( ''gtToolCrit'', ''select tool_criticality_code as "VAL" from gt_tool_criticality where business_unit in ( :buList ) and r_status = ''''A'''''')';

		Execute Immediate
		'insert into q_op_group (name, query) values ( ''gtToolClass'', ''select tool_class as "VAL" from gt_tool_class where business_unit in ( :buList ) and r_status = ''''A'''''')';

		Execute Immediate
		'insert into q_op_group (name, query) values ( ''gtToolFam'', ''select tool_family as "VAL" from gt_tool_family where business_unit in ( :buList ) and r_status = ''''A'''''')';

		Execute Immediate
		'insert into q_op_group (name, query) values ( ''trainMethod'', ''select training_method as "VAL" from tm_training_method where business_unit in ( :buList ) and r_status = ''''A'''''')';

		Execute Immediate
		'insert into q_op_group (name, query) values ( ''roomSetup'', ''select room_setup as "VAL" from tm_room_setup where business_unit in ( :buList ) and r_status = ''''A'''''')';

		Execute Immediate
		'insert into q_op_group (name, query) values ( ''surveyFreq'', ''select survey_freq as "VAL" from tm_survey_freq where business_unit in ( :buList ) and r_status = ''''A'''''')';

		Execute Immediate
		'insert into q_op_group (name, query) values ( ''tmPersonnelClass'', ''select personnel_class as "VAL" from tm_personnel_class where business_unit in ( :buList ) and r_status = ''''A'''''')';

		Execute Immediate
		'insert into q_op_group (name, query) values ( ''tmPersonnelType'', ''select personnel_type as "VAL" from tm_personnel_type where business_unit in ( :buList ) and r_status = ''''A'''''')';

		Execute Immediate
		'insert into q_op_group (name, query) values ( ''tmWorkShift'', ''select work_shift as "VAL" from tm_work_shift where business_unit in ( :buList ) and r_status = ''''A'''''')';

		Execute Immediate
		'insert into q_op_group (name, query) values ( ''dmType'', ''select dm_type_code as "VAL" from dm_type where business_unit in ( :buList ) order by dm_type_code'')';

		Execute Immediate
		'delete from q_operation where id < 100000';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''1'', ''EQUALS'', ''text'', ''col = ''''snip'''''', ''text'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''2'', ''TEXT_WHICH_STARTS_WITH'', ''text'', ''col like ''''snip%'''''', ''text'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''3'', ''TEXT_WHICH_CONTAINS'', ''text'', ''col like ''''%snip%'''''', ''text'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''4'', ''TEXT_ENDS_WITH'', ''text'', ''col like ''''%snip'''''', ''text'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''5'', ''WHICH_IS_BLANK'', ''text'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''6'', ''WHICH_IS_NOT_BLANK'', ''text'', ''(col is not null or col != '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''7'', ''TEXT_NOT_STARTS_WITH'', ''text'', ''col not like ''''snip%'''''', ''text'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''8'', ''TEXT_NOT_CONTAIN'', ''text'', ''col not like ''''%snip%'''''', ''text'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''9'', ''TEXT_NOT_ENDS_WITH'', ''text'', ''col not like ''''%snip'''''', ''text'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''10'', ''TEXT_CONTAINED_IN_LIST'', ''text'', ''col in (snip)'', ''listtext'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''20'', ''NOT_EQUALS'', ''hidden'', ''col <> ''''snip'''''', ''text'', ''T'')';
		  
		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''21'', ''EQUALS'', ''textmru'', ''col = ''''snip'''''', ''textmru'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''22'', ''TEXT_WHICH_STARTS_WITH'', ''textmru'', ''col like ''''snip%'''''', ''textmru'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''23'', ''TEXT_WHICH_CONTAINS'', ''textmru'', ''col like ''''%snip%'''''', ''textmru'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''24'', ''TEXT_ENDS_WITH'', ''textmru'', ''col like ''''%snip'''''', ''textmru'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''25'', ''WHICH_IS_BLANK'', ''textmru'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''26'', ''WHICH_IS_NOT_BLANK'', ''textmru'', ''(col is not null or col != '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''31'', ''EQUALS'', ''textfind'', ''col = ''''snip'''''', ''textfind'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''32'', ''TEXT_WHICH_STARTS_WITH'', ''textfind'', ''col like ''''snip%'''''', ''textfind'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''33'', ''TEXT_WHICH_CONTAINS'', ''textfind'', ''col like ''''%snip%'''''', ''textfind'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''34'', ''TEXT_ENDS_WITH'', ''textfind'', ''col like ''''%snip'''''', ''textfind'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''35'', ''WHICH_IS_BLANK'', ''textfind'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''36'', ''WHICH_IS_NOT_BLANK'', ''textfind'', ''(col is not null or col != '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''41'', ''EQUALS'', ''textfindmru'', ''col = ''''snip'''''', ''textfindmru'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''42'', ''TEXT_WHICH_STARTS_WITH'', ''textfindmru'', ''col like ''''snip%'''''', ''textfindmru'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''43'', ''TEXT_WHICH_CONTAINS'', ''textfindmru'', ''col like ''''%snip%'''''', ''textfindmru'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''44'', ''TEXT_ENDS_WITH'', ''textfindmru'', ''col like ''''%snip'''''', ''textfindmru'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''45'', ''WHICH_IS_BLANK'', ''textfindmru'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''46'', ''WHICH_IS_NOT_BLANK'', ''textfindmru'', ''(col is not null or col != '''''''')'', ''text'', ''F'')';


		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''51'', ''EQUALS'', ''number'', ''col = snip'', ''number'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''52'', ''NUMERIC_LESS_THAN'', ''number'', ''col < snip'', ''number'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''53'', ''NUMERIC_GREATER_THAN'', ''number'', ''col > snip'', ''number'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''54'', ''NUMERIC_LESS_OR_EQUAL'', ''number'', ''col <= snip'', ''number'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''55'', ''NUMERIC_GREATER_OR_EQUAL'', ''number'', ''col >= snip'', ''number'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''56'', ''NUMERIC_NOT_EQUAL'', ''number'', ''col <> snip'', ''number'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''101'', ''DATE_IS_ON'', ''date'', ''(col >= snip AND col < snip2)'', ''date'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''102'', ''DATE_IS_BEFORE'', ''date'', ''col < snip'', ''date'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''103'', ''DATE_IS_AFTER'', ''date'', ''col >= snip'', ''date'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''104'', ''DATE_IS_BETWEEN'', ''date'', ''(col >= snip AND col < snip2)'', ''doubledate'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''105'', ''DATE_IN_LAST'', ''date'', ''(col >= snip AND col < snip2)'', ''number'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''106'', ''DATE_IN_NEXT'', ''date'', ''(col >= snip AND col < snip2)'', ''number'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''107'', ''DATE_BEFORE_RANGE'', ''date'', ''(col >= snip AND col < snip2)'', ''doublenumber'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''108'', ''DATE_AFTER_RANGE'', ''date'', ''(col >= snip AND col < snip2)'', ''doublenumber'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''109'', ''DATE_AROUND_RANGE'', ''date'', ''(col >= snip AND col < snip2)'', ''doublenumber'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''110'', ''WHICH_IS_BLANK'', ''date'', ''col is null'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''111'', ''WHICH_IS_NOT_BLANK'', ''date'', ''col is not null'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_allowed) values (''151'', ''MRP_IS_BLANK'', ''mrp'', ''(col is null or col = '''''''')'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''152'', ''EQUALS'', ''mrp'', ''col = ''''snip'''''', ''choice'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''161'', ''WHICH_IS_BLANK'', ''srcat'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''162'', ''TEXT_CONTAINED_IN_LIST'', ''srcat'', ''col in (snip)'', ''choicemulti'', ''T'')';
		  
		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''171'', ''WHICH_IS_BLANK'', ''CAstatus'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''172'', ''TEXT_CONTAINED_IN_LIST'', ''CAstatus'', ''col in (snip)'', ''choicemulti'', ''T'')';
		  
		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''181'', ''WHICH_IS_BLANK'', ''NCstatus'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''182'', ''TEXT_CONTAINED_IN_LIST'', ''NCstatus'', ''col in (snip)'', ''choicemulti'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''191'', ''WHICH_IS_BLANK'', ''suptype'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''192'', ''TEXT_CONTAINED_IN_LIST'', ''suptype'', ''col in (snip)'', ''choicemulti'', ''T'')';
		  
		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''201'', ''WHICH_IS_BLANK'', ''SFEwoStatus'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''202'', ''TEXT_CONTAINED_IN_LIST'', ''SFEwoStatus'', ''col in (snip)'', ''choicemulti'', ''T'')';
		  
		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''211'', ''WHICH_IS_BLANK'', ''SFEwoType'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''212'', ''EQUALS'', ''SFEwoType'', ''col = ''''snip'''''', ''choice'', ''T'')';
		  
		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''221'', ''WHICH_IS_BLANK'', ''fracasid'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''222'', ''EQUALS'', ''fracasid'', ''col = ''''snip'''''', ''choice'', ''T'')';
		  
		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''231'', ''WHICH_IS_BLANK'', ''SFEroutingType'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''232'', ''EQUALS'', ''SFEroutingType'', ''col = ''''snip'''''', ''choice'', ''T'')';
		  
		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_allowed) values (''233'', ''WHICH_IS_BLANK'', ''trueFalse'', ''(col is null or col = '''''''')'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''234'', ''EQUALS'', ''trueFalse'', ''col = ''''snip'''''', ''choice'', ''T'')';
		  
		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''235'', ''WHICH_IS_BLANK'', ''ncType'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''236'', ''TEXT_CONTAINED_IN_LIST'', ''ncType'', ''col in (snip)'', ''choicemulti'', ''T'')';
		  
		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_allowed) values (''237'', ''WHICH_IS_BLANK'', ''checkedStatus'', ''(col is null or col = '''''''')'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''238'', ''EQUALS'', ''checkedStatus'', ''col = ''''snip'''''', ''choice'', ''T'')';
		  
		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_allowed) values (''239'', ''WHICH_IS_BLANK'', ''typeSrClass'', ''(col is null or col = '''''''')'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''240'', ''EQUALS'', ''typeSrClass'', ''col = ''''snip'''''', ''choice'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''241'', ''EQUALS'', ''tfOnly'', ''col = ''''snip'''''', ''choice'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_allowed) values (''242'', ''TRUE'', ''trueOnly'', ''no template'', ''F'')';
		  
		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''243'', ''WHICH_IS_BLANK'', ''auditStatus'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''244'', ''TEXT_CONTAINED_IN_LIST'', ''auditStatus'', ''col in (snip)'', ''choicemulti'', ''T'')';
		  
		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''245'', ''WHICH_IS_BLANK'', ''amType'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''246'', ''TEXT_CONTAINED_IN_LIST'', ''amType'', ''col in (snip)'', ''choicemulti'', ''T'')';
		  
		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''247'', ''WHICH_IS_BLANK'', ''passFailNa'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''248'', ''TEXT_CONTAINED_IN_LIST'', ''passFailNa'', ''col in (snip)'', ''choicemulti'', ''T'')';
		  
		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''249'', ''EQUALS'', ''caTypeClass'', ''col = ''''snip'''''', ''choice'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''250'', ''WHICH_IS_BLANK'', ''humanFactCat'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''251'', ''TEXT_CONTAINED_IN_LIST'', ''humanFactCat'', ''col in (snip)'', ''choicemulti'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed)
		  values (''252'', ''WHICH_IS_BLANK'', ''humanFactCat'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed)
		  values (''253'', ''TEXT_CONTAINED_IN_LIST'', ''humanFactCat'', ''col in (snip)'', ''choicemulti'', ''T'')';
		  
		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_allowed) values (''254'', ''WHICH_IS_BLANK'', ''inspPriority'', ''(col is null or col = '''''''')'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''255'', ''EQUALS'', ''inspPriority'', ''col = ''''snip'''''', ''choice'', ''T'')';
		  
		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_allowed) values (''256'', ''WHICH_IS_BLANK'', ''inspType'', ''(col is null or col = '''''''')'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''257'', ''EQUALS'', ''inspType'', ''col = ''''snip'''''', ''choice'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''258'', ''EQUALS'', ''itemType'', ''col = ''''snip'''''', ''choice'', ''T'')';
		  
		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''259'', ''EQUALS'', ''critType'', ''col = ''''snip'''''', ''choice'', ''T'')';
		  
		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''260'', ''EQUALS'', ''docApprStat'', ''col = ''''snip'''''', ''choice'', ''T'')';
		  
		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''261'', ''WHICH_IS_BLANK'', ''dmStatus'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''262'', ''TEXT_CONTAINED_IN_LIST'', ''dmStatus'', ''col in (snip)'', ''choicemulti'', ''T'')';
		  
		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''263'', ''TEXT_CONTAINED_IN_LIST'', ''chIdent'', ''col in (snip)'', ''choicemulti'', ''T'')';
		  
		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''264'', ''TEXT_CONTAINED_IN_LIST'', ''chStatus'', ''col in (snip)'', ''choicemulti'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''265'', ''WHICH_IS_BLANK'', ''ipType'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''266'', ''TEXT_CONTAINED_IN_LIST'', ''ipType'', ''col in (snip)'', ''choicemulti'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''267'', ''EQUALS'', ''pfPassFail'', ''col = ''''snip'''''', ''choice'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''268'', ''WHICH_IS_BLANK'', ''ipType'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''269'', ''WHICH_IS_BLANK'', ''gtCat'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''270'', ''EQUALS'', ''gtCat'', ''col = ''''snip'''''', ''choice'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''271'', ''WHICH_IS_BLANK'', ''gtStatCode'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''272'', ''EQUALS'', ''gtStatCode'', ''col = ''''snip'''''', ''choice'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''273'', ''WHICH_IS_BLANK'', ''gtToolCrit'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''274'', ''EQUALS'', ''gtToolCrit'', ''col = ''''snip'''''', ''choice'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''275'', ''WHICH_IS_BLANK'', ''gtToolClass'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''276'', ''EQUALS'', ''gtToolClass'', ''col = ''''snip'''''', ''choice'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''277'', ''WHICH_IS_BLANK'', ''gtToolFam'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''278'', ''EQUALS'', ''gtToolFam'', ''col = ''''snip'''''', ''choice'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''279'', ''WHICH_IS_BLANK'', ''durationType'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''280'', ''EQUALS'', ''durationType'', ''col = ''''snip'''''', ''choice'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''281'', ''WHICH_IS_BLANK'', ''trainMethod'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''282'', ''EQUALS'', ''trainMethod'', ''col = ''''snip'''''', ''choice'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''283'', ''WHICH_IS_BLANK'', ''roomSetup'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''284'', ''EQUALS'', ''roomSetup'', ''col = ''''snip'''''', ''choice'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''285'', ''WHICH_IS_BLANK'', ''surveyFreq'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''286'', ''EQUALS'', ''surveyFreq'', ''col = ''''snip'''''', ''choice'', ''T'')';
		  
		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''287'', ''TEXT_CONTAINED_IN_LIST'', ''includeTrans'', ''col in (snip)'', ''choicemulti'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''288'', ''WHICH_IS_BLANK'', ''inOut'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''289'', ''EQUALS'', ''inOut'', ''col = ''''snip'''''', ''choice'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''290'', ''WHICH_IS_BLANK'', ''tmInstType'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''291'', ''EQUALS'', ''tmInstType'', ''col = ''''snip'''''', ''choice'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''292'', ''WHICH_IS_BLANK'', ''tmPersonnelClass'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''293'', ''EQUALS'', ''tmPersonnelClass'', ''col = ''''snip'''''', ''choice'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''294'', ''WHICH_IS_BLANK'', ''tmPersonnelType'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''295'', ''EQUALS'', ''tmPersonnelType'', ''col = ''''snip'''''', ''choice'', ''T'')';
		  
		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''296'', ''WHICH_IS_BLANK'', ''tmWorkShift'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''297'', ''EQUALS'', ''tmWorkShift'', ''col = ''''snip'''''', ''choice'', ''T'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''298'', ''TEXT_CONTAINED_IN_LIST'', ''skillModule'', ''col in (snip)'', ''choicemulti'', ''T'')';
		  
		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''299'', ''EQUALS'', ''activeInactive'', ''col = ''''snip'''''', ''choice'', ''T'')';
		  
		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''300'', ''WHICH_IS_BLANK'', ''dmType'', ''(col is null or col = '''''''')'', ''text'', ''F'')';

		Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''301'', ''TEXT_CONTAINED_IN_LIST'', ''dmType'', ''col in (snip)'', ''choicemulti'', ''T'')';
		
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;
	  
    end;
  End If;	 
END;
/		
Exit;