/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul K.
       date: 01/01/2019
    versions: 10.0.0.09
      issue: 38993/39116
       desc: Adding QB support for textfind, find forms for NC: Bin Location Code, Factory Code, Location Code, Procedure Code, 
               Process Code, Work Center, Cause Code, Defect Code, Disposition Code
             Fix incorrect op group for GT
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200109b'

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

		-- bin location code
		UPDATE Q_FIELD 
		SET FORCE_UPPER = 'T' 
		WHERE ID = 130;

		UPDATE Q_TYPE_FIELDS
		SET MODAL_NAME = 'binLocationFindForm', Q_OP_GROUP_NAME = 'textfind'
		WHERE Q_FIELD_ID = 130;

		-- defect code
		UPDATE Q_FIELD 
		SET FORCE_UPPER = 'T' 
		WHERE ID IN (244, 389, 500, 540);

		UPDATE Q_TYPE_FIELDS
		SET MODAL_NAME = 'defectCodeFindForm', Q_OP_GROUP_NAME = 'textfind'
		WHERE Q_FIELD_ID IN (244, 389, 500, 540);

		UPDATE Q_TYPE_QUICKFIELD
		SET MODAL_NAME = 'defectCodeFindForm', Q_OP_GROUP_NAME = 'textfind'
		WHERE Q_FIELD_ID = 244;

		-- disposition code
		UPDATE Q_FIELD 
		SET FORCE_UPPER = 'T' 
		WHERE ID = 246;

		UPDATE Q_TYPE_FIELDS
		SET MODAL_NAME = 'dispositionCodeFindForm', Q_OP_GROUP_NAME = 'textfind'
		WHERE Q_FIELD_ID = 246;

		UPDATE Q_TYPE_QUICKFIELD
		SET MODAL_NAME = 'dispositionCodeFindForm', Q_OP_GROUP_NAME = 'textfind'
		WHERE Q_FIELD_ID = 246;

		-- factory code
		UPDATE Q_FIELD 
		SET FORCE_UPPER = 'T' 
		WHERE ID IN (60, 126, 201, 265, 372, 406, 516, 636);

		UPDATE Q_TYPE_FIELDS
		SET MODAL_NAME = 'factoryFindForm', Q_OP_GROUP_NAME = 'textfind'
		WHERE Q_FIELD_ID IN (60, 126, 201, 265, 372, 406, 516, 636);

		UPDATE Q_TYPE_QUICKFIELD
		SET MODAL_NAME = 'factoryFindForm', Q_OP_GROUP_NAME = 'textfind'
		WHERE Q_FIELD_ID IN (265, 406);

		-- procedure code
		UPDATE Q_FIELD 
		SET FORCE_UPPER = 'T' 
		WHERE ID IN (10, 48, 54, 104, 118, 224, 513);

		UPDATE Q_TYPE_FIELDS
		SET MODAL_NAME = 'procedureCodeFindForm', Q_OP_GROUP_NAME = 'textfind'
		WHERE Q_FIELD_ID = 224;

		-- date of authorization
		UPDATE Q_FIELD 
		SET Q_OP_GROUP_NAME = 'date' 
		WHERE ID = 647;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go