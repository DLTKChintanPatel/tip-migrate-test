/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: tab
   date: 07/14/2021
   versions: 10.0.0.16
   issue: TWJ-5580
   desc: Setting PURCHASE_TYPE in STG_PO_LINE_ITEM to NOT NULL and default 'O'.
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210714d'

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

        set @ex = dbo.columnExists('STG_PO_LINE_ITEM', 'PURCHASE_TYPE');
		if @ex > 0
		begin
			select @ex = is_nullable
					from sys.columns c
					join sys.tables t on t.object_id = c.object_id
					where t.name = 'STG_PO_LINE_ITEM'
					and c.name = 'PURCHASE_TYPE';
			if @ex > 0
			begin
		        ALTER TABLE STG_PO_LINE_ITEM ALTER COLUMN PURCHASE_TYPE NVARCHAR(1) NOT NULL;
			end;

			if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'STG_PO_LINE_ITEM' and column_name = 'PURCHASE_TYPE' and column_default is not null))
			begin
				ALTER TABLE STG_PO_LINE_ITEM ADD DEFAULT ('O') FOR PURCHASE_TYPE;
			end;
		end;
       
        
        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go
