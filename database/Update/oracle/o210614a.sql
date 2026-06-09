/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Riley
       date: 06/14/2021
   versions: 10.0.0.16
      issue: TWJ-5304
       desc: CA Standard Text DM Templates not Working
*/


<<outer_block>>
DECLARE
	filename varchar(10);
	res NUMBER;
	
	BusinessUnit varchar2(3 char);
	  
	CaStdLinesPk NUMBER;

	OldAttachmentGrp NUMBER;


	OldAttachmentGrpTmp NUMBER;


	CaCritAttachPk NUMBER;

	OldMtsn NUMBER;
	Mtsn NUMBER;

	Atsn NUMBER;
	AttachmentGrp NUMBER;
	Uniquesn NUMBER;

	
	NO_DATA_FOUND EXCEPTION;
	PRAGMA EXCEPTION_INIT(NO_DATA_FOUND, 100);
   
  CURSOR MessageNumCursor is 
    SELECT DISTINCT CA_STD_LINES_PK FROM CA_STD_LINES;
    
BEGIN
  filename := 'o210614a';
  res := update_begin_step(filename, '10.0.0.16');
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
	  OPEN MessageNumCursor; 
	   LOOP 
	   FETCH MessageNumCursor into CaStdLinesPk; 
		  EXIT WHEN MessageNumCursor%notfound; 
      
		BEGIN
			SELECT BUSINESS_UNIT INTO BusinessUnit FROM CA_STD_LINES WHERE CA_STD_LINES_PK = CaStdLinesPk;
			EXCEPTION
				WHEN NO_DATA_FOUND THEN
					BusinessUnit := '';
		END;
		 
		DECLARE memo_exists number := 0;
		BEGIN
		   	BEGIN
				SELECT COUNT(*) INTO memo_exists FROM G_STANDARD_TEXT 
							WHERE G_STANDARD_TEXT.BUSINESS_UNIT = BusinessUnit 
							AND G_STANDARD_TEXT.SHORT_DESC = (SELECT CA_STD_LINES.MESSAGENUM FROM CA_STD_LINES WHERE CA_STD_LINES.CA_STD_LINES_PK = CaStdLinesPk); 
				EXCEPTION
					WHEN NO_DATA_FOUND THEN
						memo_exists := 0;
			END;  	
		    IF (memo_exists = 0) THEN	
			OldMtsn := 0;
			Atsn := 0;
			AttachmentGrp := 0;
			Uniquesn := 0;
				BEGIN
					SELECT ATTACHMENT_GRP INTO OldAttachmentGrp FROM CA_STD_LINES WHERE CA_STD_LINES_PK = CaStdLinesPk;
					EXCEPTION
						WHEN NO_DATA_FOUND THEN
							OldAttachmentGrp := 0;
				END;
				BEGIN
					SELECT ATTACHMENT_GRP_TEMPLATE INTO OldAttachmentGrpTmp FROM CA_STD_LINES WHERE CA_STD_LINES_PK = CaStdLinesPk;
					EXCEPTION
						WHEN NO_DATA_FOUND THEN
							OldAttachmentGrpTmp := 0;
				END;
				BEGIN
					SELECT STAND_MESS_MTSN INTO OldMtsn FROM CA_STD_LINES WHERE CA_STD_LINES_PK = CaStdLinesPk;
					EXCEPTION
						WHEN NO_DATA_FOUND THEN
							OldMtsn := 0;
				END;
				
				dbms_output.put_line(concat('ATTACHMENT_GRP ', CaStdLinesPk));
				IF (OldAttachmentGrp > 0 OR OldAttachmentGrpTmp > 0) THEN
					BEGIN
						-- Bug 2690104: seed with GREATEST(Z_NEXT_ID, MAX(AT_SN)) so we never collide with rows beyond the stale counter.
						SELECT GREATEST(NEXT_ID, NVL((SELECT MAX(AT_SN) FROM G_CRIT_ATTACH WHERE BUSINESS_UNIT = BusinessUnit), 0))
						INTO Atsn FROM Z_NEXT_ID WHERE BUSINESS_UNIT = BusinessUnit AND TABLE_NAME = 'G_CRIT_ATTACH' AND FIELD_NAME = 'ATTACHMENT';
						EXCEPTION
							WHEN NO_DATA_FOUND THEN
								SELECT NVL(MAX(AT_SN), 0) INTO Atsn FROM G_CRIT_ATTACH WHERE BUSINESS_UNIT = BusinessUnit;
					END;
					BEGIN
						-- Bug 2690104: seed with GREATEST(Z_NEXT_ID, MAX(ATTACHMENT_GRP)) so we never collide with groups beyond the stale counter.
						SELECT GREATEST(NEXT_ID, NVL((SELECT MAX(ATTACHMENT_GRP) FROM G_GRP_TO_ATTACH WHERE BUSINESS_UNIT = BusinessUnit), 0))
						INTO AttachmentGrp FROM Z_NEXT_ID WHERE BUSINESS_UNIT = BusinessUnit AND TABLE_NAME = 'G_GRP_TO_ATTACH' AND FIELD_NAME = 'ATTACHMENT_GRP';
						EXCEPTION
							WHEN NO_DATA_FOUND THEN
								SELECT NVL(MAX(ATTACHMENT_GRP), 0) INTO AttachmentGrp FROM G_GRP_TO_ATTACH WHERE BUSINESS_UNIT = BusinessUnit;
					END;
					AttachmentGrp := AttachmentGrp + 1;
				END IF;
				
				IF (OldAttachmentGrp > 0) THEN
          Declare
					CURSOR OldAttachmentGrpCursor is 
					Select DISTINCT CA_CRIT_ATTACH_PK FROM CA_CRIT_ATTACH WHERE BUSINESS_UNIT = BusinessUnit AND AT_SN IN
					(SELECT CA_GRP_TO_ATTACH.AT_SN FROM CA_GRP_TO_ATTACH WHERE CA_GRP_TO_ATTACH.BUSINESS_UNIT = BusinessUnit AND CA_GRP_TO_ATTACH.ATTACHMENT_GRP = OldAttachmentGrp);  
          BEGIN
            OPEN OldAttachmentGrpCursor; 
               LOOP 
               FETCH OldAttachmentGrpCursor into CaCritAttachPk; 
                EXIT WHEN OldAttachmentGrpCursor%notfound;  
                
              Atsn := Atsn + 1;
              INSERT INTO G_CRIT_ATTACH ( G_CRIT_ATTACH.AT_SN, G_CRIT_ATTACH.AT_REV, G_CRIT_ATTACH.ATTACHMENT, G_CRIT_ATTACH.BUSINESS_UNIT, G_CRIT_ATTACH.DMSN, 
              G_CRIT_ATTACH.DMSN_BUSINESS_UNIT, G_CRIT_ATTACH.DOC_REV, G_CRIT_ATTACH.DOC_VIEWED, G_CRIT_ATTACH.FILENAME, G_CRIT_ATTACH.PAGE, G_CRIT_ATTACH.PROPRIETARY, 
              G_CRIT_ATTACH.STORE_FILE, G_CRIT_ATTACH.STORE_DOC)
              SELECT Atsn, CA_CRIT_ATTACH.AT_REV, CA_CRIT_ATTACH.ATTACHMENT, CA_CRIT_ATTACH.BUSINESS_UNIT, CA_CRIT_ATTACH.DMSN, CA_CRIT_ATTACH.DMSN_BUSINESS_UNIT, 
              CA_CRIT_ATTACH.DOC_REV, CA_CRIT_ATTACH.DOC_VIEWED, CA_CRIT_ATTACH.FILENAME, CA_CRIT_ATTACH.PAGE, CA_CRIT_ATTACH.PROPRIETARY, CA_CRIT_ATTACH.STORE_FILE, CA_CRIT_ATTACH.STORE_DOC
              FROM CA_CRIT_ATTACH
              WHERE CA_CRIT_ATTACH.BUSINESS_UNIT = BusinessUnit
              AND CA_CRIT_ATTACH.CA_CRIT_ATTACH_PK = CaCritAttachPk;
              
              INSERT INTO G_GRP_TO_ATTACH ( G_GRP_TO_ATTACH.ATTACHMENT_GRP, G_GRP_TO_ATTACH.AT_SN, G_GRP_TO_ATTACH.AT_REV, G_GRP_TO_ATTACH.R_STATUS, G_GRP_TO_ATTACH.BUSINESS_UNIT)
              VALUES( AttachmentGrp, Atsn, 0, 'A', BusinessUnit);
                        
              END LOOP; 
              CLOSE OldAttachmentGrpCursor; 
            END;  
				END IF;
				
				IF (OldAttachmentGrpTmp > 0) THEN
					DECLARE   
          CURSOR OldAttachmentGrpTmpCursor is 
                  Select DISTINCT CA_CRIT_ATTACH_PK FROM CA_CRIT_ATTACH WHERE BUSINESS_UNIT = BusinessUnit AND AT_SN IN
                  (SELECT CA_GRP_TO_ATTACH.AT_SN FROM CA_GRP_TO_ATTACH WHERE CA_GRP_TO_ATTACH.BUSINESS_UNIT = BusinessUnit AND CA_GRP_TO_ATTACH.ATTACHMENT_GRP = OldAttachmentGrpTmp);  
          BEGIN        
            OPEN OldAttachmentGrpTmpCursor; 
               LOOP 
               FETCH OldAttachmentGrpTmpCursor into CaCritAttachPk; 
                EXIT WHEN OldAttachmentGrpTmpCursor%notfound;  
                
              Atsn := Atsn + 1;
              INSERT INTO G_CRIT_ATTACH ( G_CRIT_ATTACH.AT_SN, G_CRIT_ATTACH.AT_REV, G_CRIT_ATTACH.ATTACHMENT, G_CRIT_ATTACH.BUSINESS_UNIT, G_CRIT_ATTACH.DMSN, 
              G_CRIT_ATTACH.DMSN_BUSINESS_UNIT, G_CRIT_ATTACH.DOC_REV, G_CRIT_ATTACH.DOC_VIEWED, G_CRIT_ATTACH.FILENAME, G_CRIT_ATTACH.PAGE, G_CRIT_ATTACH.PROPRIETARY, 
              G_CRIT_ATTACH.STORE_FILE, G_CRIT_ATTACH.STORE_DOC)
              SELECT Atsn, CA_CRIT_ATTACH.AT_REV, CA_CRIT_ATTACH.ATTACHMENT, CA_CRIT_ATTACH.BUSINESS_UNIT, CA_CRIT_ATTACH.DMSN, CA_CRIT_ATTACH.DMSN_BUSINESS_UNIT, 
              CA_CRIT_ATTACH.DOC_REV, CA_CRIT_ATTACH.DOC_VIEWED, CA_CRIT_ATTACH.FILENAME, CA_CRIT_ATTACH.PAGE, CA_CRIT_ATTACH.PROPRIETARY, CA_CRIT_ATTACH.STORE_FILE, CA_CRIT_ATTACH.STORE_DOC
              FROM CA_CRIT_ATTACH
              WHERE CA_CRIT_ATTACH.BUSINESS_UNIT = BusinessUnit
              AND CA_CRIT_ATTACH.CA_CRIT_ATTACH_PK = CaCritAttachPk;
              
              INSERT INTO G_GRP_TO_ATTACH ( G_GRP_TO_ATTACH.ATTACHMENT_GRP, G_GRP_TO_ATTACH.AT_SN, G_GRP_TO_ATTACH.AT_REV, G_GRP_TO_ATTACH.R_STATUS, G_GRP_TO_ATTACH.BUSINESS_UNIT)
              VALUES( AttachmentGrp, Atsn, 0, 'A', BusinessUnit);
                        
              END LOOP; 
              CLOSE OldAttachmentGrpTmpCursor; 
            END;  
				END IF;
				
				IF (OldMtsn > 0) THEN
					BEGIN
						-- Bug 2690104: seed with GREATEST(Z_NEXT_ID, MAX(MTSN)) so we never collide with G_MEMO_TEXT001 unique constraint.
						SELECT GREATEST(NEXT_ID, NVL((SELECT MAX(MTSN) FROM G_MEMO_TEXT WHERE BUSINESS_UNIT = BusinessUnit), 0))
						INTO Mtsn FROM Z_NEXT_ID WHERE BUSINESS_UNIT = BusinessUnit AND TABLE_NAME = 'G_MEMO_TEXT' AND FIELD_NAME = 'MTSN';
						EXCEPTION
							WHEN NO_DATA_FOUND THEN
								SELECT NVL(MAX(MTSN), -1) INTO Mtsn FROM G_MEMO_TEXT WHERE BUSINESS_UNIT = BusinessUnit;
					END;
					Mtsn := Mtsn + 1;
					-- Bug 2690104: legacy DBs without CA_MEMO_TEXT001 can have duplicate (MTSN, BU) rows;
					-- ROWNUM = 1 ensures only one row is inserted so G_MEMO_TEXT001 is never violated by the SELECT itself.
					INSERT INTO G_MEMO_TEXT (G_MEMO_TEXT.BUSINESS_UNIT, G_MEMO_TEXT.MEMO_TEXT, G_MEMO_TEXT.MTSN, G_MEMO_TEXT.R_STATUS)
					SELECT BusinessUnit, CA_MEMO_TEXT.MEMO_TEXT, outer_block.Mtsn, CA_MEMO_TEXT.R_STATUS
					FROM CA_MEMO_TEXT WHERE CA_MEMO_TEXT.BUSINESS_UNIT = BusinessUnit AND CA_MEMO_TEXT.MTSN = OldMtsn AND ROWNUM = 1;
				END IF;
				
				BEGIN
					-- Bug 2690104: seed with GREATEST(Z_NEXT_ID, MAX(UNIQUESN)) so we never collide with rows beyond the stale counter.
					SELECT GREATEST(NEXT_ID, NVL((SELECT MAX(UNIQUESN) FROM G_STANDARD_TEXT WHERE BUSINESS_UNIT = BusinessUnit), 0))
					INTO Uniquesn FROM Z_NEXT_ID WHERE BUSINESS_UNIT = BusinessUnit AND TABLE_NAME = 'G_STANDARD_TEXT' AND FIELD_NAME = 'UNIQUESN';
					EXCEPTION
						WHEN NO_DATA_FOUND THEN
							SELECT NVL(MAX(UNIQUESN), 0) INTO Uniquesn FROM G_STANDARD_TEXT WHERE BUSINESS_UNIT = BusinessUnit;
				END;
				Uniquesn := Uniquesn + 1;
			
				INSERT INTO G_STANDARD_TEXT (G_STANDARD_TEXT.APPLIES_TO_AM_CRITERIA, G_STANDARD_TEXT.APPLIES_TO_AM_RESULT, G_STANDARD_TEXT.APPLIES_TO_CA_CAUSE,
				G_STANDARD_TEXT.APPLIES_TO_CA_DISCREPANCY, G_STANDARD_TEXT.APPLIES_TO_CA_FOLLOWUP, G_STANDARD_TEXT.APPLIES_TO_CH_CAUSE, 
				G_STANDARD_TEXT.APPLIES_TO_CH_CLOSE, G_STANDARD_TEXT.APPLIES_TO_CH_COMPLAINT, G_STANDARD_TEXT.APPLIES_TO_CH_EVAL,
				G_STANDARD_TEXT.APPLIES_TO_CH_PRODUCT, G_STANDARD_TEXT.APPLIES_TO_GT_CRITERIA, G_STANDARD_TEXT.APPLIES_TO_GT_RESULT, G_STANDARD_TEXT.APPLIES_TO_IP_CRITERIA, 
				G_STANDARD_TEXT.APPLIES_TO_IP_FAI_SCOPE, G_STANDARD_TEXT.APPLIES_TO_IP_RESULT, G_STANDARD_TEXT.APPLIES_TO_RI_CRITERIA, G_STANDARD_TEXT.APPLIES_TO_RI_RESULT, 
				G_STANDARD_TEXT.APPLIES_TO_SN_TEST_INSP, G_STANDARD_TEXT.ATTACHMENT_GRP, G_STANDARD_TEXT.ATTACHMENT_GRP_TEMPLATE, G_STANDARD_TEXT.BUSINESS_UNIT, 
				G_STANDARD_TEXT.DATE_MODIFIED, G_STANDARD_TEXT.R_STATUS, G_STANDARD_TEXT.SHORT_DESC, G_STANDARD_TEXT.STANDARD_TEXT_MTSN, G_STANDARD_TEXT.UNIQUESN, 
				G_STANDARD_TEXT.WHO_MODIFIED)
				SELECT 'F', 'F', 'T', 'T', 'T', 'F','F', 'F', 'F', 'F', 'F', 'F', 'F', 'F', 'F', 'F', 'F', 'F', AttachmentGrp, 0, BusinessUnit, SYSDATE, 
				CA_STD_LINES.R_STATUS, CA_STD_LINES.MESSAGENUM , Mtsn, Uniquesn, 'system'
				FROM CA_STD_LINES WHERE CA_STD_LINES.BUSINESS_UNIT = BusinessUnit AND CA_STD_LINES.CA_STD_LINES_PK = CaStdLinesPk;
				dbms_output.put_line(concat('Atsn ', Mtsn));
        IF (OldAttachmentGrp > 0 OR OldAttachmentGrpTmp > 0) THEN
          UPDATE Z_NEXT_ID SET NEXT_ID = Atsn WHERE BUSINESS_UNIT = BusinessUnit AND TABLE_NAME = 'G_CRIT_ATTACH' AND FIELD_NAME = 'ATTACHMENT';
          UPDATE Z_NEXT_ID SET NEXT_ID = AttachmentGrp WHERE BUSINESS_UNIT = BusinessUnit AND TABLE_NAME = 'G_GRP_TO_ATTACH' AND FIELD_NAME = 'ATTACHMENT_GRP';
        END IF;  
				UPDATE Z_NEXT_ID SET NEXT_ID = Uniquesn WHERE BUSINESS_UNIT = BusinessUnit AND TABLE_NAME = 'G_STANDARD_TEXT' AND FIELD_NAME = 'UNIQUESN';
        IF (Mtsn > 0) THEN
          UPDATE Z_NEXT_ID SET NEXT_ID = Mtsn WHERE BUSINESS_UNIT = BusinessUnit AND TABLE_NAME = 'G_MEMO_TEXT' AND FIELD_NAME = 'MTSN';
        END IF;  
				
		 	END IF;
		END;
	
	   END LOOP; 
	   CLOSE MessageNumCursor; 
	  
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
	  commit;
	  
    end;
  End If;	 
END outer_block;
/

Exit;