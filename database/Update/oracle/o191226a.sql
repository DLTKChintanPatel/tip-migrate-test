/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis Solutions
       date: 12/22/2019
      issue: 1597
       desc: Make OPERATION_CODE uppercase in G_ROUTE_OPERATION_STEPS, G_OPERATION, G_OPERATION_HIST, G_OPERATION_EXT, SN_SPEC_INSTRUCTIONS, G_WORK_ORDER_OPERATION_STEPS
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o191226a';
  res := update_begin_step(filename, '10.0.0.09');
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
		'UPDATE G_ROUTE_OPERATION_STEPS
		SET OPERATION_CODE = UPPER(OPERATION_CODE)
		WHERE G_ROUTE_OPERATION_STEPS_PK IN(
		Select G_ROUTE_OPERATION_STEPS_PK from G_ROUTE_OPERATION_STEPS
		WHERE HOST_MRP_TYPE = ''ORACLE'' AND OPERATION_CODE != UPPER(OPERATION_CODE)
		)';

		Execute Immediate
		'UPDATE G_OPERATION
		SET OPERATION_CODE = UPPER(OPERATION_CODE)
		WHERE G_OPERATION_PK IN(
		Select G_OPERATION_PK from G_OPERATION
		WHERE HOST_MRP_TYPE = ''ORACLE'' AND OPERATION_CODE != UPPER(OPERATION_CODE)
		)';
		
		Execute Immediate
		'UPDATE G_OPERATION_HIST
		SET OPERATION_CODE = UPPER(OPERATION_CODE)
		WHERE G_OPERATION_HIST_PK IN(
		Select G_OPERATION_HIST_PK from G_OPERATION_HIST
		WHERE HOST_MRP_TYPE = ''ORACLE'' AND OPERATION_CODE != UPPER(OPERATION_CODE)
		)';

		Execute Immediate
		'UPDATE G_OPERATION_EXT
		SET OPERATION_CODE = UPPER(OPERATION_CODE)
		WHERE G_OPERATION_PK IN(
		Select ext.G_OPERATION_PK from G_OPERATION_EXT ext
		INNER JOIN G_OPERATION op ON op.G_OPERATION_PK = ext.G_OPERATION_PK
		WHERE  op.G_OPERATION_PK = ext.G_OPERATION_PK AND op.HOST_MRP_TYPE = ''ORACLE'' AND ext.OPERATION_CODE != UPPER(ext.OPERATION_CODE)
		)';
	
		Execute Immediate
		'UPDATE SN_SPEC_INSTRUCTIONS
		SET OPERATION_CODE = UPPER(OPERATION_CODE)
		WHERE SN_SPEC_INSTRUCTIONS_PK IN(
		Select sn.SN_SPEC_INSTRUCTIONS_PK from SN_SPEC_INSTRUCTIONS sn
		INNER JOIN SN_SPEC_INSTRUCTIONS_EXT snExt ON sn.SN_SPEC_INSTRUCTIONS_PK = snExt.SN_SPEC_INSTRUCTIONS_PK
		INNER JOIN G_ROUTE_OPERATION_STEPS op
		ON op.OPERATION_CODE = sn.OPERATION_CODE AND op.PLAN_NUMBER = snExt.PLAN_NUMBER AND op.PLAN_REVISION = snExt.PLAN_REVISION
		WHERE HOST_MRP_TYPE = ''ORACLE'' AND sn.OPERATION_CODE != UPPER(sn.OPERATION_CODE)
		)';
		
		Execute Immediate
		'UPDATE G_WORK_ORDER_OPERATION_STEPS
		SET OPERATION_CODE = UPPER(OPERATION_CODE)
		WHERE G_WORK_ORDER_OPER_STEPS_PK IN(
		Select G_WORK_ORDER_OPER_STEPS_PK from G_WORK_ORDER_OPERATION_STEPS
		WHERE HOST_MRP_TYPE = ''ORACLE'' AND OPERATION_CODE != UPPER(OPERATION_CODE)
		)';
		
		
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

