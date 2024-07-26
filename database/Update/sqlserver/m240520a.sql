/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 05/20/2024
   versions: 10.18.3
      issue: BUG 1922678 / TASK 2131981
	   desc: Migrate MTSN related to records of AC_IDS table from SN_MEMO_TEXT table to AC_MEMO_TEXT table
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

DECLARE sn_memo_text_cur CURSOR
	FOR SELECT SN_MEMO_TEXT.MTSN, SN_MEMO_TEXT.R_STATUS, SN_MEMO_TEXT.MEMO_TEXT, AC_IDS.LOGINID
	FROM SN_MEMO_TEXT
	INNER JOIN AC_IDS
	ON (SN_MEMO_TEXT.MTSN=AC_IDS.COMMENTS_MTSN);

DECLARE sn_memo_text_cur_bum CURSOR
	FOR SELECT SN_MEMO_TEXT.MTSN, SN_MEMO_TEXT.R_STATUS, SN_MEMO_TEXT.MEMO_TEXT, AC_IDS_BUM.LOGINID, AC_IDS_BUM.BUSINESS_UNIT
	FROM SN_MEMO_TEXT
	INNER JOIN AC_IDS_BUM ON (SN_MEMO_TEXT.MTSN=AC_IDS_BUM.COMMENTS_MTSN AND SN_MEMO_TEXT.BUSINESS_UNIT=AC_IDS_BUM.BUSINESS_UNIT);

select @filename = 'm240520a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18.3';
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
		SET @recordExists = (SELECT COUNT(*) FROM Z_NEXT_ID WHERE TABLE_NAME='AC_MEMO_TEXT' AND BUSINESS_UNIT='???' AND FIELD_NAME='MTSN');
		IF @recordExists = 0
		BEGIN
			INSERT INTO Z_NEXT_ID (TABLE_NAME, FIELD_NAME, NEXT_ID, BUSINESS_UNIT) VALUES ('AC_MEMO_TEXT', 'MTSN', 0, '???');
		END;
		ELSE
		BEGIN
		    SET @nextId = (SELECT NEXT_ID FROM Z_NEXT_ID WHERE TABLE_NAME='AC_MEMO_TEXT' AND BUSINESS_UNIT='???' AND FIELD_NAME='MTSN');
		END;

		OPEN sn_memo_text_cur;

		FETCH NEXT FROM sn_memo_text_cur INTO 
			@mtsn,
			@rStatus,
			@memoText,
			@loginId;

		WHILE @@FETCH_STATUS = 0
		BEGIN
			SET @nextId = @nextId + 1;
			INSERT INTO AC_MEMO_TEXT (MTSN, R_STATUS, BUSINESS_UNIT, MEMO_TEXT) VALUES (@nextId, @rStatus, '???', @memoText);
			UPDATE AC_IDS SET COMMENTS_MTSN = @nextId WHERE LOGINID=@loginId AND COMMENTS_MTSN=@mtsn;
			FETCH NEXT FROM sn_memo_text_cur INTO 
				@mtsn,
				@rStatus,
				@memoText,
				@loginId;
		END;

		CLOSE sn_memo_text_cur;

		DEALLOCATE sn_memo_text_cur;

		UPDATE Z_NEXT_ID SET NEXT_ID=@nextId WHERE TABLE_NAME='AC_MEMO_TEXT' AND FIELD_NAME='MTSN' AND BUSINESS_UNIT='???';

		OPEN sn_memo_text_cur_bum;

		FETCH NEXT FROM sn_memo_text_cur_bum INTO 
			@mtsn,
			@rStatus,
			@memoText,
			@loginId,
			@bumBusinessUnit;

		WHILE @@FETCH_STATUS = 0
		BEGIN
			SET @nextIdBum = (SELECT NEXT_ID FROM Z_NEXT_ID WHERE TABLE_NAME='AC_MEMO_TEXT' AND BUSINESS_UNIT=@bumBusinessUnit AND FIELD_NAME='MTSN');
			SET @nextIdBum = @nextIdBum + 1;

			INSERT INTO AC_MEMO_TEXT (MTSN, R_STATUS, BUSINESS_UNIT, MEMO_TEXT) VALUES (@nextIdBum, @rStatus, @bumBusinessUnit, @memoText);

			UPDATE AC_IDS_BUM SET COMMENTS_MTSN = @nextIdBum WHERE LOGINID=@loginId AND COMMENTS_MTSN=@mtsn AND BUSINESS_UNIT=@bumBusinessUnit;

			UPDATE Z_NEXT_ID SET NEXT_ID=@nextIdBum WHERE TABLE_NAME='AC_MEMO_TEXT' AND FIELD_NAME='MTSN' AND BUSINESS_UNIT=@bumBusinessUnit;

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