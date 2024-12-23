/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 08/14/2024
   versions: 10.18.3.1
      issue: BUG 2198515 
	   desc: Migrate MTSN related to records of AC_IDS_BUM table from SN_MEMO_TEXT table to AC_MEMO_TEXT table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @nextIdBum NUMERIC(10,0) = 0;
DECLARE @nextId NUMERIC(10,0) = 0;
DECLARE @mtsn NUMERIC(10,0);
DECLARE @rStatus NVARCHAR(1);
DECLARE @bumBusinessUnit NVARCHAR(3);
DECLARE @memoText NVARCHAR(max);
DECLARE @loginId NVARCHAR(8);
DECLARE @recordExists NUMERIC(10,0);
DECLARE @bumRecordExists NUMERIC(10,0);
DECLARE @maxRevAcIdsBumAudit Numeric(10,0);
DECLARE @maxRevAcIdsBumAuditExt Numeric(10,0);
DECLARE @acIdsBumAuditExtRecordExist Numeric(10,0);

DECLARE sn_memo_text_cur_bum CURSOR STATIC
	FOR SELECT SN_MEMO_TEXT.MTSN, SN_MEMO_TEXT.R_STATUS, SN_MEMO_TEXT.MEMO_TEXT, AC_ID_BUM.LOGINID, AC_ID_BUM.BUSINESS_UNIT 
	FROM SN_MEMO_TEXT
	INNER JOIN 
		(Select aia.* from 
		AC_IDS_BUM_AUDIT aia 
		LEFT JOIN AC_IDS_BUM_AUDIT aia2 ON
		aia.LOGINID = aia2.LOGINID AND
		aia.BUSINESS_UNIT = aia2.BUSINESS_UNIT AND
		aia.REVISION < aia2.REVISION
		WHERE aia2.REVISION IS NULL) as AC_ID_BUM  
	ON SN_MEMO_TEXT.MTSN=AC_ID_BUM.COMMENTS_MTSN and AC_ID_BUM.BUSINESS_UNIT = SN_MEMO_TEXT.BUSINESS_UNIT 

 select @filename = 'm240814a'

 execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18.3.1';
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
    BEGIN

		OPEN sn_memo_text_cur_bum;

		FETCH NEXT FROM sn_memo_text_cur_bum INTO 
			@mtsn,
			@rStatus,
			@memoText,
			@loginId,
			@bumBusinessUnit;

		WHILE @@FETCH_STATUS = 0
		BEGIN
			SET @bumRecordExists = (SELECT COUNT(*) FROM Z_NEXT_ID WHERE TABLE_NAME = 'AC_MEMO_TEXT' AND BUSINESS_UNIT = @bumBusinessUnit AND FIELD_NAME = 'MTSN');
			IF @bumRecordExists = 0
				BEGIN
					INSERT INTO Z_NEXT_ID (TABLE_NAME, FIELD_NAME, NEXT_ID, BUSINESS_UNIT) VALUES ('AC_MEMO_TEXT', 'MTSN', 0, @bumBusinessUnit);
					SET @nextIdBum = 0;
				END;
			ELSE
				BEGIN
					SET @nextIdBum = (SELECT NEXT_ID FROM Z_NEXT_ID WHERE TABLE_NAME = 'AC_MEMO_TEXT' AND BUSINESS_UNIT = @bumBusinessUnit AND FIELD_NAME = 'MTSN');
				END

			SET @nextIdBum = @nextIdBum + 1;

			INSERT INTO AC_MEMO_TEXT (MTSN, R_STATUS, BUSINESS_UNIT, MEMO_TEXT) VALUES (@nextIdBum, @rStatus, @bumBusinessUnit, @memoText);

			UPDATE AC_IDS_BUM
			SET COMMENTS_MTSN = @nextIdBum, REVISED_BY = 'system', DATE_REVISED = GETDATE(), REVISION = REVISION + 1
			WHERE LOGINID = @loginId AND BUSINESS_UNIT = @bumBusinessUnit;

			INSERT INTO AC_IDS_BUM_AUDIT (AC_IDS_BUM_PK, LOGINID, BUSINESS_UNIT, DEPT_NUM, SUPERVISOR, AM_TRACE, CA_TRACE, IP_TRACE, GT_TRACE,
				NC_TRACE, RI_TRACE, SN_TRACE, SPC_TRACE, SR_TRACE, RESTRICT_SUPPLIER, SHOW_PART_COST, PROJECT_ACCESS, REVISED_BY, DATE_REVISED,
				ALLOW_BU_ACCESS, PW_REVALID_TIME, PRINT_PART_COST, CH_TRACE, RESTRICT_CUSTOMER, TM_TRACE, REVISION, PERSONNEL_TITLE, AC_TRACE,
				DM_TRACE, PS_TRACE, SPR_TRACE, RESTRICT_SUPPLIER_SITE, COMMENTS_MTSN, WORK_SHIFT, SFE_TRACE, WEB_ADMINISTRATOR)
			SELECT AC_IDS_BUM_PK, LOGINID, BUSINESS_UNIT, DEPT_NUM, SUPERVISOR, AM_TRACE, CA_TRACE, IP_TRACE, GT_TRACE, NC_TRACE, RI_TRACE,
				SN_TRACE, SPC_TRACE, SR_TRACE, RESTRICT_SUPPLIER, SHOW_PART_COST, PROJECT_ACCESS, REVISED_BY, DATE_REVISED, ALLOW_BU_ACCESS,
				PW_REVALID_TIME, PRINT_PART_COST, CH_TRACE, RESTRICT_CUSTOMER, TM_TRACE, REVISION, PERSONNEL_TITLE, AC_TRACE, DM_TRACE, PS_TRACE,
				SPR_TRACE, RESTRICT_SUPPLIER_SITE, COMMENTS_MTSN, WORK_SHIFT, SFE_TRACE, WEB_ADMINISTRATOR
			FROM AC_IDS_BUM
			WHERE LOGINID = @loginId AND BUSINESS_UNIT = @bumBusinessUnit
			
			-- Insert similar record to AC_IDS_BUM_AUDIT_EXT table for consistency
			SET @maxRevAcIdsBumAudit = (SELECT MAX(REVISION) FROM AC_IDS_BUM_AUDIT WHERE LOGINID = @loginId AND BUSINESS_UNIT = @bumBusinessUnit)
			SET @maxRevAcIdsBumAuditExt = (SELECT MAX(REVISION) FROM AC_IDS_BUM_AUDIT_EXT WHERE LOGINID = @loginId AND BUSINESS_UNIT = @bumBusinessUnit)

			SET @acIdsBumAuditExtRecordExist = (SELECT COUNT(*) FROM AC_IDS_BUM_AUDIT_EXT WHERE LOGINID = @loginId AND BUSINESS_UNIT = @bumBusinessUnit)
			IF @acIdsBumAuditExtRecordExist = 0
			BEGIN
				INSERT INTO AC_IDS_BUM_AUDIT_EXT (LOGINID, BUSINESS_UNIT, REVISION, MD_ACCESS, TCM_ACCESS, APQ_ACCESS, DM_VIEWER_ONLY, FME_ACCESS, CM_ACCESS, PROGRAM_CODE_ACCESS)
				VALUES (@loginId, @bumBusinessUnit, @maxRevAcIdsBumAudit, 'F', 'F', 'F', 'F', 'F', 'F', 'D');
			END;
			ELSE
			BEGIN
				INSERT INTO AC_IDS_BUM_AUDIT_EXT (LOGINID, BUSINESS_UNIT, REVISION, MD_ACCESS, TCM_ACCESS, APQ_ACCESS, DM_VIEWER_ONLY, FME_ACCESS, CM_ACCESS, PROGRAM_CODE_ACCESS)
				SELECT LOGINID, BUSINESS_UNIT, REVISION + 1, MD_ACCESS, TCM_ACCESS, APQ_ACCESS, DM_VIEWER_ONLY, FME_ACCESS, CM_ACCESS, PROGRAM_CODE_ACCESS
				FROM AC_IDS_BUM_AUDIT_EXT
				WHERE LOGINID = @loginId AND BUSINESS_UNIT = @bumBusinessUnit AND REVISION = @maxRevAcIdsBumAuditExt;
			END;

			UPDATE Z_NEXT_ID SET NEXT_ID = @nextIdBum WHERE TABLE_NAME = 'AC_MEMO_TEXT' AND FIELD_NAME = 'MTSN' AND BUSINESS_UNIT = @bumBusinessUnit;

			FETCH NEXT FROM sn_memo_text_cur_bum INTO 
				@mtsn,
				@rStatus,
				@memoText,
				@loginId,
				@bumBusinessUnit;
		END;

		CLOSE sn_memo_text_cur_bum;

		DEALLOCATE sn_memo_text_cur_bum;
    END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
     execute update_end_step @p_update_filename = @filename;
 END
GO