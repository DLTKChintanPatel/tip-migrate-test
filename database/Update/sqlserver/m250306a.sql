/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Enosis
   date: 03/06/2025
   versions: 10.19
   issue: 2332926
   desc:  inserts business units from G_BUSINESS_UNIT into TCM_SETUP with default values, ensuring only missing business units are added.
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm250306a'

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

        INSERT INTO TCM_SETUP (
            ALW_SHELF_LIFE_EXP_ENTRY,
            AUTO_GEN_LABEL,
            BUSINESS_UNIT,
            COMMENTS_ATTACHMENT_GRP,
            COMMENTS_MTSN,
            GTYPE,
            LOCATE_CODE_VALIDATE,
            MATL_ALLOC_PROJECT_VALIDATE,
            MATL_OVER_CONS_NOTIF_TEMPLATE,
            REQ_TOOL_NUM,
            REVISED_BY,
            REVISION_DATE,
            REVISION,
            STOCK_ROOM,
            TOOL_NUM_VALIDATE,
            DEFAULT_TOTAL_QTY_TO_ALLOCATE
        )
        SELECT 
            'F',        -- ALW_SHELF_LIFE_EXP_ENTRY
            'F',        -- AUTO_GEN_LABEL
            BUSINESS_UNIT,  -- BUSINESS_UNIT
            0,          -- COMMENTS_ATTACHMENT_GRP
            0,          -- COMMENTS_MTSN
            '',         -- GTYPE
            'N',        -- LOCATE_CODE_VALIDATE
            'T',        -- MATL_ALLOC_PROJECT_VALIDATE
            '',         -- MATL_OVER_CONS_NOTIF_TEMPLATE
            'T',        -- REQ_TOOL_NUM
            'system',   -- REVISED_BY
            GETUTCDATE(), -- REVISION_DATE
            1,          -- REVISION
            '',         -- STOCK_ROOM
            'N',        -- TOOL_NUM_VALIDATE
            'L'         -- DEFAULT_TOTAL_QTY_TO_ALLOCATE
        FROM (SELECT DISTINCT BUSINESS_UNIT FROM G_BUSINESS_UNIT) AS UniqueBusinessUnits
        WHERE BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM TCM_SETUP);
	
		
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
