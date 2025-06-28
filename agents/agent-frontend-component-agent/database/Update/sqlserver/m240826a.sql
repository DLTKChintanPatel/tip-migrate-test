/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 08/26/2024
   versions: 10.19
      issue: 1945640
       desc: Insert records into DM_AGING table for existing DM Records with DM_STATUS 'OBS'.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @PreviousDmDocumentHistStatus nvarchar(3)
DECLARE @DmDocumentHistPk int
DECLARE @Dmsn int
DECLARE @DateModified DATETIME
DECLARE @WhoModified nvarchar(8)
DECLARE @DeptNumber nvarchar(20)
DECLARE @WhoResp nvarchar(10)
DECLARE @BusinessUnit nvarchar(3)
DECLARE @DocRev nvarchar(5)
DECLARE @PrevActionDate DATETIME
DECLARE @DmAgingPk int
DECLARE @ObsRecordAlreadyExists int

select  @filename = 'm240826a'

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
	

	DECLARE @DmDocumentHistCursor CURSOR;
		
		BEGIN
			SET @DmDocumentHistCursor = CURSOR FOR
			SELECT DM_DOCUMENT_HIST_PK, DMSN, DATE_MODIFIED, WHO_MODIFIED, DEPT_NUMBER, WHO_RESP, BUSINESS_UNIT, DOC_REV FROM DM_DOCUMENT_HIST WHERE DM_STATUS = 'OBS';        

			OPEN @DmDocumentHistCursor 
			FETCH NEXT FROM @DmDocumentHistCursor 
			INTO @DmDocumentHistPk, @Dmsn, @DateModified, @WhoModified, @DeptNumber, @WhoResp, @BusinessUnit, @DocRev

			WHILE @@FETCH_STATUS = 0
			BEGIN
			
				SELECT TOP 1 @PreviousDmDocumentHistStatus = DM_STATUS FROM DM_DOCUMENT_HIST WHERE DM_DOCUMENT_HIST_PK < @DmDocumentHistPk AND DMSN = @Dmsn AND BUSINESS_UNIT = @BusinessUnit ORDER BY DM_DOCUMENT_HIST_PK DESC;
				
				SET @ObsRecordAlreadyExists = 0;
				SELECT @ObsRecordAlreadyExists = COUNT(*) FROM DM_AGING WHERE DMSN = @Dmsn AND ACTION_DATE = @DateModified AND BUSINESS_UNIT = @BusinessUnit AND ACTION_BY = @WhoModified AND AFTER_RESP = @WhoResp 
																			AND BEFORE_STAT = @PreviousDmDocumentHistStatus AND AFTER_STAT = 'OBS' AND DOC_REV = @DocRev;
				
				IF (@PreviousDmDocumentHistStatus != 'OBS' AND @ObsRecordAlreadyExists = 0)
				BEGIN
				
					SELECT TOP 1 @PrevActionDate = ACTION_DATE FROM DM_AGING WHERE ACTION_DATE < @DateModified AND DMSN = @Dmsn AND BUSINESS_UNIT = @BusinessUnit ORDER BY ACTION_DATE DESC;
					
				
				  	INSERT INTO DM_AGING (ACTION_BY, ACTION_DATE, AFTER_DEPT, AFTER_RESP, AFTER_STAT, AGING_MTSN, ATTACHMENT_GRP, BEFORE_STAT, BUSINESS_UNIT, DELAY_MIN, DMSN, DOC_REV, PREV_ACTION_DATE)
								VALUES (@WhoModified, @DateModified, @DeptNumber, @WhoResp, 'OBS', 0, NULL, @PreviousDmDocumentHistStatus, @BusinessUnit, DATEDIFF(MINUTE, @PrevActionDate, @DateModified), @Dmsn, @DocRev, @PrevActionDate);
					
					
					SET @DmAgingPk = NULL;
					SELECT TOP 1 @DmAgingPk = DM_AGING_PK FROM DM_AGING WHERE ACTION_DATE > @DateModified AND DMSN = @Dmsn AND BUSINESS_UNIT = @BusinessUnit ORDER BY ACTION_DATE ASC;
										
					IF @DmAgingPk IS NOT NULL
					BEGIN
						UPDATE DM_AGING SET DELAY_MIN = DATEDIFF(MINUTE, @DateModified, ACTION_DATE), PREV_ACTION_DATE = @DateModified WHERE DM_AGING_PK = @DmAgingPk;
					END;
			 
				END;

				
			  FETCH NEXT FROM @DmDocumentHistCursor 
			  INTO @DmDocumentHistPk, @Dmsn, @DateModified, @WhoModified, @DeptNumber, @WhoResp, @BusinessUnit, @DocRev
			END; 

			CLOSE @DmDocumentHistCursor ;
			DEALLOCATE @DmDocumentHistCursor;
		END;
	 			

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go