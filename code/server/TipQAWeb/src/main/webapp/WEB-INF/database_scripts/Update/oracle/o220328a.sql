/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 03/28/2022
   versions: 10.0.0.17
   issue: TWJ-7767
   desc: Add new param AllowOrgIdFilteringProject in Json Field data FOR DELTEK
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o220328a';
  res := update_begin_step(filename, '10.0.0.17');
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
		'UPDATE G_AGENT_OPTIONS SET AGENT_OPTIONS = REPLACE(AGENT_OPTIONS,''"TDeltekToQAOptions.Data":{'',''"TDeltekToQAOptions.Data":{"AllowOrgIdFilteringProject":true,'') 
		 where AGENT_OPTIONS_PK in(SELECT INTERFACE_OPTIONS_PK FROM G_AGENT_STATUS_V WHERE SERVICE_TYPE = ''DELTEK'')';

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