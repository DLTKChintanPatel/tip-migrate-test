/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 10/14/2022
   versions: 10.0.0.17
      issue: TWJ-6421
       desc: Populate "Process Code", "Part Group", "Commodity Code" and Update Criteria Type for existing record in AM_RESULT and AM_RESULT_HIST table.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  AmResultPk NUMBER;
  CritCode  varchar2(20, char);
  CritType   varchar2(10, char);
  BusinessUnit varchar2(3, char);
  ProcessCount NUMBER;
  ProcessCode varchar2(20, char);
  CommodityCount NUMBER;
  CommCode varchar2(81, char);
  PartGroupCount NUMBER;
  PartGroup varchar2(20, char);
  AuditTypeCount NUMBER;
  Counter NUMBER;
  ParentBu varchar2(3, char);
  CriteriaType varchar2(10, char);
  MaxRevHist NUMBER;
  MaxRev NUMBER;
  CriteCount NUMBER;
  CopyAmsn NUMBER;
  CriteCountAT NUMBER;
  CriteCountPROC NUMBER;
  CriteCountCOM NUMBER;
  CriteCountPG NUMBER;
  AuditType varchar2(10, char);
  

  CURSOR AmResultCursor is 
  SELECT AM_RESULT_PK, CRIT_CODE, CRIT_TYPE, BUSINESS_UNIT, AMSN  FROM AM_RESULT;
  
