
/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: ENOSIS
   date: 01/15/2025
   versions: 10.19
   issue: 2289518
   desc: Move data from GT_MASTER_USAGE to SFE_TOOL_USAGE table.
*/
BEGIN TRANSACTION;

DECLARE 
    @filename varchar(10),
    @res int,
    @ex int,
    @max_id int,
    @bu nvarchar(3),
    @allDone int;
SELECT @filename = 'm250115b';

EXEC @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
IF @res = 1
BEGIN
    PRINT 'skipped ' + @filename;
    ROLLBACK TRANSACTION;
    RETURN;
END
ELSE
BEGIN
    PRINT 'execute ' + @filename;
    SET @allDone = 0;
    SET @ex = dbo.tableExists('SFE_TOOL_USAGE') & dbo.tableExists('GT_MASTER_USAGE') & dbo.tableExists('G_WORK_ORDER_OPERATION_STEPS');
    IF @ex > 0
    BEGIN
        BEGIN TRY
			-- Conditional logic for renamed column: ROUTE_REV → AUDIT_TRAIL_REVISION
			DECLARE @useNewColumnNames bit = 0;
			IF COL_LENGTH('G_WORK_ORDER_OPERATION_STEPS', 'AUDIT_TRAIL_REVISION') IS NOT NULL
				SET @useNewColumnNames = 1;

			IF @useNewColumnNames = 1
			BEGIN
				INSERT INTO SFE_TOOL_USAGE (GT_USAGE_SN, MODULE_SN, MODULE, TOOL_NUM, PART_NUMBER,
											BUSINESS_UNIT, WORK_ORDER, OPERATION_CODE, STEP_ORDER,
											STEP_ORDER_SUB, WHO_MODIFIED, DATE_MODIFIED)
											SELECT gmu.GT_USAGE_SN, gwoos.STEP_SN, 'SFE', gmu.TOOL_NUM,
											gmu.PART_NUMBER, gmu.BUSINESS_UNIT, gmu.WORK_ORDER, gmu.OPERATION,
											gmu.STEP_ORDER, gmu.STEP_ORDER_SUB, gmu.LOGINID, gmu.DATE_USED
											FROM GT_MASTER_USAGE gmu INNER JOIN  G_WORK_ORDER_OPERATION_STEPS gwoos
											ON gmu.WORK_ORDER = gwoos.WORK_ORDER
											AND gmu.OPERATION = gwoos.OPERATION_CODE
											AND gmu.STEP_ORDER = gwoos.STEP_ORDER
											AND gmu.STEP_ORDER_SUB = gwoos.STEP_ORDER_SUB
											AND gmu.BUSINESS_UNIT = gwoos.BUSINESS_UNIT
											WHERE gmu.MODULE = 'SN'
											AND gwoos.LAUNCH_EXTERNAL_TYPE = 'N'
											AND gwoos.OPERATION_STATUS IN ('W', 'S')
											AND gwoos.AUDIT_TRAIL_REVISION = ( SELECT MAX(gwoos1.AUDIT_TRAIL_REVISION)
											FROM G_WORK_ORDER_OPERATION_STEPS gwoos1
											WHERE gwoos1.WORK_ORDER = gwoos.WORK_ORDER
											AND gwoos1.OPERATION_CODE = gwoos.OPERATION_CODE
											AND gwoos1.STEP_ORDER = gwoos.STEP_ORDER
											AND gwoos1.STEP_ORDER_SUB = gwoos.STEP_ORDER_SUB
											AND gwoos1.BUSINESS_UNIT = gwoos.BUSINESS_UNIT);

				-- If INSERT is successful, proceed with DELETE
				DELETE GT_MASTER_USAGE
				FROM GT_MASTER_USAGE gmu INNER JOIN  G_WORK_ORDER_OPERATION_STEPS gwoos
				ON gmu.WORK_ORDER = gwoos.WORK_ORDER
				AND gmu.OPERATION = gwoos.OPERATION_CODE
				AND gmu.STEP_ORDER = gwoos.STEP_ORDER
				AND gmu.STEP_ORDER_SUB = gwoos.STEP_ORDER_SUB
				AND gmu.BUSINESS_UNIT = gwoos.BUSINESS_UNIT
				WHERE gmu.MODULE = 'SN'
				AND gwoos.LAUNCH_EXTERNAL_TYPE = 'N'
				AND gwoos.OPERATION_STATUS IN ('W', 'S')
				AND gwoos.AUDIT_TRAIL_REVISION = ( SELECT MAX(gwoos1.AUDIT_TRAIL_REVISION)
				FROM G_WORK_ORDER_OPERATION_STEPS gwoos1
				WHERE gwoos1.WORK_ORDER = gwoos.WORK_ORDER
				AND gwoos1.OPERATION_CODE = gwoos.OPERATION_CODE
				AND gwoos1.STEP_ORDER = gwoos.STEP_ORDER
				AND gwoos1.STEP_ORDER_SUB = gwoos.STEP_ORDER_SUB
				AND gwoos1.BUSINESS_UNIT = gwoos.BUSINESS_UNIT);
			END
			ELSE
			BEGIN
				EXEC('
				INSERT INTO SFE_TOOL_USAGE (GT_USAGE_SN, MODULE_SN, MODULE, TOOL_NUM, PART_NUMBER,
											BUSINESS_UNIT, WORK_ORDER, OPERATION_CODE, STEP_ORDER,
											STEP_ORDER_SUB, WHO_MODIFIED, DATE_MODIFIED)
											SELECT gmu.GT_USAGE_SN, gwoos.STEP_SN, ''SFE'', gmu.TOOL_NUM,
											gmu.PART_NUMBER, gmu.BUSINESS_UNIT, gmu.WORK_ORDER, gmu.OPERATION,
											gmu.STEP_ORDER, gmu.STEP_ORDER_SUB, gmu.LOGINID, gmu.DATE_USED
											FROM GT_MASTER_USAGE gmu INNER JOIN  G_WORK_ORDER_OPERATION_STEPS gwoos
											ON gmu.WORK_ORDER = gwoos.WORK_ORDER
											AND gmu.OPERATION = gwoos.OPERATION_CODE
											AND gmu.STEP_ORDER = gwoos.STEP_ORDER
											AND gmu.STEP_ORDER_SUB = gwoos.STEP_ORDER_SUB
											AND gmu.BUSINESS_UNIT = gwoos.BUSINESS_UNIT
											WHERE gmu.MODULE = ''SN''
											AND gwoos.LAUNCH_EXTERNAL_TYPE = ''N''
											AND gwoos.OPERATION_STATUS IN (''W'', ''S'')
											AND gwoos.ROUTE_REV = ( SELECT MAX(gwoos1.ROUTE_REV)
											FROM G_WORK_ORDER_OPERATION_STEPS gwoos1
											WHERE gwoos1.WORK_ORDER = gwoos.WORK_ORDER
											AND gwoos1.OPERATION_CODE = gwoos.OPERATION_CODE
											AND gwoos1.STEP_ORDER = gwoos.STEP_ORDER
											AND gwoos1.STEP_ORDER_SUB = gwoos.STEP_ORDER_SUB
											AND gwoos1.BUSINESS_UNIT = gwoos.BUSINESS_UNIT)
				');

				-- If INSERT is successful, proceed with DELETE
				EXEC('
				DELETE GT_MASTER_USAGE
				FROM GT_MASTER_USAGE gmu INNER JOIN  G_WORK_ORDER_OPERATION_STEPS gwoos
				ON gmu.WORK_ORDER = gwoos.WORK_ORDER
				AND gmu.OPERATION = gwoos.OPERATION_CODE
				AND gmu.STEP_ORDER = gwoos.STEP_ORDER
				AND gmu.STEP_ORDER_SUB = gwoos.STEP_ORDER_SUB
				AND gmu.BUSINESS_UNIT = gwoos.BUSINESS_UNIT
				WHERE gmu.MODULE = ''SN''
				AND gwoos.LAUNCH_EXTERNAL_TYPE = ''N''
				AND gwoos.OPERATION_STATUS IN (''W'', ''S'')
				AND gwoos.ROUTE_REV = ( SELECT MAX(gwoos1.ROUTE_REV)
				FROM G_WORK_ORDER_OPERATION_STEPS gwoos1
				WHERE gwoos1.WORK_ORDER = gwoos.WORK_ORDER
				AND gwoos1.OPERATION_CODE = gwoos.OPERATION_CODE
				AND gwoos1.STEP_ORDER = gwoos.STEP_ORDER
				AND gwoos1.STEP_ORDER_SUB = gwoos.STEP_ORDER_SUB
				AND gwoos1.BUSINESS_UNIT = gwoos.BUSINESS_UNIT)
				');
			END


            -- Insert max GT_USAGE_SN for each BUSINESS_UNIT into Z_NEXT_ID
            IF CURSOR_STATUS('global', 'bu_cursor') >= 0
            BEGIN
                CLOSE bu_cursor;
                DEALLOCATE bu_cursor;
            END;

            DECLARE bu_cursor CURSOR FOR
            Select DISTINCT BUSINESS_UNIT FROM G_BUSINESS_UNIT;

            OPEN bu_cursor;
            FETCH NEXT FROM bu_cursor INTO @bu;

            WHILE @@FETCH_STATUS = 0
            BEGIN
                -- Get the maximum GT_USAGE_SN for the current BU or 1 if there are no rows
                SELECT @max_id = COALESCE(MAX(GT_USAGE_SN) + 1, 1) 
                FROM SFE_TOOL_USAGE 
                WHERE BUSINESS_UNIT = @bu;
                -- Check if the record exists in Z_NEXT_ID
                IF EXISTS (SELECT 1 FROM Z_NEXT_ID WHERE table_name = 'SFE_TOOL_USAGE' AND field_name = 'GT_USAGE_SN' AND business_unit = @bu)
                BEGIN
                    -- Delete the existing record
                    DELETE FROM Z_NEXT_ID WHERE table_name = 'SFE_TOOL_USAGE' AND field_name = 'GT_USAGE_SN' AND business_unit = @bu;
                END

                -- Insert the max value into Z_NEXT_ID table
                INSERT INTO Z_NEXT_ID (table_name, field_name, next_id, business_unit) VALUES ('SFE_TOOL_USAGE', 'GT_USAGE_SN', @max_id, @bu);

                FETCH NEXT FROM bu_cursor INTO @bu;
            END;
            CLOSE bu_cursor;
            DEALLOCATE bu_cursor;
            SET @allDone = 1;
            COMMIT TRANSACTION;
        END TRY
        BEGIN CATCH
            SET @allDone = 0;
            ROLLBACK TRANSACTION;
            PRINT 'Error: ' + ERROR_MESSAGE();
        END CATCH
    END;
    IF @allDone > 0
        execute update_end_step @p_update_filename = @filename;
END;
go