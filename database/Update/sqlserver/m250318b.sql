/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 03/18/2025
   versions: 10.19
      issue: 2344061
       desc: Adding FindForm option for "Customer - Contained in List" query in NC, CA, RI, AM modules.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @ex2 int
select  @filename = 'm250318b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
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
	

	set @ex = dbo.columnExists('Q_FIELD', 'Q_OP_GROUP_NAME');
	if @ex > 0
	begin
	  UPDATE Q_FIELD SET Q_OP_GROUP_NAME = 'textfind' WHERE ID IN (125, 56, 344, 39);
	end;
	
	set @ex = dbo.columnExists('Q_TYPE_FIELDS', 'Q_OP_GROUP_NAME');
	set @ex2 = dbo.columnExists('Q_TYPE_FIELDS', 'MODAL_NAME');
	if @ex > 0 AND @ex2 > 0
	begin
	  UPDATE Q_TYPE_FIELDS SET Q_OP_GROUP_NAME = 'textfind', MODAL_NAME = 'customerFindForm' WHERE Q_FIELD_ID = 125 AND Q_TYPE = 'NC';
	  UPDATE Q_TYPE_FIELDS SET Q_OP_GROUP_NAME = 'textfind', MODAL_NAME = 'customerFindForm' WHERE Q_FIELD_ID = 56 AND Q_TYPE = 'CA';
	  UPDATE Q_TYPE_FIELDS SET Q_OP_GROUP_NAME = 'textfind', MODAL_NAME = 'customerFindForm' WHERE Q_FIELD_ID = 344 AND Q_TYPE = 'RI';
	  UPDATE Q_TYPE_FIELDS SET Q_OP_GROUP_NAME = 'textfind', MODAL_NAME = 'customerFindForm'WHERE Q_FIELD_ID = 39 AND Q_TYPE = 'AM';
	end;
		
	 	
		

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go