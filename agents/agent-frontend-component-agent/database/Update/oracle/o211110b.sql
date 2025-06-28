/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: njp
       date: 06/01/2020
   versions: 10.0.0.16
      issue: TWJ-5685
       desc: Added new agent option for Deltek Work Order agent
 New Fields: N/A
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o211110b';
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
	  'UPDATE G_AGENT_OPTIONS  SET AGENT_OPTIONS = REPLACE(AGENT_OPTIONS,'',"ActivateWorkOrderPickList":'','',"ActivateWorkOrderSNAssign":true,"ActivateWOCustomer":true,"ActivateWORouting":true,"ActivateWOBOM":true,"ActivateWorkOrderPickList":'') where AGENT_OPTIONS_PK in(SELECT INTERFACE_OPTIONS_PK FROM G_AGENT_STATUS_V WHERE SERVICE_TYPE = ''DELTEK'' AND INTERFACE_TYPE = ''DELTEKTOQA'' AND AGENT_TYPE = ''WorkOrder'' AND INTERFACE_OPTIONS NOT LIKE ''%ActivateWOCustomer%'')';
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