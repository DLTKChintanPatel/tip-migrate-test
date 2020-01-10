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

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200108a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.09';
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
	
	UPDATE Q_OPERATION
	SET VALUE_TYPE = 'text'
	WHERE ID IN (32, 33, 34);

	INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED)
	  VALUES ('37', 'TEXT_NOT_STARTS_WITH', 'textfind', 'col not like ''snip%''', 'text', 'T');
	INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED)
	  VALUES ('38', 'TEXT_NOT_CONTAIN', 'textfind', 'col not like ''%snip%''', 'text', 'T');
	INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED)
	  VALUES ('39', 'TEXT_NOT_ENDS_WITH', 'textfind', 'col not like ''%snip''', 'text', 'T');
	INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED)
	  VALUES ('40', 'TEXT_CONTAINED_IN_LIST', 'textfind', 'col in (snip)', 'listtextfind', 'T');

	-- add location code to CA Quickfind
	INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MODAL_NAME)
	VALUES ('CA', 62, 15, 'textfind', 'locationFindForm');

	-- Location Code
	UPDATE Q_FIELD 
	SET FORCE_UPPER = 'T' 
	WHERE ID IN (29, 62, 129, 202, 410, 469, 566, 663, 811);

	UPDATE Q_TYPE_FIELDS
	SET MODAL_NAME = 'locationFindForm', Q_OP_GROUP_NAME = 'textfind'
	WHERE Q_FIELD_ID IN (29, 62, 129, 202, 410, 469, 566, 663, 811);

	UPDATE Q_TYPE_QUICKFIELD
	SET MODAL_NAME = 'locationFindForm', Q_OP_GROUP_NAME = 'textfind'
	WHERE Q_FIELD_ID = 410;

	-- Defect Location
	UPDATE Q_FIELD 
	SET FORCE_UPPER = 'T' 
	WHERE ID IN (245, 305);

	UPDATE Q_TYPE_FIELDS
	SET MODAL_NAME = 'defectLocationFindForm', Q_OP_GROUP_NAME = 'textfind'
	WHERE Q_FIELD_ID IN (245, 305);

	-- Work Center
	UPDATE Q_FIELD 
	SET FORCE_UPPER = 'T' 
	WHERE ID IN (88, 142, 206, 541, 666, 882);

	UPDATE Q_TYPE_FIELDS
	SET MODAL_NAME = 'workCenterFindForm', Q_OP_GROUP_NAME = 'textfind'
	WHERE Q_FIELD_ID IN (88, 142, 206, 541, 666, 882);

	UPDATE Q_TYPE_QUICKFIELD
	SET MODAL_NAME = 'workCenterFindForm', Q_OP_GROUP_NAME = 'textfind'
	WHERE Q_FIELD_ID IN (541, 666);

	-- Cause Code
	UPDATE Q_FIELD 
	SET FORCE_UPPER = 'T' 
	WHERE ID IN (240, 299, 505);

	UPDATE Q_TYPE_FIELDS
	SET MODAL_NAME = 'causeCodeFindForm', Q_OP_GROUP_NAME = 'textfind'
	WHERE Q_FIELD_ID IN (240, 299, 505);

	UPDATE Q_TYPE_QUICKFIELD
	SET MODAL_NAME = 'causeCodeFindForm', Q_OP_GROUP_NAME = 'textfind'
	WHERE Q_FIELD_ID IN (240, 299);

	-- Corrective Action Code
	UPDATE Q_FIELD 
	SET FORCE_UPPER = 'T' 
	WHERE ID IN (242, 301, 506);

	UPDATE Q_TYPE_FIELDS
	SET MODAL_NAME = 'caCodeFindForm', Q_OP_GROUP_NAME = 'textfind'
	WHERE Q_FIELD_ID IN (242, 301, 506);

	-- CA Category
	UPDATE Q_FIELD 
	SET FORCE_UPPER = 'T' 
	WHERE ID = 298;

	UPDATE Q_TYPE_FIELDS
	SET MODAL_NAME = 'caCategoryFindForm', Q_OP_GROUP_NAME = 'textfind'
	WHERE Q_FIELD_ID = 298;

	-- Process Code
	UPDATE Q_FIELD 
	SET FORCE_UPPER = 'T' 
	WHERE ID IN (9, 47, 141, 247, 308);

	UPDATE Q_TYPE_FIELDS
	SET MODAL_NAME = 'processCodeFindForm', Q_OP_GROUP_NAME = 'textfind'
	WHERE Q_FIELD_ID IN (9, 47, 141, 247, 308);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go