/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul K.
       date: 01/01/2019
    versions: 10.0.0.09
      issue: 38992
       desc: Adding QB support for textfind, find forms for CA: Location Code, Work Center, Category Code, Cause Code, Corrective Action Code, Defect Location, Process Code
             Adding Location Code to quick find
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_rocord_exists number := 0;
BEGIN
  filename := 'm200108a';
  res := update_begin_step(filename, '10.0.0.09');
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
		'UPDATE Q_OPERATION
		SET VALUE_TYPE = ''text''
		WHERE ID IN (32, 33, 34)';

		
		  
		  Select count(*) into v_rocord_exists from Q_OPERATION WHERE ID = 37;
		  if (v_rocord_exists = 0) then
			  Execute Immediate
	          'INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED)
		      VALUES (''37'', ''TEXT_NOT_STARTS_WITH'', ''textfind'', ''col not like ''''snip%'''''', ''text'', ''T'')';
		  end if;
		  
		  
		Select count(*) into v_rocord_exists from Q_OPERATION WHERE ID = 38;
		  if (v_rocord_exists = 0) then
		    Execute Immediate
		    'INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED)
		    VALUES (''38'', ''TEXT_NOT_CONTAIN'', ''textfind'', ''col not like ''''%snip%'''''', ''text'', ''T'')';
		  end if;
		  
		  
		Select count(*) into v_rocord_exists from Q_OPERATION WHERE ID = 39;
		  if (v_rocord_exists = 0) then
		    Execute Immediate
		    'INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED)
		    VALUES (''39'', ''TEXT_NOT_ENDS_WITH'', ''textfind'', ''col not like ''''%snip'''''', ''text'', ''T'')';
		  end if;
		  
		  
		Select count(*) into v_rocord_exists from Q_OPERATION WHERE ID = 40;
		  if (v_rocord_exists = 0) then
		    Execute Immediate
		    'INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED)
		    VALUES (''40'', ''TEXT_CONTAINED_IN_LIST'', ''textfind'', ''col in (snip)'', ''listtextfind'', ''T'')';
		  end if;
		  
		Select count(*) into v_rocord_exists  from Q_TYPE_QUICKFIELD where Q_TYPE = 'CA' AND Q_FIELD_ID = 62;
		  if (v_rocord_exists = 0) then
		    Execute Immediate
		   'INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MODAL_NAME)
		   VALUES (''CA'', 62, 15, ''textfind'', ''locationFindForm'')';
		  end if;

		-- Location Code
		Execute Immediate
		'UPDATE Q_FIELD 
		SET FORCE_UPPER = ''T'' 
		WHERE ID IN (29, 62, 129, 202, 410, 469, 566, 663, 811)';

		Execute Immediate
		'UPDATE Q_TYPE_FIELDS
		SET MODAL_NAME = ''locationFindForm'', Q_OP_GROUP_NAME = ''textfind''
		WHERE Q_FIELD_ID IN (29, 62, 129, 202, 410, 469, 566, 663, 811)';

		Execute Immediate
		'UPDATE Q_TYPE_QUICKFIELD
		SET MODAL_NAME = ''locationFindForm'', Q_OP_GROUP_NAME = ''textfind''
		WHERE Q_FIELD_ID = 410';

		-- Defect Location
		Execute Immediate
		'UPDATE Q_FIELD 
		SET FORCE_UPPER = ''T'' 
		WHERE ID IN (245, 305)';

		Execute Immediate
		'UPDATE Q_TYPE_FIELDS
		SET MODAL_NAME = ''defectLocationFindForm'', Q_OP_GROUP_NAME = ''textfind''
		WHERE Q_FIELD_ID IN (245, 305)';

		-- Work Center
		Execute Immediate
		'UPDATE Q_FIELD 
		SET FORCE_UPPER = ''T'' 
		WHERE ID IN (88, 142, 206, 541, 666, 882)';

		Execute Immediate
		'UPDATE Q_TYPE_FIELDS
		SET MODAL_NAME = ''workCenterFindForm'', Q_OP_GROUP_NAME = ''textfind''
		WHERE Q_FIELD_ID IN (88, 142, 206, 541, 666, 882)';

		Execute Immediate
		'UPDATE Q_TYPE_QUICKFIELD
		SET MODAL_NAME = ''workCenterFindForm'', Q_OP_GROUP_NAME = ''textfind''
		WHERE Q_FIELD_ID IN (541, 666)';

		-- Cause Code
		Execute Immediate
		'UPDATE Q_FIELD 
		SET FORCE_UPPER = ''T'' 
		WHERE ID IN (240, 299, 505)';

		Execute Immediate
		'UPDATE Q_TYPE_FIELDS
		SET MODAL_NAME = ''causeCodeFindForm'', Q_OP_GROUP_NAME = ''textfind''
		WHERE Q_FIELD_ID IN (240, 299, 505)';

		Execute Immediate
		'UPDATE Q_TYPE_QUICKFIELD
		SET MODAL_NAME = ''causeCodeFindForm'', Q_OP_GROUP_NAME = ''textfind''
		WHERE Q_FIELD_ID IN (240, 299)';

		-- Corrective Action Code
		Execute Immediate
		'UPDATE Q_FIELD 
		SET FORCE_UPPER = ''T'' 
		WHERE ID IN (242, 301, 506)';

		Execute Immediate
		'UPDATE Q_TYPE_FIELDS
		SET MODAL_NAME = ''caCodeFindForm'', Q_OP_GROUP_NAME = ''textfind''
		WHERE Q_FIELD_ID IN (242, 301, 506)';

		-- CA Category
		Execute Immediate
		'UPDATE Q_FIELD 
		SET FORCE_UPPER = ''T'' 
		WHERE ID = 298';

		Execute Immediate
		'UPDATE Q_TYPE_FIELDS
		SET MODAL_NAME = ''caCategoryFindForm'', Q_OP_GROUP_NAME = ''textfind''
		WHERE Q_FIELD_ID = 298';

		-- Process Code
		Execute Immediate
		'UPDATE Q_FIELD 
		SET FORCE_UPPER = ''T'' 
		WHERE ID IN (9, 47, 141, 247, 308)';

		Execute Immediate
		'UPDATE Q_TYPE_FIELDS
		SET MODAL_NAME = ''processCodeFindForm'', Q_OP_GROUP_NAME = ''textfind''
		WHERE Q_FIELD_ID IN (9, 47, 141, 247, 308)';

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