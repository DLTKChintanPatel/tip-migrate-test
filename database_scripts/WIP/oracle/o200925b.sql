/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/25/2020
   versions: WEB
      issue: TWJ-1060
       desc: Add new column DATE_EFFECTIVENESS_DUE,DFLT_EFFECTIVENESS_DAYS,USE_DATE_EFFECTIVENSS_DUE in table CORRECT, CORRECT_HIST, CA_TYPE_EXT, CA_TYPE_EXT_HIST
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200925b';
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
		Execute Immediate
		'ALTER TABLE CORRECT ADD DATE_EFFECTIVENESS_DUE DATE';

		Execute Immediate
		'ALTER TABLE CORRECT_HIST ADD DATE_EFFECTIVENESS_DUE DATE';

		Execute Immediate
		'ALTER TABLE CA_TYPE_EXT ADD DFLT_EFFECTIVENESS_DAYS NUMBER(10,0)';

		Execute Immediate
		'ALTER TABLE CA_TYPE_EXT_HIST ADD DFLT_EFFECTIVENESS_DAYS NUMBER(10,0)';

		Execute Immediate
		'ALTER TABLE CA_TYPE_EXT ADD USE_DATE_EFFECTIVENSS_DUE VARCHAR2(1)';

		Execute Immediate
		'ALTER TABLE CA_TYPE_EXT_HIST ADD USE_DATE_EFFECTIVENSS_DUE VARCHAR2(1)';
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