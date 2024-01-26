/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 07/29/2020
   versions: 10.0.0.15
   issue: TWJ-1017
   desc: ADD NEW Q_JOIN_ROW FOR CA,CH,NC,IP,RI,AM,DM,GT CUSTOM_DATA table
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
BEGIN
  filename := 'o200929i';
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
		select count(1) INTO cnt from q_join where join_table = 'CA_CUSTOM_DATA' and q_type = 'CA' and join_level = 2;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('CA_CUSTOM_DATA', 'CA', 'JOIN G_UI_ELEMENTS_REVISIONS GER ON CORRECT.CASN = GER.MODULE_SN AND CORRECT.BUSINESS_UNIT = GER.BUSINESS_UNIT AND GER.MODULE_NAME = ''CA'' AND GER.ELEMENT_ID = %2%', 2);
		End;
		END IF;



		select count(1) INTO cnt from q_join where join_table = 'CH_CUSTOM_DATA' and q_type = 'CH' and join_level = 2;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('CH_CUSTOM_DATA', 'CH', 'JOIN G_UI_ELEMENTS_REVISIONS GER ON CH_IDENTIFICATION.CHSN = GER.MODULE_SN AND CH_IDENTIFICATION.BUSINESS_UNIT = GER.BUSINESS_UNIT AND GER.MODULE_NAME = ''CH'' AND GER.ELEMENT_ID = %2%', 2);
		End;
		END IF;



		select count(1) INTO cnt from q_join where join_table = 'AM_CUSTOM_DATA' and q_type = 'AM' and join_level = 2;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('AM_CUSTOM_DATA', 'AM', 'JOIN G_UI_ELEMENTS_REVISIONS GER ON AM_RECORD.AMSN = GER.MODULE_SN AND AM_RECORD.BUSINESS_UNIT = GER.BUSINESS_UNIT AND GER.MODULE_NAME = ''AM'' AND GER.ELEMENT_ID = %2%', 2);
		End;
		END IF;




		select count(1) INTO cnt from q_join where join_table = 'DM_CUSTOM_DATA' and q_type = 'DM' and join_level = 2;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('DM_CUSTOM_DATA', 'DM', 'JOIN G_UI_ELEMENTS_REVISIONS GER ON DM_DOCUMENT.DMSN = GER.MODULE_SN AND DM_DOCUMENT.BUSINESS_UNIT = GER.BUSINESS_UNIT AND GER.MODULE_NAME = ''DM'' AND GER.ELEMENT_ID = %2%', 2);
		End;
		END IF;


		select count(1) INTO cnt from q_join where join_table = 'GT_CUSTOM_DATA' and q_type = 'GT' and join_level = 2;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('GT_CUSTOM_DATA', 'GT', 'JOIN G_UI_ELEMENTS_REVISIONS GER ON GT_MASTER.TOOL_NUM = GER.MODULE_SN AND GT_MASTER.BUSINESS_UNIT = GER.BUSINESS_UNIT AND GER.MODULE_NAME = ''GT'' AND GER.ELEMENT_ID = %2%', 2);
		End;
		END IF;
		
		
		select count(1) INTO cnt from q_join where join_table = 'GT_CUSTOM_DATA' and q_type = 'GT_MS' and join_level = 2;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('GT_CUSTOM_DATA', 'GT_MS', 'JOIN G_UI_ELEMENTS_REVISIONS GER ON GT_MASTER.TOOL_NUM = GER.MODULE_SN AND GT_MASTER.BUSINESS_UNIT = GER.BUSINESS_UNIT AND GER.MODULE_NAME = ''GT'' AND GER.ELEMENT_ID = %2%', 2);
		End;
		END IF;



		select count(1) INTO cnt from q_join where join_table = 'IP_CUSTOM_DATA' and q_type = 'IP' and join_level = 2;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('IP_CUSTOM_DATA', 'IP', 'JOIN G_UI_ELEMENTS_REVISIONS GER ON IP_RECORD.IPSN = GER.MODULE_SN AND IP_RECORD.BUSINESS_UNIT = GER.BUSINESS_UNIT AND GER.MODULE_NAME = ''IP'' AND GER.ELEMENT_ID = %2%', 2);
		End;
		END IF;



		select count(1) INTO cnt from q_join where join_table = 'NC_CUSTOM_DATA' and q_type = 'NC' and join_level = 2;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('NC_CUSTOM_DATA', 'NC', 'JOIN G_UI_ELEMENTS_REVISIONS GER ON NONCONFORM.NCSN = GER.MODULE_SN AND NONCONFORM.BUSINESS_UNIT = GER.BUSINESS_UNIT AND GER.MODULE_NAME = ''NC'' AND GER.ELEMENT_ID = %2%', 2);
		End;
		END IF;



		select count(1) INTO cnt from q_join where join_table = 'RI_CUSTOM_DATA' and q_type = 'RI' and join_level = 2;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('RI_CUSTOM_DATA', 'RI', 'JOIN G_UI_ELEMENTS_REVISIONS GER ON RI_RECORD.RISN = GER.MODULE_SN AND RI_RECORD.BUSINESS_UNIT = GER.BUSINESS_UNIT AND GER.MODULE_NAME = ''RI'' AND GER.ELEMENT_ID = %2%', 2);
		End;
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