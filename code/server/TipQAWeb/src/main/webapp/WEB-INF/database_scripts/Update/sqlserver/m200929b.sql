/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: ENOSIS
   date: 09/29/2020
   versions: 10.0.0.15
   issue: TWJ-980
   desc: Update Part Group search fields in QueryBuilder/QuickFind for Ip and Ri
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm200929b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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
		
	UPDATE Q_TYPE_FIELDS SET MODAL_NAME='partGroupFindForm',Q_OP_GROUP_NAME='textfind'
		WHERE Q_TYPE='RI' AND Q_FIELD_ID=105 AND Q_OP_GROUP_NAME = 'text' AND MODAL_NAME IS NULL;

	IF (SELECT COUNT(*) FROM Q_TYPE_QUICKFIELD WHERE Q_TYPE = 'RI' AND Q_FIELD_ID=105) = 0
	BEGIN
	   INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE,Q_FIELD_ID,Q_ORDER,Q_OP_GROUP_NAME,MODAL_NAME)
	   VALUES ('RI',105,4,'textfind','partGroupFindForm');
	END;
  
	
	UPDATE Q_TYPE_FIELDS SET MODAL_NAME='partGroupFindForm',Q_OP_GROUP_NAME='textfind' 
		WHERE Q_TYPE='IP' AND Q_FIELD_ID=523 AND Q_OP_GROUP_NAME = 'text' AND MODAL_NAME IS NULL
			
	IF (SELECT COUNT(*) FROM Q_TYPE_QUICKFIELD WHERE Q_TYPE = 'IP' AND Q_FIELD_ID=523) = 0
	BEGIN
		INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE,Q_FIELD_ID,Q_ORDER,Q_OP_GROUP_NAME,MODAL_NAME) 
		VALUES ('IP',523,6,'textfind','partGroupFindForm');
	END;
   	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go