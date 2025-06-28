/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Enosis
   date: 03/11/2025
   versions: 10.19
   issue: 2320237
   desc: INSERT FOR G_VENDOR_SURVEY IN Q_JOIN
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
BEGIN
  filename := 'o250311a';
  res := update_begin_step(filename, '10.19');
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

        select count(1) INTO cnt from q_join where join_table = 'G_VENDOR_SURVEY' and q_type = 'SM' and join_level = 1;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('G_VENDOR_SURVEY', 'SM', 'LEFT JOIN G_VENDOR_SURVEY ON G_VENDOR_SITES.V_NUMBER = G_VENDOR_SURVEY.SUPPLIER AND G_VENDOR_SITES.SITE_CODE = G_VENDOR_SURVEY.SITE_CODE AND G_VENDOR_SITES.BUSINESS_UNIT = G_VENDOR_SURVEY.BUSINESS_UNIT ', 1);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'LEFT JOIN G_VENDOR_SURVEY ON G_VENDOR_SITES.V_NUMBER = G_VENDOR_SURVEY.SUPPLIER AND G_VENDOR_SITES.SITE_CODE = G_VENDOR_SURVEY.SITE_CODE AND G_VENDOR_SITES.BUSINESS_UNIT = G_VENDOR_SURVEY.BUSINESS_UNIT ' 
			WHERE join_table = 'G_VENDOR_SURVEY' and q_type = 'SM' and join_level = 1;
		end;
		END IF;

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