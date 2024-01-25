/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: njp
       date: 08/19/2020
   versions: 10.0.0.14
      issue: 41748
       desc: Populate the CA_TYPE_PK column in CA_TYPE_HIST where it is blank
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  zNextId NUMBER;
  BusinessUnit varchar2(3 char);
   
  CURSOR business_unit_cursor is 
    SELECT DISTINCT BUSINESS_UNIT FROM G_BUSINESS_UNIT;
BEGIN
  filename := 'o200819c';
  res := update_begin_step(filename, '10.0.0.14');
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
		DECLARE

			bunit VARCHAR2(3 char);
			catype  VARCHAR2(2 char);
			typepk  NUMBER(10,0);

			cursor ca_type_list is
				select ca_type_pk, type, business_unit
					from ca_type
					order by business_unit, type, ca_type_pk;

		BEGIN

			FOR rec in ca_type_list
			LOOP
			
				bunit := rec.business_unit;
				catype := rec.type;
				typepk := rec.ca_type_pk;
				
				update ca_type_hist set ca_type_pk = typepk where type = catype and business_unit = bunit and ca_type_pk is null;

			END LOOP;

			commit;

		END;
	  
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