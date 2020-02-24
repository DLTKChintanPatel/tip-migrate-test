/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 01/28/2020
      issue: TQ-1953
       desc: Populate MRP_ROUTE_REV and ALTERNATE of G_ROUTE_OPERATION_STEPS AND SN_SPEC_INSTRUCTIONS from matching G_ROUTE_CODE
*/		   

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200129e';
  res := update_begin_step(filename, '10.0.0.10');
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
		SET    ( MRP_ROUTE_REV, ALTERNATE ) = (SELECT MRP_ROUTE_REV, 
													  ALTERNATE 
											   FROM   G_ROUTE_CODE 
											   WHERE 
					  G_ROUTE_CODE.ROUTE_CODE = G_ROUTE_OPERATION_STEPS.ROUTE_CODE 
					  AND G_ROUTE_CODE.BUSINESS_UNIT = 
						  G_ROUTE_OPERATION_STEPS.BUSINESS_UNIT 
					  AND G_ROUTE_CODE.ROUTE_NUMBER = 
						  G_ROUTE_OPERATION_STEPS.ROUTE_NUMBER 
					  AND G_ROUTE_CODE.ROUTING_SEQUENCE_ID = 
						  G_ROUTE_OPERATION_STEPS.ROUTING_SEQUENCE_ID 
					  AND G_ROUTE_CODE.PLAN_NUMBER = G_ROUTE_OPERATION_STEPS.PLAN_NUMBER 
					  AND G_ROUTE_CODE.PLAN_REVISION = 
						  G_ROUTE_OPERATION_STEPS.PLAN_REVISION 
					  AND G_ROUTE_CODE.ROUTE_REV = G_ROUTE_OPERATION_STEPS.ROUTE_REV)';
		
		Execute Immediate		
		'UPDATE
			SN_SPEC_INSTRUCTIONS
		SET
			( MRP_ROUTE_REV,
			ALTERNATE )= (
			SELECT
				MRP_ROUTE_REV,
				ALTERNATE
			FROM
				G_ROUTE_CODE A,
				SN_SPEC_INSTRUCTIONS_EXT
			WHERE
				A.ROUTE_CODE = SN_SPEC_INSTRUCTIONS.ROUTE_CODE
				AND A.BUSINESS_UNIT = SN_SPEC_INSTRUCTIONS.BUSINESS_UNIT
				AND A.ROUTE_NUMBER = SN_SPEC_INSTRUCTIONS.ROUTE_NUMBER
				AND A.PLAN_NUMBER = SN_SPEC_INSTRUCTIONS_EXT.PLAN_NUMBER
				AND A.PLAN_REVISION = SN_SPEC_INSTRUCTIONS_EXT.PLAN_REVISION
				AND SN_SPEC_INSTRUCTIONS.SPEC_INST_SN = SN_SPEC_INSTRUCTIONS_EXT.SPEC_INST_SN
				AND SN_SPEC_INSTRUCTIONS.BUSINESS_UNIT = SN_SPEC_INSTRUCTIONS_EXT.BUSINESS_UNIT
				AND SN_SPEC_INSTRUCTIONS.SPEC_INST_REV = SN_SPEC_INSTRUCTIONS_EXT.SPEC_INST_REV
			AND A.ROUTE_REV = (
			SELECT
				MAX(ROUTE_REV)
			FROM
				G_ROUTE_CODE B
			WHERE
				A.ROUTE_CODE = B.ROUTE_CODE
				AND A.BUSINESS_UNIT = B.BUSINESS_UNIT
				AND A.ROUTE_NUMBER = B.ROUTE_NUMBER
				AND A.ROUTING_SEQUENCE_ID = B.ROUTING_SEQUENCE_ID
				AND A.PLAN_NUMBER = B.PLAN_NUMBER
				AND A.PLAN_REVISION = B.PLAN_REVISION))';
							   
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;
	  
    end;
  End If;	 
END;
/
