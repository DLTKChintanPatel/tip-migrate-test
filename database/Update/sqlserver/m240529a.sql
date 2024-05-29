/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Nikita P
       date: 05/29/2024
   versions: 10.19
      issue: 1918666
       desc: Update Q_TYPE_QUICKFIELDs for SM, to enable find form search for 
			 supplier name, supplier number and commodity code
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm240529a'

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
IF @res = 1
	BEGIN
		PRINT 'skipped ' + @filename 
		RETURN
	END
ELSE
	BEGIN
		PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

	UPDATE Q_TYPE_QUICKFIELD
	SET Q_OP_GROUP_NAME = 'textfind', MODAL_NAME = 'supplierFindForm'
	WHERE Q_FIELD_ID = 2 AND Q_TYPE = 'SM';
	
	UPDATE Q_TYPE_QUICKFIELD
	SET Q_OP_GROUP_NAME = 'textfind', MODAL_NAME = 'supplierNameFindForm'
	WHERE Q_FIELD_ID = 1 AND Q_TYPE = 'SM';
	
	UPDATE Q_TYPE_QUICKFIELD
	SET Q_OP_GROUP_NAME = 'textfind', MODAL_NAME = 'commodityFindForm'
	WHERE Q_FIELD_ID = 10 AND Q_TYPE = 'SM';
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

