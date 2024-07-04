/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 05/20/2024
   versions: 10.18.3
      issue: BUG 1922678 / TASK 2131981
       desc: Migrate MTSN related to records of AC_IDS table from SN_MEMO_TEXT table to AC_MEMO_TEXT table
*/

set serveroutput on;

DECLARE
  filename varchar(10);
  res NUMBER;
	nextId NUMBER:=0;
	nextIdBum NUMBER:=0;
	bumBusinessUnit VARCHAR(3);
	recordExists NUMBER;

	CURSOR sn_memo_text_cur IS
		SELECT SN_MEMO_TEXT.MTSN, SN_MEMO_TEXT.R_STATUS, SN_MEMO_TEXT.MEMO_TEXT, AC_IDS.LOGINID
		FROM SN_MEMO_TEXT
		INNER JOIN AC_IDS
		ON (SN_MEMO_TEXT.MTSN=AC_IDS.COMMENTS_MTSN);

	CURSOR sn_memo_text_cur_bum IS
		SELECT SN_MEMO_TEXT.MTSN, SN_MEMO_TEXT.R_STATUS, SN_MEMO_TEXT.MEMO_TEXT, AC_IDS_BUM.LOGINID, AC_IDS_BUM.BUSINESS_UNIT
		FROM SN_MEMO_TEXT 
		INNER JOIN AC_IDS_BUM
		ON (SN_MEMO_TEXT.MTSN=AC_IDS_BUM.COMMENTS_MTSN AND SN_MEMO_TEXT.BUSINESS_UNIT=AC_IDS_BUM.BUSINESS_UNIT);

BEGIN
  filename := 'o240520a';
  res := update_begin_step(filename, '10.18.3');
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
	SELECT COUNT(*) INTO recordExists FROM Z_NEXT_ID  WHERE TABLE_NAME='AC_MEMO_TEXT' AND BUSINESS_UNIT='???' AND FIELD_NAME='MTSN';

	IF recordExists = 0 THEN
		BEGIN
			INSERT INTO Z_NEXT_ID (TABLE_NAME, FIELD_NAME, NEXT_ID, BUSINESS_UNIT) VALUES ('AC_MEMO_TEXT', 'MTSN', 0, '???');
		END;

	ELSE
		BEGIN
			SELECT NEXT_ID INTO nextId FROM Z_NEXT_ID WHERE TABLE_NAME='AC_MEMO_TEXT' AND BUSINESS_UNIT='???' AND FIELD_NAME='MTSN';
		END;
	END IF;

	FOR rec in sn_memo_text_cur
	LOOP
		nextId := nextId + 1;

		INSERT INTO AC_MEMO_TEXT (MTSN, R_STATUS, BUSINESS_UNIT, MEMO_TEXT) VALUES (nextId, rec.R_STATUS, '???', rec.MEMO_TEXT);

		UPDATE AC_IDS SET COMMENTS_MTSN=nextId WHERE LOGINID=rec.LOGINID AND COMMENTS_MTSN=REC.MTSN;
	END LOOP;

	UPDATE Z_NEXT_ID SET NEXT_ID=nextId WHERE TABLE_NAME='AC_MEMO_TEXT' AND FIELD_NAME='MTSN' AND BUSINESS_UNIT='???';

	FOR rec IN sn_memo_text_cur_bum
	LOOP
		SELECT NEXT_ID INTO nextIdBum FROM Z_NEXT_ID WHERE TABLE_NAME='AC_MEMO_TEXT' AND FIELD_NAME='MTSN' AND BUSINESS_UNIT=rec.BUSINESS_UNIT;

		nextIdBum := nextIdBum + 1;

		INSERT INTO AC_MEMO_TEXT (MTSN, R_STATUS, BUSINESS_UNIT, MEMO_TEXT) VALUES (nextIdBum, rec.R_STATUS, rec.BUSINESS_UNIT, rec.MEMO_TEXT);

		UPDATE AC_IDS_BUM SET COMMENTS_MTSN=nextIdBum WHERE LOGINID=rec.LOGINID AND COMMENTS_MTSN=REC.MTSN AND BUSINESS_UNIT=rec.BUSINESS_UNIT;

		UPDATE Z_NEXT_ID SET NEXT_ID=nextIdBum WHERE TABLE_NAME='AC_MEMO_TEXT' AND FIELD_NAME='MTSN' AND BUSINESS_UNIT=rec.BUSINESS_UNIT;
	END LOOP;
     -- ----------------------------------------------------------------------
	   -- This EXECUTE MUST be here to prevent this batch from running again
	   -- ----------------------------------------------------------------------
	   update_end_step(filename);
	   commit;

    END;
  End If;
END;
/
Exit;