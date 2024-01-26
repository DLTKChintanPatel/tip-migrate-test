/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 05/24/2021
   versions: 10.0.0.16
      issue: TWJ-5174
       desc: Insert missing SN_LOWER_LEVEL_EXT records for SN_LOWER_LEVEL records.  
*/

DECLARE @filename VARCHAR(10);
DECLARE @res INT;
select @filename = 'm210524a';

DECLARE @db_cursor CURSOR;
DECLARE @sn_lower_pk NUMERIC(10,0);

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
	
	SET @db_cursor = CURSOR FOR SELECT SLL.SN_LOWER_LEVEL_PK FROM SN_LOWER_LEVEL SLL 
								LEFT JOIN SN_LOWER_LEVEL_EXT SLLE 
								ON SLL.SN_LOWER_LEVEL_PK = SLLE.SN_LOWER_LEVEL_PK 
								WHERE SLLE.SN_LOWER_LEVEL_PK IS NULL;
								
	OPEN @db_cursor;
	FETCH NEXT FROM @db_cursor INTO @sn_lower_pk;
	WHILE @@FETCH_STATUS = 0  
		BEGIN
			INSERT INTO SN_LOWER_LEVEL_EXT (SN_LOWER_LEVEL_PK, TRACE_BY_INVENTORY_ITEM_NUMBER) VALUES (@sn_lower_pk, 'F');
			FETCH NEXT FROM @db_cursor INTO @sn_lower_pk;
		END;
	CLOSE @db_cursor;
	DEALLOCATE @db_cursor;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
