/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 04/08/2021
   versions: 10.0.0.16
      issue: TWJ-4608
       desc: Assoiciate Department Number linked to AFTER_RESP in CA_AGING table where AFTER_RESP is not null.
*/

DECLARE @filename VARCHAR(10);
DECLARE @res INT;
select @filename = 'm210408a';

DECLARE @db_cursor CURSOR;
DECLARE @ca_aging_sn NUMERIC(10,0);
DECLARE @department NVARCHAR(8);

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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
	
	SET @db_cursor = CURSOR FOR SELECT CAA.CA_AGING_PK, AIB.DEPT_NUM 
								FROM CA_AGING CAA JOIN AC_IDS_BUM AIB 
								ON CAA.AFTER_RESP = AIB.LOGINID AND CAA.BUSINESS_UNIT = AIB.BUSINESS_UNIT
								WHERE CAA.AFTER_RESP IS NOT NULL;
	OPEN @db_cursor;
	FETCH NEXT FROM @db_cursor INTO @ca_aging_sn, @department;
	WHILE @@FETCH_STATUS = 0  
		BEGIN
			UPDATE CA_AGING SET AFTER_DEPT = @department WHERE CA_AGING_PK = @ca_aging_sn;
			FETCH NEXT FROM @db_cursor INTO @ca_aging_sn, @department;
		END;
	CLOSE @db_cursor;
	DEALLOCATE @db_cursor;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
