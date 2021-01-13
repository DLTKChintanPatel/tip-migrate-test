/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 01/13/2021
   versions: 10.0.0.15
   issue: TWJ-3319
   desc: Remove deleted CA_TYPEs from CA_TYPE_HIST, CA_TYPE_EXT, CA_TYPE_EXT_HIST tables
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210113a'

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

        DELETE CA_TYPE_HIST FROM CA_TYPE_HIST  LEFT JOIN CA_TYPE 
		ON CA_TYPE_HIST."TYPE" = CA_TYPE."TYPE"
		AND CA_TYPE_HIST.BUSINESS_UNIT = CA_TYPE.BUSINESS_UNIT
		WHERE CA_TYPE."TYPE" IS NULL;


		DELETE CA_TYPE_EXT FROM CA_TYPE_EXT  LEFT JOIN CA_TYPE 
		ON CA_TYPE_EXT.TYPE_CODE = CA_TYPE."TYPE"
		AND CA_TYPE_EXT.BUSINESS_UNIT = CA_TYPE.BUSINESS_UNIT
		WHERE CA_TYPE."TYPE" IS NULL;


		DELETE CA_TYPE_EXT_HIST FROM CA_TYPE_EXT_HIST  LEFT JOIN CA_TYPE 
		ON CA_TYPE_EXT_HIST.TYPE_CODE = CA_TYPE."TYPE"
		AND CA_TYPE_EXT_HIST.BUSINESS_UNIT = CA_TYPE.BUSINESS_UNIT
		WHERE CA_TYPE."TYPE" IS NULL;
        
        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go