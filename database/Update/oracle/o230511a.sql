/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 05/11/2023
   versions: WEB
      issue: TWJ-1187
       desc: Update QUERY value for active check box 
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  
BEGIN
  filename := 'o230511a';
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
		  
	  
	  UPDATE Q_OP_GROUP
	  SET QUERY = 'select audit_type_code as "VAL", case when r_status = ''A'' then ''T'' else ''F'' end as "VAL2" from am_type a where business_unit in ( :buList ) and a.TYPE_REV = (select MAX(TYPE_REV) from AM_TYPE b where a.BUSINESS_UNIT = b.BUSINESS_UNIT and a.AUDIT_TYPE_CODE = b.AUDIT_TYPE_CODE  )'	
	  WHERE NAME  = 'amType';
      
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