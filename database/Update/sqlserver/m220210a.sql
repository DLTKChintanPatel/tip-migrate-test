/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 10/02/2022
   versions: 10.0.0.17
      issue: TWJ-7536
       desc: Delete default Gt statuses from CBU if already exists in MBU
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220210a'

DECLARE @DefaultStatusTable TABLE(STATUS_CODE NVARCHAR(4));
DECLARE @StatusCursor CURSOR;
DECLARE @GtStatus NVARCHAR(4);
DECLARE @BusinessUnitCursor CURSOR;
DECLARE @BusinessUnit NVARCHAR(3);
DECLARE @ParentBusinessUnit NVARCHAR(3);

INSERT INTO @DefaultStatusTable VALUES ('I'), ('IC'), ('IE'), ('IS'), ('L'), ('NEW'), ('OC'), ('OE'), ('OS'), ('TI'), ('TO');



execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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
	
	SET @BusinessUnitCursor = CURSOR FOR
	SELECT gbu.BUSINESS_UNIT, gbu.PARENT_BU FROM  G_BUSINESS_UNIT gbu 
	WHERE gbu.BU_IS_MASTER_BU = 'F' 
	AND gbu.BUSINESS_UNIT  <> gbu.PARENT_BU 
	AND gbu.BUSINESS_UNIT_REV = (SELECT MAX(BUSINESS_UNIT_REV)
    FROM G_BUSINESS_UNIT gbu2 
    WHERE gbu.BUSINESS_UNIT  = gbu2.BUSINESS_UNIT )
	
	BEGIN
		OPEN @BusinessUnitCursor
		FETCH NEXT FROM @BusinessUnitCursor
		INTO @BusinessUnit, @ParentBusinessUnit
		
		WHILE @@FETCH_STATUS = 0
		BEGIN
			SET @StatusCursor = CURSOR FOR SELECT STATUS_CODE FROM @DefaultStatusTable
			OPEN @StatusCursor
			FETCH NEXT FROM @StatusCursor INTO @GtStatus	
			
			WHILE @@FETCH_STATUS = 0
			BEGIN
				IF( EXISTS (SELECT * FROM GT_STATUS WHERE GT_STATUS_CODE = @GtStatus AND BUSINESS_UNIT = @BusinessUnit AND R_STATUS = 'A') 
					AND EXISTS (SELECT * FROM GT_STATUS WHERE GT_STATUS_CODE = @GtStatus AND BUSINESS_UNIT = @ParentBusinessUnit AND R_STATUS = 'A'))
				BEGIN
					DELETE FROM GT_STATUS WHERE GT_STATUS_CODE = @GtStatus AND BUSINESS_UNIT = @BusinessUnit AND R_STATUS = 'A'
				END
			
				FETCH NEXT FROM @StatusCursor INTO @GtStatus	
			END
			
			CLOSE @StatusCursor
			DEALLOCATE @StatusCursor
			
			FETCH NEXT FROM @BusinessUnitCursor
			INTO @BusinessUnit, @ParentBusinessUnit
		END
		
		CLOSE @BusinessUnitCursor
		DEALLOCATE @BusinessUnitCursor
	END 

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
