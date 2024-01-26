/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Enosis
       date: 11/24/2020
   versions: 10.0.0.15
      issue: TWJ-1718
       desc: Update script to udpate CONTROL_INSPECTIONS_AT_MBU flag values for old data in G_BUSINESS_UNIT
       
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm201124b'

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

        DECLARE bu_list CURSOR
            FOR select business_unit, CONTROL_INSPECTIONS_AT_MBU
                from G_BUSINESS_UNIT
                WHERE BU_IS_MASTER_BU ='T';
        OPEN bu_list;

        DECLARE @businessUnit NVARCHAR(3);
        DECLARE @controlInsp NVARCHAR(1);

        FETCH NEXT FROM bu_list INTO 
            @businessUnit,
            @controlInsp;

        WHILE @@FETCH_STATUS = 0  
        BEGIN
            IF @businessUnit <> ''
            BEGIN
                UPDATE G_BUSINESS_UNIT 
                    SET CONTROL_INSPECTIONS_AT_MBU= @controlInsp
                    WHERE BU_IS_MASTER_BU ='F'
                        AND PARENT_BU = @businessUnit
                        AND R_STATUS = 'A'
                
            END;
                
            FETCH NEXT FROM bu_list INTO 
            @businessUnit,
            @controlInsp;
        END;
            
        CLOSE bu_list;

        DEALLOCATE bu_list;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
end
go
