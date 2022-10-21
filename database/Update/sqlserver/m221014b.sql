/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 10/14/2022
   versions: 10.0.0.17
      issue: TWJ-6421
       desc: Populate "Process Code", "Part Group", "Commodity Code" and Update Criteria Type for existing record in AM_RESULT and AM_RESULT_HIST table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @AmResultPk int;
DECLARE @CritCode  NVARCHAR(20);
DECLARE @CritType   NVARCHAR(10);
DECLARE @BusinessUnit NVARCHAR(3);
DECLARE @ProcessCount int;
DECLARE @ProcessCode NVARCHAR(20);
DECLARE @CommodityCount int;
DECLARE @CommCode NVARCHAR(81);
DECLARE @PartGroupCount int;
DECLARE @PartGroup NVARCHAR(20);
DECLARE @AuditTypeCount int;
DECLARE @Counter int;
DECLARE @ParentBu NVARCHAR(3);
DECLARE @CriteriaType NVARCHAR(10);
DECLARE @MaxRevHist int 
SET @Counter = 0;
DECLARE @MaxRev int
DECLARE @CriteCount int
DECLARE @Amsn int
DECLARE @CriteCountAT int
DECLARE @CriteCountPROC int
DECLARE @CriteCountCOM int
DECLARE @CriteCountPG int
DECLARE @AuditType NVARCHAR(10);
select @filename = 'm221014b'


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
		DECLARE @AmResultCursor CURSOR;
		BEGIN
		
			SET @AmResultCursor = CURSOR FOR
			select AM_RESULT_PK, CRIT_CODE, CRIT_TYPE, BUSINESS_UNIT, AMSN FROM  AM_RESULT            

			OPEN @AmResultCursor 
			FETCH NEXT FROM @AmResultCursor 
			INTO @AmResultPk, @CritCode, @CritType, @BusinessUnit, @Amsn

			WHILE @@FETCH_STATUS = 0
			BEGIN
				BEGIN
				set @Counter = 0;
				select @MaxRev = MAX(BUSINESS_UNIT_REV)  from G_BUSINESS_UNIT where BUSINESS_UNIT = @BusinessUnit;
				select @ParentBu = PARENT_BU from G_BUSINESS_UNIT where BUSINESS_UNIT = @BusinessUnit and BUSINESS_UNIT_REV = @MaxRev;
				
				select @CriteCountPROC = count(*) from AM_AUDIT_TO_PROC  where AMSN = @Amsn AND BUSINESS_UNIT = @BusinessUnit
				                      AND PROCESS_CODE IN ( SELECT PROCESS_CODE from AM_PROCESS_TO_CRIT  WHERE BUSINESS_UNIT = @BusinessUnit AND CRIT_CODE = @CritCode );
				IF @CriteCountPROC > 0
				BEGIN
					select @processCount = Count(*) from AM_PROCESS_TO_CRIT where CRIT_CODE = @CritCode and BUSINESS_UNIT IN (@BusinessUnit, @ParentBu);
					IF  @ProcessCount > 1
					BEGIN
						UPDATE AM_RESULT SET PROCESS_CODE = 'MULTIPLE'
						WHERE AM_RESULT_PK = @AmResultPk AND BUSINESS_UNIT = @BusinessUnit;
						SET @Counter = @Counter + 1;
					END;
					ELSE IF @ProcessCount = 1
					BEGIN
						select @processCode = PROCESS_CODE from AM_PROCESS_TO_CRIT where CRIT_CODE = @CritCode and BUSINESS_UNIT IN (@BusinessUnit, @ParentBu);
						UPDATE AM_RESULT SET PROCESS_CODE = @processCode
						WHERE AM_RESULT_PK = @AmResultPk AND BUSINESS_UNIT = @BusinessUnit;
						SET @Counter = @Counter + 1;
					END;
				END;
				ELSE 
				BEGIN
					UPDATE AM_RESULT SET PROCESS_CODE = NULL
					WHERE AM_RESULT_PK = @AmResultPk AND BUSINESS_UNIT = @BusinessUnit;
				END;
				
				select @CriteCountCOM = count(*) from AM_AUDIT_TO_COMM  where AMSN = @Amsn AND BUSINESS_UNIT = @BusinessUnit
				                      AND COMM_REF_NUM IN ( SELECT COMM_REF_NUM from AM_COMM_TO_CRIT  WHERE BUSINESS_UNIT = @BusinessUnit AND CRIT_CODE = @CritCode );
				IF @CriteCountCOM > 0
				BEGIN
					select @CommodityCount = Count(*) from AM_COMM_TO_CRIT where CRIT_CODE = @CritCode and BUSINESS_UNIT IN (@BusinessUnit, @ParentBu);
					IF  @CommodityCount > 1
					BEGIN
						UPDATE AM_RESULT SET COMM_CODE = 'MULTIPLE'
						WHERE AM_RESULT_PK = @AmResultPk AND BUSINESS_UNIT = @BusinessUnit;
						SET @Counter = @Counter + 1;
					END;
					ELSE IF @CommodityCount = 1
					BEGIN
						select @CommCode = COMM_REF_NUM from AM_COMM_TO_CRIT where CRIT_CODE = @CritCode and BUSINESS_UNIT IN (@BusinessUnit, @ParentBu);
						UPDATE AM_RESULT SET COMM_CODE = @CommCode
						WHERE AM_RESULT_PK = @AmResultPk AND BUSINESS_UNIT = @BusinessUnit;
						SET @Counter = @Counter + 1;
					END;
				END;
				ELSE 
				BEGIN
					UPDATE AM_RESULT SET COMM_CODE = NULL
					WHERE AM_RESULT_PK = @AmResultPk AND BUSINESS_UNIT = @BusinessUnit;
				END;
				
				select @CriteCountPG = count(*) from AM_AUDIT_TO_PGRP  where AMSN = @Amsn AND BUSINESS_UNIT = @BusinessUnit
				                      AND PART_GROUP IN ( SELECT PART_GROUP from AM_PGRP_TO_CRIT  WHERE BUSINESS_UNIT = @BusinessUnit AND CRIT_CODE = @CritCode );
				IF @CriteCountPG > 0
				BEGIN
					select @PartGroupCount = Count(*) from AM_PGRP_TO_CRIT where CRIT_CODE = @CritCode and BUSINESS_UNIT IN (@BusinessUnit, @ParentBu);
					IF  @PartGroupCount > 1
					BEGIN
						UPDATE AM_RESULT SET PART_GROUP = 'MULTIPLE'
						WHERE AM_RESULT_PK = @AmResultPk AND BUSINESS_UNIT = @BusinessUnit;
						SET @Counter = @Counter + 1;
					END;
					ELSE IF @PartGroupCount = 1
					BEGIN
						select @PartGroup = PART_GROUP from AM_PGRP_TO_CRIT where CRIT_CODE = @CritCode and BUSINESS_UNIT IN (@BusinessUnit, @ParentBu);
						UPDATE AM_RESULT SET PART_GROUP = @PartGroup
						WHERE AM_RESULT_PK = @AmResultPk AND BUSINESS_UNIT = @BusinessUnit;
						SET @Counter = @Counter + 1;
					END;
				END;
				ELSE 
				BEGIN
					UPDATE AM_RESULT SET PART_GROUP = NULL
					WHERE AM_RESULT_PK = @AmResultPk AND BUSINESS_UNIT = @BusinessUnit;
				END;
				 
				
				IF @CritType = 'Specific'
				BEGIN
					UPDATE AM_RESULT SET CRIT_TYPE = 'S'
					WHERE AM_RESULT_PK = @AmResultPk AND BUSINESS_UNIT = @BusinessUnit;
				END;
				
				IF @CritType = 'Inserted'
				BEGIN
					UPDATE AM_RESULT SET CRIT_TYPE = 'I'
					WHERE AM_RESULT_PK = @AmResultPk AND BUSINESS_UNIT = @BusinessUnit;
				END;
				select @AuditType =  AUDIT_TYPE from AM_RECORD where AMSN = @Amsn AND BUSINESS_UNIT = @BusinessUnit;
				SELECT @CriteCountAT = Count(*) from AM_AUDIT_TO_CRIT  WHERE BUSINESS_UNIT = @BusinessUnit AND CRIT_CODE = @CritCode AND AUDIT_TYPE_CODE = @AuditType;
				select @AuditTypeCount = Count(*) from AM_AUDIT_TO_CRIT where CRIT_CODE = @CritCode and BUSINESS_UNIT IN (@BusinessUnit, @ParentBu);
				IF @CriteCountAT > 0
				BEGIN
					IF @AuditTypeCount > 0
					BEGIN
					SET @Counter = @Counter + 1;
					END;
				END;
				IF @Counter > 1 OR (@CriteCountAT > 0 and @AuditTypeCount > 1)
				BEGIN
					UPDATE AM_RESULT SET CRIT_TYPE = 'M'
					WHERE AM_RESULT_PK = @AmResultPk AND BUSINESS_UNIT = @BusinessUnit;
				END;
			    ELSE IF @CriteCountAT > 0 and @AuditTypeCount > 0
				BEGIN
					UPDATE AM_RESULT SET CRIT_TYPE = 'A'
					WHERE AM_RESULT_PK = @AmResultPk AND BUSINESS_UNIT = @BusinessUnit;
				END;
				
				ELSE IF @CriteCountPROC > 0 and @processCount > 0
				BEGIN
					UPDATE AM_RESULT SET CRIT_TYPE = 'P'
					WHERE AM_RESULT_PK = @AmResultPk AND BUSINESS_UNIT = @BusinessUnit;
				END;
				
				ELSE IF @CriteCountCOM > 0 and @CommodityCount > 0
				BEGIN
					UPDATE AM_RESULT SET CRIT_TYPE = 'C'
					WHERE AM_RESULT_PK = @AmResultPk AND BUSINESS_UNIT = @BusinessUnit;
				END;
				
				ELSE IF @CriteCountPG > 0 and @PartGroupCount > 0
				BEGIN
					UPDATE AM_RESULT SET CRIT_TYPE = 'G'
					WHERE AM_RESULT_PK = @AmResultPk AND BUSINESS_UNIT = @BusinessUnit;
				END;
				
				select @processCode = PROCESS_CODE, @PartGroup = PART_GROUP, @CommCode = COMM_CODE, @CriteriaType = CRIT_TYPE 
				from AM_RESULT 
				where AM_RESULT_PK = @AmResultPk
				
				select @MaxRevHist = max(REVISION) from AM_RESULT_HIST where AM_RESULT_PK = @AmResultPk
				
				IF @MaxRevHist > -1 
				BEGIN
					UPDATE AM_RESULT_HIST SET PROCESS_CODE = @processCode, PART_GROUP = @PartGroup, COMM_CODE = @CommCode, CRIT_TYPE = @CriteriaType
					WHERE AM_RESULT_PK = @AmResultPk AND REVISION = @MaxRevHist;
				END;
				
				
				
				END;  	  
			 
				
			  FETCH NEXT FROM @AmResultCursor 
			  INTO @AmResultPk, @CritCode, @CritType, @BusinessUnit, @Amsn
			END; 

			CLOSE @AmResultCursor ;
			DEALLOCATE @AmResultCursor;
		END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
