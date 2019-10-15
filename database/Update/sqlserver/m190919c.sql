/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/19/2019
   versions: WEB
      issue: 
       desc: Changed dataType to numeric from varchar for columns PROJECT_ID, TASK_ID
 New Fields: 	
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190919c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.06';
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
	ALTER TABLE STG_SN_TRANSACTIONS ALTER COLUMN PROJECT_ID NUMERIC(10,0);

    ALTER TABLE STG_LOT_TRANSACTIONS ALTER COLUMN PROJECT_ID NUMERIC(10,0);

    ALTER TABLE G_LOT_TRANSACTIONS ALTER COLUMN PROJECT_ID NUMERIC(10,0);

    ALTER TABLE G_SN_TRANSACTIONS ALTER COLUMN PROJECT_ID NUMERIC(10,0);

    ALTER TABLE STG_SN_TRANSACTIONS ALTER COLUMN TASK_ID NUMERIC(10,0);

    ALTER TABLE STG_LOT_TRANSACTIONS ALTER COLUMN TASK_ID NUMERIC(10,0);

    ALTER TABLE G_LOT_TRANSACTIONS ALTER COLUMN TASK_ID NUMERIC(10,0);

    ALTER TABLE G_SN_TRANSACTIONS ALTER COLUMN TASK_ID NUMERIC(10,0);

    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------	
	execute update_end_step @p_update_filename = @filename;	
	
end
go
