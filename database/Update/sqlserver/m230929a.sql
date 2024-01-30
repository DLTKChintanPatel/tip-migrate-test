/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 09/29/2023
   versions: 10.17.1
      issue: 1980176
       desc: Updating Null 'SITE_CODE' in 'AC_ID_SUPPLIER_REL'.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @AcIdSupplierRelPk int;
DECLARE @AcIdSiteCode NVARCHAR(15);
DECLARE @BusinessUnit NVARCHAR(3);
DECLARE @BuSiteCode NVARCHAR(15);
select @filename = 'm230929a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.17.1';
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
	
	DECLARE @AcIdSupplierRelCursor CURSOR;
		BEGIN
			SET @AcIdSupplierRelCursor = CURSOR FOR
			select AC_ID_SUPPLIER_REL.AC_ID_SUPPLIER_REL_PK, AC_ID_SUPPLIER_REL.SITE_CODE, AC_ID_SUPPLIER_REL.BUSINESS_UNIT FROM  AC_ID_SUPPLIER_REL;
			
			OPEN @AcIdSupplierRelCursor 
			FETCH NEXT FROM @AcIdSupplierRelCursor 
			INTO @AcIdSupplierRelPk, @AcIdSiteCode, @BusinessUnit

			WHILE @@FETCH_STATUS = 0  
				BEGIN
					
					If (@AcIdSiteCode is Null)
					BEGIN
					
						SET @BuSiteCode = NULL;
						
						SELECT @BuSiteCode = G_BUSINESS_UNIT.DEFAULT_SITE_CODE FROM  G_BUSINESS_UNIT WHERE G_BUSINESS_UNIT.BUSINESS_UNIT = @BusinessUnit AND G_BUSINESS_UNIT.BUSINESS_UNIT_REV = (SELECT MAX(G_BUSINESS_UNIT.BUSINESS_UNIT_REV) FROM G_BUSINESS_UNIT where G_BUSINESS_UNIT.BUSINESS_UNIT = @BusinessUnit);
									
									
						IF(@BuSiteCode IS NULL)
						BEGIN
							UPDATE AC_ID_SUPPLIER_REL SET AC_ID_SUPPLIER_REL.SITE_CODE = 'N/A' WHERE AC_ID_SUPPLIER_REL.AC_ID_SUPPLIER_REL_PK = @AcIdSupplierRelPk;
						END;
						ELSE
						BEGIN
							UPDATE AC_ID_SUPPLIER_REL SET AC_ID_SUPPLIER_REL.SITE_CODE = @BuSiteCode WHERE AC_ID_SUPPLIER_REL.AC_ID_SUPPLIER_REL_PK = @AcIdSupplierRelPk;
						END;
					END;
					
				FETCH NEXT FROM @AcIdSupplierRelCursor INTO @AcIdSupplierRelPk, @AcIdSiteCode, @BusinessUnit
						
				END;
			

			CLOSE @AcIdSupplierRelCursor;
			DEALLOCATE @AcIdSupplierRelCursor;
		END;
				

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go