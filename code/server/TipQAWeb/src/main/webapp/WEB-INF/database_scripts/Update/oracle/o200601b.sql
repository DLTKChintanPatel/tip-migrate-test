/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 06/01/2020
   versions: 10.0.0.13
      issue: TQ-2903
       desc: 
 New Fields: For Removal unnecessary Json Field data FOR TIPQA, DELTEK
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200601b';
  res := update_begin_step(filename, '10.0.0.13');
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
	  'UPDATE G_AGENT_OPTIONS  SET AGENT_OPTIONS = REPLACE(AGENT_OPTIONS,'',"SNAssignTransTypeList":[]'','''') where AGENT_OPTIONS_PK in(SELECT INTERFACE_OPTIONS_PK FROM G_AGENT_STATUS_V WHERE SERVICE_TYPE = ''DELTEK'' OR SERVICE_TYPE = ''TIPQA'')';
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