/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 02/26/2025
   versions: 10.19
      issue: 2261283
       desc: set GAGE_VALIDATE, GT_COMM_REF_VALIDATE to 'O' for ACTIVATE_GT_FIELD_SECTION = 'F'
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
        UPDATE NC_TYPE_HIST SET GAGE_VALIDATE = 'O' WHERE ACTIVATE_GT_FIELD_SECTION = 'F';
	  END;



    -- Update the GT_COMM_REF_VALIDATE field in NC_TYPE_EXT table
    SET @ex = dbo.columnExists('NC_TYPE_EXT', 'GT_COMM_REF_VALIDATE');
    IF @ex > 0
    BEGIN
        UPDATE ext
        SET ext.GT_COMM_REF_VALIDATE = 'O'
        FROM NC_TYPE_EXT ext
        INNER JOIN NC_TYPE nt
        ON ext.BUSINESS_UNIT = nt.BUSINESS_UNIT
        AND ext.TYPE_CODE = nt.TYPE_CODE
        WHERE nt.ACTIVATE_GT_FIELD_SECTION = 'F';

    END;


    -- Update the GT_COMM_REF_VALIDATE field in NC_TYPE_EXT_HIST table
    SET @ex = dbo.columnExists('NC_TYPE_EXT_HIST', 'GT_COMM_REF_VALIDATE');
    IF @ex > 0
	  BEGIN
        UPDATE ext
        SET ext.GT_COMM_REF_VALIDATE = 'O'
        FROM NC_TYPE_EXT_HIST ext
        INNER JOIN NC_TYPE_HIST nt
        ON ext.NC_TYPE_HIST_PK = nt.NC_TYPE_HIST_PK
        WHERE nt.ACTIVATE_GT_FIELD_SECTION = 'F';
	  END;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go