BEGIN
  filename := 'o221014b';
  res := update_begin_step(filename, '10.0.0.17');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------
	 
       Counter := 0;
       
	   OPEN AmResultCursor; 
	   LOOP 
	   FETCH AmResultCursor into AmResultPk, CritCode, CritType, BusinessUnit, CopyAmsn;
		  EXIT WHEN AmResultCursor%notfound;    
			BEGIN
			Counter := 0;
			select MAX(BUSINESS_UNIT_REV) INTO MaxRev from G_BUSINESS_UNIT where BUSINESS_UNIT = BusinessUnit;
			select PARENT_BU INTO ParentBu from G_BUSINESS_UNIT where BUSINESS_UNIT = BusinessUnit and BUSINESS_UNIT_REV = MaxRev;
			
			select count(*) into CriteCountPROC from AM_AUDIT_TO_PROC  where AMSN = CopyAmsn AND BUSINESS_UNIT = BusinessUnit
				                      AND PROCESS_CODE IN ( SELECT PROCESS_CODE from AM_PROCESS_TO_CRIT  WHERE BUSINESS_UNIT = BusinessUnit AND CRIT_CODE = CritCode );
			IF CriteCountPROC > 0 THEN
				select Count(*) INTO processCount from AM_PROCESS_TO_CRIT where CRIT_CODE = CritCode and BUSINESS_UNIT IN (BusinessUnit, ParentBu);
				 
				IF processCount > 1 THEN
					UPDATE AM_RESULT SET PROCESS_CODE = 'MULTIPLE'
					WHERE AM_RESULT_PK = AmResultPk AND BUSINESS_UNIT = BusinessUnit;
					Counter := Counter + 1;
				ELSIF processCount = 1 THEN
					select PROCESS_CODE INTO processCode from AM_PROCESS_TO_CRIT where CRIT_CODE = CritCode and BUSINESS_UNIT IN (BusinessUnit, ParentBu);
					UPDATE AM_RESULT SET PROCESS_CODE = processCode
					WHERE AM_RESULT_PK = AmResultPk AND BUSINESS_UNIT = BusinessUnit;
					Counter := Counter + 1;
				END IF;
			ELSE
				UPDATE AM_RESULT SET PROCESS_CODE = NULL
				WHERE AM_RESULT_PK = AmResultPk AND BUSINESS_UNIT = BusinessUnit;
			END IF;
			
			select count(*) into CriteCountCOM from AM_AUDIT_TO_COMM  where AMSN = CopyAmsn AND BUSINESS_UNIT = BusinessUnit
				                      AND COMM_REF_NUM IN ( SELECT COMM_REF_NUM from AM_COMM_TO_CRIT  WHERE BUSINESS_UNIT = BusinessUnit AND CRIT_CODE = CritCode );
			IF CriteCountCOM > 0 THEN
				Select Count(*) INTO CommodityCount from AM_COMM_TO_CRIT where CRIT_CODE = CritCode and BUSINESS_UNIT IN (BusinessUnit, ParentBu);
				IF CommodityCount > 1 THEN
					UPDATE AM_RESULT SET COMM_CODE = 'MULTIPLE'
					WHERE AM_RESULT_PK = AmResultPk AND BUSINESS_UNIT = BusinessUnit;
					Counter := Counter + 1;
				ELSIF CommodityCount = 1 THEN
					select COMM_REF_NUM INTO CommCode from AM_COMM_TO_CRIT where CRIT_CODE = CritCode and BUSINESS_UNIT IN (BusinessUnit, ParentBu);
					UPDATE AM_RESULT SET COMM_CODE = CommCode
					WHERE AM_RESULT_PK = AmResultPk AND BUSINESS_UNIT = BusinessUnit;
					Counter := Counter + 1;
				END IF;
			ELSE
				UPDATE AM_RESULT SET COMM_CODE = NULL
				WHERE AM_RESULT_PK = AmResultPk AND BUSINESS_UNIT = BusinessUnit;
			END IF;
			
			select count(*) into CriteCountPG from AM_AUDIT_TO_PGRP  where AMSN = CopyAmsn AND BUSINESS_UNIT = BusinessUnit
				                      AND PART_GROUP IN ( SELECT PART_GROUP from AM_PGRP_TO_CRIT  WHERE BUSINESS_UNIT = BusinessUnit AND CRIT_CODE = CritCode );
			IF CriteCountPG > 0  THEN
				select Count(*) INTO PartGroupCount from AM_PGRP_TO_CRIT where CRIT_CODE = CritCode and BUSINESS_UNIT IN (BusinessUnit, ParentBu);
				 IF PartGroupCount > 1 THEN
					UPDATE AM_RESULT SET PART_GROUP = 'MULTIPLE'
					WHERE AM_RESULT_PK = AmResultPk AND BUSINESS_UNIT = BusinessUnit;
					Counter := Counter + 1;
				ELSIF PartGroupCount = 1 THEN
					select PART_GROUP INTO PartGroup from AM_PGRP_TO_CRIT where CRIT_CODE = CritCode and BUSINESS_UNIT IN (BusinessUnit, ParentBu);
					UPDATE AM_RESULT SET PART_GROUP = PartGroup
					WHERE AM_RESULT_PK = AmResultPk AND BUSINESS_UNIT = BusinessUnit;
					Counter := Counter + 1;
				END IF;
			ELSE
			UPDATE AM_RESULT SET PART_GROUP = NULL
					WHERE AM_RESULT_PK = AmResultPk AND BUSINESS_UNIT = BusinessUnit;
			END IF;
			 
			 
			IF CritType = 'Specific' THEN
				UPDATE AM_RESULT SET CRIT_TYPE = 'S'
				WHERE AM_RESULT_PK = AmResultPk AND BUSINESS_UNIT = BusinessUnit;
			END IF; 
			  
			IF CritType = 'Inserted' THEN
				UPDATE AM_RESULT SET CRIT_TYPE = 'I'
				WHERE AM_RESULT_PK = AmResultPk AND BUSINESS_UNIT = BusinessUnit;
			END IF;
			select AUDIT_TYPE into AuditType from AM_RECORD where AMSN = CopyAmsn AND BUSINESS_UNIT = BusinessUnit;
			SELECT Count(*) into CriteCountAT from AM_AUDIT_TO_CRIT  WHERE BUSINESS_UNIT = BusinessUnit AND CRIT_CODE = CritCode AND AUDIT_TYPE_CODE = AuditType;
			IF CriteCountAT > 0 THEN
				select Count(*) INTO AuditTypeCount from AM_AUDIT_TO_CRIT where CRIT_CODE = CritCode and BUSINESS_UNIT IN (BusinessUnit, ParentBu);
				IF AuditTypeCount > 0 THEN
					Counter := Counter + 1;
				END IF;
			END IF;
			
			IF Counter > 1 OR (CriteCountAT > 0 AND AuditTypeCount > 1) THEN
			    UPDATE AM_RESULT SET CRIT_TYPE = 'M'
				WHERE AM_RESULT_PK = AmResultPk AND BUSINESS_UNIT = BusinessUnit;
			ELSIF CriteCountAT > 0 AND AuditTypeCount > 0 THEN
				UPDATE AM_RESULT SET CRIT_TYPE = 'A'
				WHERE AM_RESULT_PK = AmResultPk AND BUSINESS_UNIT = BusinessUnit;
			ELSIF CriteCountPROC > 0 AND processCount > 0 THEN
				UPDATE AM_RESULT SET CRIT_TYPE = 'P'
				WHERE AM_RESULT_PK = AmResultPk AND BUSINESS_UNIT = BusinessUnit;
			ELSIF CriteCountCOM > 0 AND CommodityCount > 0 THEN
			    UPDATE AM_RESULT SET CRIT_TYPE = 'C'
				WHERE AM_RESULT_PK = AmResultPk AND BUSINESS_UNIT = BusinessUnit;
			ELSIF CriteCountPG > 0 AND PartGroupCount > 0 THEN
				UPDATE AM_RESULT SET CRIT_TYPE = 'G'
				WHERE AM_RESULT_PK = AmResultPk AND BUSINESS_UNIT = BusinessUnit;
			END IF;
			
			select  PROCESS_CODE, PART_GROUP, COMM_CODE, CRIT_TYPE INTO processCode,  PartGroup,  CommCode, CriteriaType
				from AM_RESULT 
				where AM_RESULT_PK = AmResultPk;
			
			select max(REVISION) INTO MaxRevHist from AM_RESULT_HIST where AM_RESULT_PK = AmResultPk;
			
			IF MaxRevHist > -1 THEN 
				UPDATE AM_RESULT_HIST SET PROCESS_CODE = processCode, PART_GROUP = PartGroup, COMM_CODE = CommCode, CRIT_TYPE = CriteriaType
				WHERE AM_RESULT_PK = AmResultPk AND REVISION = MaxRevHist;
			END IF;
			
			
			END;
	   END LOOP; 
	   CLOSE AmResultCursor; 
        

	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;
	  
    end;
  End If;	 
END;

/
EXIT;