/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 08/26/2024
   versions: 10.19
      issue: 1945640
       desc: Insert records into DM_AGING table for existing DM Records with DM_STATUS 'OBS'.
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  PreviousDmDocumentHistStatus VARCHAR2(3);
  DmDocumentHistPk NUMBER(10,0);
  DmsnHIST NUMBER(10,0);
  DateModified DATE;
  WhoModified VARCHAR2(8);
  DeptNumber VARCHAR2(20);
  WhoResp VARCHAR2(10);
  BusinessUnit VARCHAR2(3);
  DocRev VARCHAR2(5);
  PrevActionDate DATE;
  AfterActionDate DATE;
  DmAgingPk NUMBER(10,0);
  RowExists NUMBER;
  ObsRecordAlreadyExists NUMBER;
  
  CURSOR DmDocumentHistCursor IS 
	 SELECT DM_DOCUMENT_HIST_PK, DMSN, DATE_MODIFIED, WHO_MODIFIED, DEPT_NUMBER, WHO_RESP, BUSINESS_UNIT, DOC_REV FROM DM_DOCUMENT_HIST WHERE DM_STATUS = 'OBS' ORDER BY DM_DOCUMENT_HIST_PK;  
	
BEGIN
  filename := 'o240826a';
  res := update_begin_step(filename, '10.19');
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
	  
	  OPEN DmDocumentHistCursor; 
	   LOOP 
	   FETCH DmDocumentHistCursor into DmDocumentHistPk, DmsnHIST, DateModified, WhoModified, DeptNumber, WhoResp, BusinessUnit, DocRev; 
		  EXIT WHEN DmDocumentHistCursor%notfound;    
		
		BEGIN
		    SELECT DM_STATUS INTO PreviousDmDocumentHistStatus FROM DM_DOCUMENT_HIST WHERE DM_DOCUMENT_HIST_PK < DmDocumentHistPk AND DMSN = DmsnHIST AND BUSINESS_UNIT = BusinessUnit ORDER BY DM_DOCUMENT_HIST_PK DESC FETCH FIRST ROW ONLY;
		   
		    ObsRecordAlreadyExists := 0;
			SELECT COUNT(*) INTO ObsRecordAlreadyExists FROM DM_AGING WHERE DMSN = DmsnHIST AND ACTION_DATE = DateModified AND BUSINESS_UNIT = BusinessUnit AND ACTION_BY = WhoModified AND AFTER_RESP = WhoResp 
																			AND BEFORE_STAT = PreviousDmDocumentHistStatus AND AFTER_STAT = 'OBS' AND DOC_REV = DocRev;
				
				IF (PreviousDmDocumentHistStatus != 'OBS' AND ObsRecordAlreadyExists = 0) THEN
				
					SELECT ACTION_DATE INTO PrevActionDate FROM DM_AGING WHERE ACTION_DATE < DateModified AND DMSN = DmsnHIST AND BUSINESS_UNIT = BusinessUnit ORDER BY ACTION_DATE DESC FETCH FIRST ROW ONLY;
					
					
				  	INSERT INTO DM_AGING (ACTION_BY, ACTION_DATE, AFTER_DEPT, AFTER_RESP, AFTER_STAT, AGING_MTSN, ATTACHMENT_GRP, BEFORE_STAT, BUSINESS_UNIT, DELAY_MIN, DMSN, DOC_REV, PREV_ACTION_DATE)
								VALUES (WhoModified, DateModified, DeptNumber, WhoResp, 'OBS', 0, NULL, PreviousDmDocumentHistStatus, BusinessUnit, ((DateModified - PrevActionDate) * 24 * 60), DmsnHIST, DocRev, PrevActionDate);
					
					
					RowExists := 0;
					
					SELECT COUNT(*) INTO RowExists FROM DM_AGING WHERE ACTION_DATE > DateModified AND DMSN = DmsnHIST AND BUSINESS_UNIT = BusinessUnit;
					
					IF (RowExists > 0) THEN
						
						SELECT DM_AGING_PK INTO DmAgingPk FROM DM_AGING WHERE ACTION_DATE > DateModified AND DMSN = DmsnHIST AND BUSINESS_UNIT = BusinessUnit ORDER BY ACTION_DATE ASC FETCH FIRST ROW ONLY;		
						
						UPDATE DM_AGING SET DELAY_MIN = ((ACTION_DATE - DateModified) * 24 * 60), PREV_ACTION_DATE = DateModified WHERE DM_AGING_PK = DmAgingPk;
						
					END IF;
			 
				END IF;
		END;
		
	   END LOOP; 
	   CLOSE DmDocumentHistCursor; 
	  
	  	  
		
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