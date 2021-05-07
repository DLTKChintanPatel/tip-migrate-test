/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/05/2021
   versions: 10.0.0.16
      issue: TWJ-5175
       desc: Populate Route code and route number for spec inst which have them blank
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  RouteCode varchar2(32 char);
  RouteNumber NUMBER;
  SnSpecInstPk NUMBER;
   
  CURSOR sn_spec_inst_cursor is 
    SELECT grc.ROUTE_CODE, grc.ROUTE_NUMBER, ssi.SN_SPEC_INSTRUCTIONS_PK FROM SN_SPEC_INSTRUCTIONS ssi 
	LEFT JOIN SN_SPEC_INSTRUCTIONS_EXT ssie 
	ON ssie.SPEC_INST_SN = ssi.SPEC_INST_SN 
	AND ssie.SPEC_INST_REV = ssi.SPEC_INST_REV 
	AND ssie.BUSINESS_UNIT = ssi.BUSINESS_UNIT
	LEFT JOIN G_ROUTE_CODE grc
	ON grc.PLAN_NUMBER = ssie.PLAN_NUMBER 
	AND  grc.PLAN_REVISION = ssie.PLAN_REVISION 
	AND grc.BUSINESS_UNIT = ssie.BUSINESS_UNIT
	AND grc.R_STATUS = 'A'
	WHERE ssi.ROUTE_CODE IS NULL
	AND ssie.PLAN_NUMBER != 0; 
    
BEGIN
  filename := 'o210505a';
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
	  OPEN sn_spec_inst_cursor; 
	   LOOP 
	   FETCH sn_spec_inst_cursor into RouteCode, RouteNumber, SnSpecInstPk; 
		  EXIT WHEN sn_spec_inst_cursor%notfound;    
		DECLARE ip_pwAdmin_exits number := 0;
		BEGIN
		   UPDATE SN_SPEC_INSTRUCTIONS 
		   SET ROUTE_CODE = RouteCode, ROUTE_NUMBER = RouteNumber
		   WHERE SN_SPEC_INSTRUCTIONS_PK = SnSpecInstPk;
		END;
	   END LOOP; 
	   CLOSE sn_spec_inst_cursor; 
	  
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