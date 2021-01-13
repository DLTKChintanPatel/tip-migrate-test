/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 01/13/2021
   versions: 10.0.0.15
   issue: TWJ-3319
   desc: Remove deleted CA_TYPEs from CA_TYPE_HIST, CA_TYPE_EXT, CA_TYPE_EXT_HIST tables
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o210113a';
  res := update_begin_step(filename, '10.0.0.15');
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
		
		DELETE FROM CA_TYPE_HIST WHERE CA_TYPE_HIST_PK IN  (
			SELECT CA_TYPE_HIST_PK FROM CA_TYPE_HIST  LEFT JOIN CA_TYPE 
			ON CA_TYPE_HIST."TYPE" = CA_TYPE."TYPE"
			AND CA_TYPE_HIST.BUSINESS_UNIT = CA_TYPE.BUSINESS_UNIT
			WHERE CA_TYPE."TYPE" IS NULL
		);

		DELETE FROM CA_TYPE_EXT WHERE CA_TYPE_PK IN (
			SELECT CA_TYPE_EXT.CA_TYPE_PK FROM CA_TYPE_EXT LEFT JOIN CA_TYPE
			ON CA_TYPE_EXT.TYPE_CODE = CA_TYPE."TYPE"
			AND CA_TYPE_EXT.BUSINESS_UNIT = CA_TYPE.BUSINESS_UNIT
			WHERE CA_TYPE."TYPE" IS NULL
		);

		DELETE FROM CA_TYPE_EXT_HIST WHERE CA_TYPE_HIST_PK IN (
			SELECT CA_TYPE_HIST_PK FROM CA_TYPE_EXT_HIST LEFT JOIN CA_TYPE
			ON CA_TYPE_EXT_HIST.TYPE_CODE = CA_TYPE."TYPE"
			AND CA_TYPE_EXT_HIST.BUSINESS_UNIT = CA_TYPE.BUSINESS_UNIT
			WHERE CA_TYPE."TYPE" IS NULL
		);


	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;
	  
    end;
  End If;	 
END;
/
