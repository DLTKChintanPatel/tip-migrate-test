/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Nikita P
       date: 05/29/2024
   versions: 10.19
      issue: 1918666
       desc: Update Q_TYPE_QUICKFIELDs for SM, to enable find form search for 
			 supplier name, supplier number and commodity code
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
	filename := 'o240529a';
	res := update_begin_step(filename, '10.19');
	IF res = 1 THEN
		BEGIN
			dbms_output.put_line(concat('skipped ', filename));
			RETURN;
		END;
	ELSE
		BEGIN
			dbms_output.put_line(concat('execute ', filename));
			-- ----------------------------------------------------------------------
			--			Put all SQL statements here
			-- ----------------------------------------------------------------------
		
			BEGIN
            	EXECUTE IMMEDIATE 'UPDATE Q_TYPE_QUICKFIELD SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''supplierFindForm''
				WHERE Q_TYPE = ''SM'' AND Q_FIELD_ID = 2';
			END;
		
			BEGIN
            	EXECUTE IMMEDIATE 'UPDATE Q_TYPE_QUICKFIELD SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''supplierNameFindForm'' 
				WHERE Q_TYPE = ''SM'' AND Q_FIELD_ID = 1';
			END;
		
			BEGIN
            	EXECUTE IMMEDIATE 'UPDATE Q_TYPE_QUICKFIELD SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''commodityFindForm'' 
				WHERE Q_TYPE = ''SM'' AND Q_FIELD_ID = 10';
			END;
			
			-- ----------------------------------------------------------------------
			-- This EXECUTE MUST be here to prevent this batch from running again
			-- ----------------------------------------------------------------------
			update_end_step(filename);
			commit;
		END;
	END If;
END;
/

Exit;