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

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200108a';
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

      BEGIN
		Execute Immediate
		'INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED)
		  VALUES (''37'', ''TEXT_NOT_STARTS_WITH'', ''textfind'', ''col not like ''''snip%'''''', ''text'', ''T'')';
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      BEGIN
		Execute Immediate
		'INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED)
		  VALUES (''38'', ''TEXT_NOT_CONTAIN'', ''textfind'', ''col not like ''''%snip%'''''', ''text'', ''T'')';
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      BEGIN
		Execute Immediate
		'INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED)
		  VALUES (''39'', ''TEXT_NOT_ENDS_WITH'', ''textfind'', ''col not like ''''%snip'''''', ''text'', ''T'')';
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      BEGIN
		Execute Immediate
		'INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED)
		  VALUES (''40'', ''TEXT_CONTAINED_IN_LIST'', ''textfind'', ''col in (snip)'', ''listtextfind'', ''T'')';
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      BEGIN
		-- add location code to CA Quickfind
		Execute Immediate
		'INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MODAL_NAME)
		VALUES (''CA'', 62, 15, ''textfind'', ''locationFindForm'')';
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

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