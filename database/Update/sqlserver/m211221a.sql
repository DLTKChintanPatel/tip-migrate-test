/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/21/2021
   versions: WEB
      issue: TWJ-5802
       desc: Change datatype of TCM_WO_RELATION.QTY to numeric if type is float
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211221a'
DECLARE @dt varchar(12)
DECLARE @cname  NVARCHAR(128);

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

    set @ex = dbo.columnExists('TCM_WO_RELATION', 'QTY');
	if @ex > 0
	begin
        set @dt = (SELECT DATA_TYPE 
            FROM INFORMATION_SCHEMA.COLUMNS
            WHERE 
                TABLE_NAME = 'TCM_WO_RELATION' AND 
                COLUMN_NAME = 'QTY');
        if @dt = 'float'
        begin 
            -- DELETE THE CONSTRAINT FIRST  -BEGINS
            DECLARE constraint_cur CURSOR
            FOR SELECT NAME constraint_name
            FROM SYS.DEFAULT_CONSTRAINTS 
            WHERE PARENT_OBJECT_ID = OBJECT_ID(N'TCM_WO_RELATION')
            AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
            WHERE NAME = N'QTY'
            AND object_id = OBJECT_ID(N'TCM_WO_RELATION'));
                
            OPEN constraint_cur;

            FETCH NEXT FROM constraint_cur INTO @cname;

            WHILE @@FETCH_STATUS = 0
            BEGIN
            EXEC('ALTER TABLE TCM_WO_RELATION DROP CONSTRAINT ' + @cname);

            FETCH NEXT FROM constraint_cur INTO @cname;
            END;

            CLOSE constraint_cur;
            DEALLOCATE constraint_cur;
            SET @cname = NULL
            -- DELETE THE CONSTRAINT FIRST  -ENDS


            UPDATE TCM_WO_RELATION SET QTY = 0 WHERE QTY IS NULL;
            ALTER TABLE TCM_WO_RELATION ALTER COLUMN QTY NUMERIC(22, 0) NOT NULL;
            ALTER TABLE TCM_WO_RELATION ADD DEFAULT 0 FOR QTY;  
        end;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
