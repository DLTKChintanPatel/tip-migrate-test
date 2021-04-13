/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 07/29/2020
   versions: 10.0.0.15
   issue: TWJ-1017
   desc: UPDATE JOIN_TEXT FOR CA,CH,NC,IP,RI,AM,DM,GT CUSTOM_DATA table
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
BEGIN
  filename := 'o200929g';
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
		select count(1) INTO cnt from q_join where join_table = 'CA_CUSTOM_DATA' and q_type = 'CA' and join_level = 1;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('CA_CUSTOM_DATA', 'CA', 'LEFT JOIN CA_CUSTOM_DATA %1% ON CORRECT.CASN = %1%.CASN AND CORRECT.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.SCREEN_NAME = ''%3%'' AND %1%.REVISION = %4%', 1);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'LEFT JOIN CA_CUSTOM_DATA %1% ON CORRECT.CASN = %1%.CASN AND CORRECT.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.SCREEN_NAME = ''%3%'' AND %1%.REVISION = %4%' 
			WHERE join_table = 'CA_CUSTOM_DATA' and q_type = 'CA' and join_level = 1;
		end;
		END IF;



		select count(1) INTO cnt from q_join where join_table = 'CH_CUSTOM_DATA' and q_type = 'CH' and join_level = 1;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('CH_CUSTOM_DATA', 'CH', 'LEFT JOIN CH_CUSTOM_DATA %1% ON CH_IDENTIFICATION.CHSN = %1%.CHSN AND CH_IDENTIFICATION.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.SCREEN_NAME = ''%3%'' AND %1%.REVISION = %4%', 1);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'LEFT JOIN CH_CUSTOM_DATA %1% ON CH_IDENTIFICATION.CHSN = %1%.CHSN AND CH_IDENTIFICATION.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.SCREEN_NAME = ''%3%'' AND %1%.REVISION = %4%' 
			WHERE join_table = 'CH_CUSTOM_DATA' and q_type = 'CH' and join_level = 1;
		end;
		END IF;



		select count(1) INTO cnt from q_join where join_table = 'AM_CUSTOM_DATA' and q_type = 'AM' and join_level = 1;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('AM_CUSTOM_DATA', 'AM', 'LEFT JOIN AM_CUSTOM_DATA %1% ON AM_RECORD.AMSN = %1%.AMSN AND AM_RECORD.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.SCREEN_NAME = ''%3%'' AND %1%.REVISION = %4%', 1);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'LEFT JOIN AM_CUSTOM_DATA %1% ON AM_RECORD.AMSN = %1%.AMSN AND AM_RECORD.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.SCREEN_NAME = ''%3%'' AND %1%.REVISION = %4%' 
			WHERE join_table = 'AM_CUSTOM_DATA' and q_type = 'AM' and join_level = 1;
		end;
		END IF;




		select count(1) INTO cnt from q_join where join_table = 'DM_CUSTOM_DATA' and q_type = 'DM' and join_level = 1;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('DM_CUSTOM_DATA', 'DM', 'LEFT JOIN DM_CUSTOM_DATA %1% ON DM_DOCUMENT.DMSN = %1%.DMSN AND DM_DOCUMENT.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.SCREEN_NAME = ''%3%'' AND %1%.REVISION = %4%', 1);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'LEFT JOIN DM_CUSTOM_DATA %1% ON DM_DOCUMENT.DMSN = %1%.DMSN AND DM_DOCUMENT.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.SCREEN_NAME = ''%3%'' AND %1%.REVISION = %4%' 
			WHERE join_table = 'DM_CUSTOM_DATA' and q_type = 'DM' and join_level = 1;
		end;
		END IF;


		select count(1) INTO cnt from q_join where join_table = 'GT_CUSTOM_DATA' and q_type = 'GT' and join_level = 1;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('GT_CUSTOM_DATA', 'GT', 'LEFT JOIN GT_CUSTOM_DATA %1% ON GT_MASTER.TOOL_NUM = %1%.TOOL_NUM AND GT_MASTER.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.SCREEN_NAME = ''%3%'' AND %1%.REVISION = %4%', 1);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'LEFT JOIN GT_CUSTOM_DATA %1% ON GT_MASTER.TOOL_NUM = %1%.TOOL_NUM AND GT_MASTER.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.SCREEN_NAME = ''%3%'' AND %1%.REVISION = %4%' 
			WHERE join_table = 'GT_CUSTOM_DATA' and q_type = 'GT' and join_level = 1;
		end;
		END IF;
		
		
		select count(1) INTO cnt from q_join where join_table = 'GT_CUSTOM_DATA' and q_type = 'GT_MS' and join_level = 1;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('GT_CUSTOM_DATA', 'GT_MS', 'LEFT JOIN GT_CUSTOM_DATA %1% ON GT_MASTER.TOOL_NUM = %1%.TOOL_NUM AND GT_MASTER.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.SCREEN_NAME = ''%3%'' AND %1%.REVISION = %4%', 1);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'LEFT JOIN GT_CUSTOM_DATA %1% ON GT_MASTER.TOOL_NUM = %1%.TOOL_NUM AND GT_MASTER.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.SCREEN_NAME = ''%3%'' AND %1%.REVISION = %4%' 
			WHERE join_table = 'GT_CUSTOM_DATA' and q_type = 'GT_MS' and join_level = 1;
		end;
		END IF;



		select count(1) INTO cnt from q_join where join_table = 'IP_CUSTOM_DATA' and q_type = 'IP' and join_level = 1;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('IP_CUSTOM_DATA', 'IP', 'LEFT JOIN IP_CUSTOM_DATA %1% ON IP_RECORD.IPSN = %1%.IPSN AND IP_RECORD.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.REVISION = %4%', 1);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'LEFT JOIN IP_CUSTOM_DATA %1% ON IP_RECORD.IPSN = %1%.IPSN AND IP_RECORD.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.REVISION = %4%' 
			WHERE join_table = 'IP_CUSTOM_DATA' and q_type = 'IP' and join_level = 1;
		end;
		END IF;



		select count(1) INTO cnt from q_join where join_table = 'NC_CUSTOM_DATA' and q_type = 'NC' and join_level = 1;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('NC_CUSTOM_DATA', 'NC', 'LEFT JOIN NC_CUSTOM_DATA %1% ON NONCONFORM.NCSN = %1%.NCSN AND NONCONFORM.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.SCREEN_NAME = ''%3%'' AND %1%.REVISION = %4%', 1);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'LEFT JOIN NC_CUSTOM_DATA %1% ON NONCONFORM.NCSN = %1%.NCSN AND NONCONFORM.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.SCREEN_NAME = ''%3%'' AND %1%.REVISION = %4%' 
			WHERE join_table = 'NC_CUSTOM_DATA' and q_type = 'NC' and join_level = 1;
		end;
		END IF;



		select count(1) INTO cnt from q_join where join_table = 'RI_CUSTOM_DATA' and q_type = 'RI' and join_level = 1;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('RI_CUSTOM_DATA', 'RI', 'LEFT JOIN RI_CUSTOM_DATA %1% ON RI_RECORD.RISN = %1%.RISN AND RI_RECORD.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.REVISION = %4%', 1);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'LEFT JOIN RI_CUSTOM_DATA %1% ON RI_RECORD.RISN = %1%.RISN AND RI_RECORD.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.REVISION = %4%' 
			WHERE join_table = 'RI_CUSTOM_DATA' and q_type = 'RI' and join_level = 1;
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
Exit;