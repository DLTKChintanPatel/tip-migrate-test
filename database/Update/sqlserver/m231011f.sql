/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: TIP
       date: 10/11/2023
   versions: 10.17.1
      issue: 2019372
       desc: Add CA_SUPREC_POP_HEADER_AUDIT1 to CA_SUPREC_POP_HEADER_AUDIT table,
			 Add LOG_DATE  , G_EXPORT_IMPORT_LOG_PK  columns to G_EXPORT_IMPORT_LOG001 index in G_EXPORT_IMPORT_LOG table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @ConstraintName nvarchar(200)
select @filename = 'm231011f'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.17.1';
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
	
		--CA_SUPREC_POP_HEADER_AUDIT
		
			--No changes were required as CA_SUPREC_POP_HEADER_AUDIT1 index exists in CA_SUPREC_POP_HEADER_AUDIT table for TEST_SQL
	
     
		--G_EXPORT_IMPORT_LOG
		
			--No changes were required as LOG_DATE  , G_EXPORT_IMPORT_LOG_PK columns exists in G_EXPORT_IMPORT_LOG001 index in G_EXPORT_IMPORT_LOG table for TEST_SQL
	  

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go