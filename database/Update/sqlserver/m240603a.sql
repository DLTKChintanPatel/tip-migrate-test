/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 06/03/2024
   versions: 10.18.2
   issue: 2154862
   desc: Update	SET AUDIT_APPROVED column when AUDIT_APPROVED, WHO_APPROVED, DATE_APPROVED columns are populated in AM_RECORD and AM_RECORD_HIST tables.

*/
DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm240603a'
execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18.2';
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

	BEGIN
        UPDATE AM_RECORD 
		SET AUDIT_APPROVED = 'T' 
		WHERE WHO_APPROVED IS NOT NULL AND LTRIM(RTRIM(WHO_APPROVED)) <> '' AND DATE_APPROVED IS NOT NULL AND AUDIT_APPROVED = 'F'
    END; 
	

	BEGIN
		UPDATE AM_RECORD_HIST 
		SET AUDIT_APPROVED = 'T' 
		WHERE WHO_APPROVED IS NOT NULL AND LTRIM(RTRIM(WHO_APPROVED)) <> '' AND DATE_APPROVED IS NOT NULL AND AUDIT_APPROVED = 'F'
	END


   
 
	
    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go	