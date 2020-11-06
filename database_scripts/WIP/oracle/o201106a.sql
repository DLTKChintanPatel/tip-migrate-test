/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 11/06/2020
   versions: 10.0.0.15
   issue: TWJ-1017
   desc: UPDATE JOIN_TEXT FOR IP,RI,AM DM CUSTOM_DATA table
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
BEGIN
  filename := 'o201106a';
  res := update_begin_step(filename, '10.0.0.15');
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


		select count(1) INTO cnt from q_join where join_table = 'AM_CUSTOM_DATA' and q_type = 'AM' and join_level = 2;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('AM_CUSTOM_DATA', 'AM', 'JOIN AM_TYPE ATY ON AM_RECORD.AUDIT_TYPE = ATY.AUDIT_TYPE_CODE AND AM_RECORD.AUDIT_TYPE_REV  = ATY.TYPE_REV AND AM_RECORD.BUSINESS_UNIT  = ATY.BUSINESS_UNIT', 2);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'JOIN AM_TYPE ATY ON AM_RECORD.AUDIT_TYPE = ATY.AUDIT_TYPE_CODE AND AM_RECORD.AUDIT_TYPE_REV  = ATY.TYPE_REV AND AM_RECORD.BUSINESS_UNIT  = ATY.BUSINESS_UNIT' 
			WHERE join_table = 'AM_CUSTOM_DATA' and q_type = 'AM' and join_level = 2;
		end;
		END IF;
		
		
		select count(1) INTO cnt from q_join where join_table = 'AM_CUSTOM_DATA' and q_type = 'AM' and join_level = 3;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('AM_CUSTOM_DATA', 'AM', 'JOIN G_UI_CUSTOM_RECORDS gucr ON (ATY.AM_TYPE_KEY = gucr.MODULE_FK OR ATY.AM_TYPE_PK = gucr.MODULE_FK) AND ATY.TYPE_REV = gucr.MODULE_REV ', 3);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'JOIN G_UI_CUSTOM_RECORDS gucr ON (ATY.AM_TYPE_KEY = gucr.MODULE_FK OR ATY.AM_TYPE_PK = gucr.MODULE_FK) AND ATY.TYPE_REV = gucr.MODULE_REV ' 
			WHERE join_table = 'AM_CUSTOM_DATA' and q_type = 'AM' and join_level = 3;
		end;
		END IF;
		
		
		
		select count(1) INTO cnt from q_join where join_table = 'AM_CUSTOM_DATA' and q_type = 'AM' and join_level = 4;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('AM_CUSTOM_DATA', 'AM', 'JOIN G_UI_RECORDS_TO_ELEMENTS gurte ON gurte.G_UI_CUSTOM_RECORDS_PK = gucr.G_UI_CUSTOM_RECORDS_PK AND gurte.G_UI_ELEMENTS_PK = %2% AND gurte.SCREEN_NAME = ''%3%''', 4);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'JOIN G_UI_RECORDS_TO_ELEMENTS gurte ON gurte.G_UI_CUSTOM_RECORDS_PK = gucr.G_UI_CUSTOM_RECORDS_PK AND gurte.G_UI_ELEMENTS_PK = %2% AND gurte.SCREEN_NAME = ''%3%''' 
			WHERE join_table = 'AM_CUSTOM_DATA' and q_type = 'AM' and join_level = 4;
		end;
		END IF;



		select count(1) INTO cnt from q_join where join_table = 'IP_CUSTOM_DATA' and q_type = 'IP' and join_level = 2;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('IP_CUSTOM_DATA', 'IP', 'JOIN IP_TYPE ITY ON IP_RECORD.TYPE_CODE = ITY.TYPE_CODE AND IP_RECORD.TYPE_REV = ITY.TYPE_REV AND IP_RECORD.BUSINESS_UNIT  = ITY.BUSINESS_UNIT ', 2);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'JOIN IP_TYPE ITY ON IP_RECORD.TYPE_CODE = ITY.TYPE_CODE AND IP_RECORD.TYPE_REV = ITY.TYPE_REV AND IP_RECORD.BUSINESS_UNIT  = ITY.BUSINESS_UNIT ' 
			WHERE join_table = 'IP_CUSTOM_DATA' and q_type = 'IP' and join_level = 2;
		end;
		END IF;
		
		
		select count(1) INTO cnt from q_join where join_table = 'IP_CUSTOM_DATA' and q_type = 'IP' and join_level = 3;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('IP_CUSTOM_DATA', 'IP', 'JOIN G_UI_CUSTOM_RECORDS gucr ON (ITY.IP_TYPE_KEY = gucr.MODULE_FK OR ITY.IP_TYPE_PK = gucr.MODULE_FK) AND ITY.TYPE_REV = gucr.MODULE_REV', 3);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'JOIN G_UI_CUSTOM_RECORDS gucr ON (ITY.IP_TYPE_KEY = gucr.MODULE_FK OR ITY.IP_TYPE_PK = gucr.MODULE_FK) AND ITY.TYPE_REV = gucr.MODULE_REV' 
			WHERE join_table = 'IP_CUSTOM_DATA' and q_type = 'IP' and join_level = 3;
		end;
		END IF;
		
		
		select count(1) INTO cnt from q_join where join_table = 'IP_CUSTOM_DATA' and q_type = 'IP' and join_level = 4;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('IP_CUSTOM_DATA', 'IP', 'JOIN G_UI_RECORDS_TO_ELEMENTS gurte ON gurte.G_UI_CUSTOM_RECORDS_PK = gucr.G_UI_CUSTOM_RECORDS_PK AND gurte.G_UI_ELEMENTS_PK = %2% AND gurte.SCREEN_NAME = ''%3%''', 4);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'JOIN G_UI_RECORDS_TO_ELEMENTS gurte ON gurte.G_UI_CUSTOM_RECORDS_PK = gucr.G_UI_CUSTOM_RECORDS_PK AND gurte.G_UI_ELEMENTS_PK = %2% AND gurte.SCREEN_NAME = ''%3%''' 
			WHERE join_table = 'IP_CUSTOM_DATA' and q_type = 'IP' and join_level = 4;
		end;
		END IF;



		select count(1) INTO cnt from q_join where join_table = 'RI_CUSTOM_DATA' and q_type = 'RI' and join_level = 2;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('RI_CUSTOM_DATA', 'RI', 'JOIN RI_SETUP ris ON ris.BUSINESS_UNIT = RI_RECORD.BUSINESS_UNIT AND ris.RISETUP_SN = (SELECT MAX(rs.RISETUP_SN) FROM RI_SETUP rs WHERE rs.BUSINESS_UNIT = ris.BUSINESS_UNIT)', 2);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'JOIN RI_SETUP ris ON ris.BUSINESS_UNIT = RI_RECORD.BUSINESS_UNIT AND ris.RISETUP_SN = (SELECT MAX(rs.RISETUP_SN) FROM RI_SETUP rs WHERE rs.BUSINESS_UNIT = ris.BUSINESS_UNIT)' 
			WHERE join_table = 'RI_CUSTOM_DATA' and q_type = 'RI' and join_level = 2;
		end;
		END IF;
		
		select count(1) INTO cnt from q_join where join_table = 'RI_CUSTOM_DATA' and q_type = 'RI' and join_level = 3;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('RI_CUSTOM_DATA', 'RI', 'JOIN G_UI_CUSTOM_RECORDS gucr ON (gucr.MODULE_FK = ris.RI_SETUP_PK OR gucr.MODULE_FK = 1) AND gucr.MODULE_REV = (Select MAX(gucr2.MODULE_REV)FROM G_UI_CUSTOM_RECORDS gucr2 WHERE gucr.MODULE_FK = gucr.MODULE_FK)', 3);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'JOIN G_UI_CUSTOM_RECORDS gucr ON (gucr.MODULE_FK = ris.RI_SETUP_PK OR gucr.MODULE_FK = 1) AND gucr.MODULE_REV = (Select MAX(gucr2.MODULE_REV)FROM G_UI_CUSTOM_RECORDS gucr2 WHERE gucr.MODULE_FK = gucr.MODULE_FK)' 
			WHERE join_table = 'RI_CUSTOM_DATA' and q_type = 'RI' and join_level = 3;
		end;
		END IF;
		
		select count(1) INTO cnt from q_join where join_table = 'RI_CUSTOM_DATA' and q_type = 'RI' and join_level = 4;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('RI_CUSTOM_DATA', 'RI', 'JOIN G_UI_RECORDS_TO_ELEMENTS gurte ON gurte.G_UI_CUSTOM_RECORDS_PK = gucr.G_UI_CUSTOM_RECORDS_PK AND gurte.G_UI_ELEMENTS_PK = %2% AND gurte.SCREEN_NAME = ''%3%''', 4);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'JOIN G_UI_RECORDS_TO_ELEMENTS gurte ON gurte.G_UI_CUSTOM_RECORDS_PK = gucr.G_UI_CUSTOM_RECORDS_PK AND gurte.G_UI_ELEMENTS_PK = %2% AND gurte.SCREEN_NAME = ''%3%''' 
			WHERE join_table = 'RI_CUSTOM_DATA' and q_type = 'RI' and join_level = 4;
		end;
		END IF;
		
		select count(1) INTO cnt from q_join where join_table = 'DM_CUSTOM_DATA' and q_type = 'DM' and join_level = 1;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('DM_CUSTOM_DATA', 'DM', 'LEFT JOIN DM_CUSTOM_DATA %1% ON DM_DOCUMENT.DMSN = %1%.DMSN AND DM_DOCUMENT.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.REVISION = %4%', 1);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'LEFT JOIN DM_CUSTOM_DATA %1% ON DM_DOCUMENT.DMSN = %1%.DMSN AND DM_DOCUMENT.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.REVISION = %4%' 
			WHERE join_table = 'DM_CUSTOM_DATA' and q_type = 'DM' and join_level = 1;
		end;
		END IF;

		select count(1) INTO cnt from q_join where join_table = 'DM_CUSTOM_DATA' and q_type = 'DM' and join_level = 2;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('DM_CUSTOM_DATA', 'DM', 'JOIN DM_TYPE dt ON DM_DOCUMENT.DM_TYPE_CODE = dt.DM_TYPE_CODE AND DM_DOCUMENT.BUSINESS_UNIT = dt.BUSINESS_UNIT', 2);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'JOIN DM_TYPE dt ON DM_DOCUMENT.DM_TYPE_CODE = dt.DM_TYPE_CODE AND DM_DOCUMENT.BUSINESS_UNIT = dt.BUSINESS_UNIT' 
			WHERE join_table = 'DM_CUSTOM_DATA' and q_type = 'DM' and join_level = 2;
		end;
		END IF;


		select count(1) INTO cnt from q_join where join_table = 'DM_CUSTOM_DATA' and q_type = 'DM' and join_level = 3;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('DM_CUSTOM_DATA', 'DM', 'JOIN G_UI_CUSTOM_RECORDS gucr ON gucr.MODULE_FK = dt.DM_TYPE_PK', 3);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'JOIN G_UI_CUSTOM_RECORDS gucr ON gucr.MODULE_FK = dt.DM_TYPE_PK' 
			WHERE join_table = 'DM_CUSTOM_DATA' and q_type = 'DM' and join_level = 3;
		end;
		END IF;


		select count(1) INTO cnt from q_join where join_table = 'DM_CUSTOM_DATA' and q_type = 'DM' and join_level = 4;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('DM_CUSTOM_DATA', 'DM', 'JOIN G_UI_RECORDS_TO_ELEMENTS gurte ON gurte.G_UI_CUSTOM_RECORDS_PK = gucr.G_UI_CUSTOM_RECORDS_PK AND gurte.G_UI_ELEMENTS_PK = %2% AND gurte.SCREEN_NAME = ''%3%''', 4);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'JOIN G_UI_RECORDS_TO_ELEMENTS gurte ON gurte.G_UI_CUSTOM_RECORDS_PK = gucr.G_UI_CUSTOM_RECORDS_PK AND gurte.G_UI_ELEMENTS_PK = %2% AND gurte.SCREEN_NAME = ''%3%''' 
			WHERE join_table = 'DM_CUSTOM_DATA' and q_type = 'DM' and join_level = 4;
		end;
		END IF;
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;
	  
    end;
  End If;	 
END;
/