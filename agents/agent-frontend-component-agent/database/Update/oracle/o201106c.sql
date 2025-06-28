/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 11/06/2020
   versions: 10.0.0.15
   issue: TWJ-1017
   desc: UPDATE JOIN_TEXT FOR GT_CUSTOM_DATA table
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
BEGIN
  filename := 'o201106c';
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
		select count(1) INTO cnt from q_join where join_table = 'GT_CUSTOM_DATA' and q_type = 'GT' and join_level = 2;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('GT_CUSTOM_DATA', 'GT', 'JOIN GT_TYPE gt ON GT_MASTER.GTYPE = gt.GTYPE AND GT_MASTER.BUSINESS_UNIT = gt.BUSINESS_UNIT', 2);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'JOIN GT_TYPE gt ON GT_MASTER.GTYPE = gt.GTYPE AND GT_MASTER.BUSINESS_UNIT = gt.BUSINESS_UNIT' 
			WHERE join_table = 'GT_CUSTOM_DATA' and q_type = 'GT' and join_level = 2;
		end;
		END IF;


		select count(1) INTO cnt from q_join where join_table = 'GT_CUSTOM_DATA' and q_type = 'GT' and join_level = 3;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('GT_CUSTOM_DATA', 'GT', 'JOIN G_UI_CUSTOM_RECORDS gucr ON gucr.MODULE_FK = gt.GT_TYPE_PK AND gucr.REVISION = (SELECT MAX(gucr2.REVISION) FROM G_UI_CUSTOM_RECORDS gucr2 WHERE gucr2.MODULE_FK = gt.GT_TYPE_PK)', 3);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'JOIN G_UI_CUSTOM_RECORDS gucr ON gucr.MODULE_FK = gt.GT_TYPE_PK AND gucr.REVISION = (SELECT MAX(gucr2.REVISION) FROM G_UI_CUSTOM_RECORDS gucr2 WHERE gucr2.MODULE_FK = gt.GT_TYPE_PK)' 
			WHERE join_table = 'GT_CUSTOM_DATA' and q_type = 'GT' and join_level = 3;
		end;
		END IF;



		select count(1) INTO cnt from q_join where join_table = 'GT_CUSTOM_DATA' and q_type = 'GT' and join_level = 4;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('GT_CUSTOM_DATA', 'GT', 'JOIN G_UI_RECORDS_TO_ELEMENTS gurte ON gurte.G_UI_CUSTOM_RECORDS_PK = gucr.G_UI_CUSTOM_RECORDS_PK AND gurte.G_UI_ELEMENTS_PK = %2% AND gurte.SCREEN_NAME = ''%3%''', 4);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'JOIN G_UI_RECORDS_TO_ELEMENTS gurte ON gurte.G_UI_CUSTOM_RECORDS_PK = gucr.G_UI_CUSTOM_RECORDS_PK AND gurte.G_UI_ELEMENTS_PK = %2% AND gurte.SCREEN_NAME = ''%3%''' 
			WHERE join_table = 'GT_CUSTOM_DATA' and q_type = 'GT' and join_level = 4;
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


		select count(1) INTO cnt from q_join where join_table = 'GT_CUSTOM_DATA' and q_type = 'GT_MS' and join_level = 2;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('GT_CUSTOM_DATA', 'GT_MS', 'JOIN GT_TYPE gt ON GT_MASTER.GTYPE = gt.GTYPE AND GT_MASTER.BUSINESS_UNIT = gt.BUSINESS_UNIT', 2);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'JOIN GT_TYPE gt ON GT_MASTER.GTYPE = gt.GTYPE AND GT_MASTER.BUSINESS_UNIT = gt.BUSINESS_UNIT' 
			WHERE join_table = 'GT_CUSTOM_DATA' and q_type = 'GT_MS' and join_level = 2;
		end;
		END IF;


		select count(1) INTO cnt from q_join where join_table = 'GT_CUSTOM_DATA' and q_type = 'GT_MS' and join_level = 3;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('GT_CUSTOM_DATA', 'GT_MS', 'JOIN G_UI_CUSTOM_RECORDS gucr ON gucr.MODULE_FK = gt.GT_TYPE_PK AND gucr.REVISION = (SELECT MAX(gucr2.REVISION) FROM G_UI_CUSTOM_RECORDS gucr2 WHERE gucr2.MODULE_FK = gt.GT_TYPE_PK)', 3);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'JOIN G_UI_CUSTOM_RECORDS gucr ON gucr.MODULE_FK = gt.GT_TYPE_PK AND gucr.REVISION = (SELECT MAX(gucr2.REVISION) FROM G_UI_CUSTOM_RECORDS gucr2 WHERE gucr2.MODULE_FK = gt.GT_TYPE_PK)' 
			WHERE join_table = 'GT_CUSTOM_DATA' and q_type = 'GT_MS' and join_level = 3;
		end;
		END IF;


		select count(1) INTO cnt from q_join where join_table = 'GT_CUSTOM_DATA' and q_type = 'GT_MS' and join_level = 4;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('GT_CUSTOM_DATA', 'GT_MS', 'JOIN G_UI_RECORDS_TO_ELEMENTS gurte ON gurte.G_UI_CUSTOM_RECORDS_PK = gucr.G_UI_CUSTOM_RECORDS_PK AND gurte.G_UI_ELEMENTS_PK = %2% AND gurte.SCREEN_NAME = ''%3%''', 4);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'JOIN G_UI_RECORDS_TO_ELEMENTS gurte ON gurte.G_UI_CUSTOM_RECORDS_PK = gucr.G_UI_CUSTOM_RECORDS_PK AND gurte.G_UI_ELEMENTS_PK = %2% AND gurte.SCREEN_NAME = ''%3%''' 
			WHERE join_table = 'GT_CUSTOM_DATA' and q_type = 'GT_MS' and join_level = 4;
		end;
		END IF;


		select count(1) INTO cnt from q_join where join_table = 'GT_CUSTOM_DATA' and q_type = 'GT_PR' and join_level = 1;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('GT_CUSTOM_DATA', 'GT_PR', 'LEFT JOIN GT_CUSTOM_DATA %1% ON GT_MASTER.TOOL_NUM = %1%.TOOL_NUM AND GT_MASTER.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.SCREEN_NAME = ''%3%'' AND %1%.REVISION = %4%', 1);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'LEFT JOIN GT_CUSTOM_DATA %1% ON GT_MASTER.TOOL_NUM = %1%.TOOL_NUM AND GT_MASTER.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.SCREEN_NAME = ''%3%'' AND %1%.REVISION = %4%' 
			WHERE join_table = 'GT_CUSTOM_DATA' and q_type = 'GT_PR' and join_level = 1;
		end;
		END IF;


		select count(1) INTO cnt from q_join where join_table = 'GT_CUSTOM_DATA' and q_type = 'GT_PR' and join_level = 2;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('GT_CUSTOM_DATA', 'GT_PR', 'JOIN GT_TYPE gt ON GT_MASTER.GTYPE = gt.GTYPE AND GT_MASTER.BUSINESS_UNIT = gt.BUSINESS_UNIT', 2);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'JOIN GT_TYPE gt ON GT_MASTER.GTYPE = gt.GTYPE AND GT_MASTER.BUSINESS_UNIT = gt.BUSINESS_UNIT' 
			WHERE join_table = 'GT_CUSTOM_DATA' and q_type = 'GT_PR' and join_level = 2;
		end;
		END IF;


		select count(1) INTO cnt from q_join where join_table = 'GT_CUSTOM_DATA' and q_type = 'GT_PR' and join_level = 3;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('GT_CUSTOM_DATA', 'GT_PR', 'JOIN G_UI_CUSTOM_RECORDS gucr ON gucr.MODULE_FK = gt.GT_TYPE_PK AND gucr.REVISION = (SELECT MAX(gucr2.REVISION) FROM G_UI_CUSTOM_RECORDS gucr2 WHERE gucr2.MODULE_FK = gt.GT_TYPE_PK)', 3);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'JOIN G_UI_CUSTOM_RECORDS gucr ON gucr.MODULE_FK = gt.GT_TYPE_PK AND gucr.REVISION = (SELECT MAX(gucr2.REVISION) FROM G_UI_CUSTOM_RECORDS gucr2 WHERE gucr2.MODULE_FK = gt.GT_TYPE_PK)' 
			WHERE join_table = 'GT_CUSTOM_DATA' and q_type = 'GT_PR' and join_level = 3;
		end;
		END IF;


		select count(1) INTO cnt from q_join where join_table = 'GT_CUSTOM_DATA' and q_type = 'GT_PR' and join_level = 4;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('GT_CUSTOM_DATA', 'GT_PR', 'JOIN G_UI_RECORDS_TO_ELEMENTS gurte ON gurte.G_UI_CUSTOM_RECORDS_PK = gucr.G_UI_CUSTOM_RECORDS_PK AND gurte.G_UI_ELEMENTS_PK = %2% AND gurte.SCREEN_NAME = ''%3%''', 4);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'JOIN G_UI_RECORDS_TO_ELEMENTS gurte ON gurte.G_UI_CUSTOM_RECORDS_PK = gucr.G_UI_CUSTOM_RECORDS_PK AND gurte.G_UI_ELEMENTS_PK = %2% AND gurte.SCREEN_NAME = ''%3%''' 
			WHERE join_table = 'GT_CUSTOM_DATA' and q_type = 'GT_PR' and join_level = 4;
		end;
		END IF;


		select count(1) INTO cnt from q_join where join_table = 'GT_CUSTOM_DATA' and q_type = 'GT_AT' and join_level = 1;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('GT_CUSTOM_DATA', 'GT_AT', 'LEFT JOIN GT_CUSTOM_DATA %1% ON GT_MASTER.TOOL_NUM = %1%.TOOL_NUM AND GT_MASTER.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.SCREEN_NAME = ''%3%'' AND %1%.REVISION = %4%', 1);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'LEFT JOIN GT_CUSTOM_DATA %1% ON GT_MASTER.TOOL_NUM = %1%.TOOL_NUM AND GT_MASTER.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.SCREEN_NAME = ''%3%'' AND %1%.REVISION = %4%' 
			WHERE join_table = 'GT_CUSTOM_DATA' and q_type = 'GT_AT' and join_level = 1;
		end;
		END IF;


		select count(1) INTO cnt from q_join where join_table = 'GT_CUSTOM_DATA' and q_type = 'GT_AT' and join_level = 2;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('GT_CUSTOM_DATA', 'GT_AT', 'JOIN GT_TYPE gt ON GT_MASTER.GTYPE = gt.GTYPE AND GT_MASTER.BUSINESS_UNIT = gt.BUSINESS_UNIT', 2);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'JOIN GT_TYPE gt ON GT_MASTER.GTYPE = gt.GTYPE AND GT_MASTER.BUSINESS_UNIT = gt.BUSINESS_UNIT' 
			WHERE join_table = 'GT_CUSTOM_DATA' and q_type = 'GT_AT' and join_level = 2;
		end;
		END IF;


		select count(1) INTO cnt from q_join where join_table = 'GT_CUSTOM_DATA' and q_type = 'GT_AT' and join_level = 3;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('GT_CUSTOM_DATA', 'GT_AT', 'JOIN G_UI_CUSTOM_RECORDS gucr ON gucr.MODULE_FK = gt.GT_TYPE_PK AND gucr.REVISION = (SELECT MAX(gucr2.REVISION) FROM G_UI_CUSTOM_RECORDS gucr2 WHERE gucr2.MODULE_FK = gt.GT_TYPE_PK)', 3);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'JOIN G_UI_CUSTOM_RECORDS gucr ON gucr.MODULE_FK = gt.GT_TYPE_PK AND gucr.REVISION = (SELECT MAX(gucr2.REVISION) FROM G_UI_CUSTOM_RECORDS gucr2 WHERE gucr2.MODULE_FK = gt.GT_TYPE_PK)' 
			WHERE join_table = 'GT_CUSTOM_DATA' and q_type = 'GT_AT' and join_level = 3;
		end;
		END IF;


		select count(1) INTO cnt from q_join where join_table = 'GT_CUSTOM_DATA' and q_type = 'GT_AT' and join_level = 4;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('GT_CUSTOM_DATA', 'GT_AT', 'JOIN G_UI_RECORDS_TO_ELEMENTS gurte ON gurte.G_UI_CUSTOM_RECORDS_PK = gucr.G_UI_CUSTOM_RECORDS_PK AND gurte.G_UI_ELEMENTS_PK = %2% AND gurte.SCREEN_NAME = ''%3%''', 4);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'JOIN G_UI_RECORDS_TO_ELEMENTS gurte ON gurte.G_UI_CUSTOM_RECORDS_PK = gucr.G_UI_CUSTOM_RECORDS_PK AND gurte.G_UI_ELEMENTS_PK = %2% AND gurte.SCREEN_NAME = ''%3%''' 
			WHERE join_table = 'GT_CUSTOM_DATA' and q_type = 'GT_AT' and join_level = 4;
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