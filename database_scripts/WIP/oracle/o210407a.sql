/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 04/07/2021
   versions: 10.0.0.16
      issue: TWJ-4358
       desc: Adding new Json Field data FOR QATOORACLE interface type.
 New Fields: TransactionOwner.
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o210407a';
  res := update_begin_step(filename, '10.0.0.16');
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
		'UPDATE G_AGENT_OPTIONS SET AGENT_OPTIONS = REPLACE(AGENT_OPTIONS,''"TQAToOracleOptions.Data":{'',''"TQAToOracleOptions.Data":{"TransactionOwner":null,'') 
		 where AGENT_OPTIONS_PK in(SELECT INTERFACE_OPTIONS_PK FROM G_AGENT_STATUS_V WHERE INTERFACE_TYPE = ''QATOORACLE'')';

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