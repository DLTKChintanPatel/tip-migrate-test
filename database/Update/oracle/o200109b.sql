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

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200109b';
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

		-- bin location code
		Execute Immediate
		'UPDATE Q_FIELD 
		SET FORCE_UPPER = ''T'' 
		WHERE ID = 130';

		Execute Immediate
		'UPDATE Q_TYPE_FIELDS
		SET MODAL_NAME = ''binLocationFindForm'', Q_OP_GROUP_NAME = ''textfind''
		WHERE Q_FIELD_ID = 130';

		-- defect code
		Execute Immediate
		'UPDATE Q_FIELD 
		SET FORCE_UPPER = ''T'' 
		WHERE ID IN (244, 389, 500, 540)';

		Execute Immediate
		'UPDATE Q_TYPE_FIELDS
		SET MODAL_NAME = ''defectCodeFindForm'', Q_OP_GROUP_NAME = ''textfind''
		WHERE Q_FIELD_ID IN (244, 389, 500, 540)';

		Execute Immediate
		'UPDATE Q_TYPE_QUICKFIELD
		SET MODAL_NAME = ''defectCodeFindForm'', Q_OP_GROUP_NAME = ''textfind''
		WHERE Q_FIELD_ID = 244';

		-- disposition code
		Execute Immediate
		'UPDATE Q_FIELD 
		SET FORCE_UPPER = ''T'' 
		WHERE ID = 246';

		Execute Immediate
		'UPDATE Q_TYPE_FIELDS
		SET MODAL_NAME = ''dispositionCodeFindForm'', Q_OP_GROUP_NAME = ''textfind''
		WHERE Q_FIELD_ID = 246';

		Execute Immediate
		'UPDATE Q_TYPE_QUICKFIELD
		SET MODAL_NAME = ''dispositionCodeFindForm'', Q_OP_GROUP_NAME = ''textfind''
		WHERE Q_FIELD_ID = 246';

		-- factory code
		Execute Immediate
		'UPDATE Q_FIELD 
		SET FORCE_UPPER = ''T'' 
		WHERE ID IN (60, 126, 201, 265, 372, 406, 516, 636)';

		Execute Immediate
		'UPDATE Q_TYPE_FIELDS
		SET MODAL_NAME = ''factoryFindForm'', Q_OP_GROUP_NAME = ''textfind''
		WHERE Q_FIELD_ID IN (60, 126, 201, 265, 372, 406, 516, 636)';

		Execute Immediate
		'UPDATE Q_TYPE_QUICKFIELD
		SET MODAL_NAME = ''factoryFindForm'', Q_OP_GROUP_NAME = ''textfind''
		WHERE Q_FIELD_ID IN (265, 406)';

		-- procedure code
		Execute Immediate
		'UPDATE Q_FIELD 
		SET FORCE_UPPER = ''T'' 
		WHERE ID IN (10, 48, 54, 104, 118, 224, 513)';

		Execute Immediate
		'UPDATE Q_TYPE_FIELDS
		SET MODAL_NAME = ''procedureCodeFindForm'', Q_OP_GROUP_NAME = ''textfind''
		WHERE Q_FIELD_ID = 224';

		-- date of authorization
		Execute Immediate
		'UPDATE Q_FIELD 
		SET Q_OP_GROUP_NAME = ''date'' 
		WHERE ID = 647';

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