/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 02/26/2025
   versions: 10.19
      issue: 2261283
       desc: set GAGE_VALIDATE to 'O' for ACTIVATE_GT_FIELD_SECTION = 'F'
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm250226a'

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
	

    -- Update the GAGE_VALIDATE field in NC_TYPE table
    SET @ex = dbo.columnExists('NC_TYPE', 'GAGE_VALIDATE');
    IF @ex > 0
    BEGIN
        UPDATE NC_TYPE SET GAGE_VALIDATE = 'O' WHERE ACTIVATE_GT_FIELD_SECTION = 'F';
    END;


    -- Update the GAGE_VALIDATE field in NC_TYPE_HIST table
    SET @ex = dbo.columnExists('NC_TYPE_HIST', 'GAGE_VALIDATE');
    IF @ex > 0
	BEGIN
        UPDATE ntHist SET ntHist.GAGE_VALIDATE = 'O'
        FROM NC_TYPE_HIST ntHist
        INNER JOIN (
            SELECT TYPE_CODE, BUSINESS_UNIT, MAX(TYPE_REV) AS MAX_TYPE_REV
            FROM NC_TYPE_HIST
            GROUP BY TYPE_CODE, BUSINESS_UNIT
        ) sub
        ON ntHist.TYPE_CODE = sub.TYPE_CODE
        AND ntHist.BUSINESS_UNIT = sub.BUSINESS_UNIT
        AND ntHist.TYPE_REV = sub.MAX_TYPE_REV
        AND ntHist.ACTIVATE_GT_FIELD_SECTION = 'F';
	END;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go