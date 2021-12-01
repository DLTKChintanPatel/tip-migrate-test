/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Chintan
       date: 11/30/2021
   versions: 10.0.0.16
      issue: TWJ-5802
      desc:  Create index NC_DISP_MANAGER002 on NC_DISP_MANAGER.
			 Create index NC_DISP_MANAGER_HIST002 on NC_DISP_MANAGER_HIST.
			 Create index NC_CUSTOM_DATA001, NC_CUSTOM_DATA002 on NC_CUSTOM_DATA.
			 Create index NC_APPR003 on NC_APPR.
			 Create index NC_HOLD_REL001 on NC_HOLD_REL.
			 Create index MATERIAL_EXPIR_SUP_OVERRIDE_001 on MATERIAL_EXPIR_SUP_OVERRIDE.
		     Create index NONCONFORM013, NONCONFORM014, NONCONFORM015, NONCONFORM016 on NONCONFORM.
			 Create index IP_TYPE002 on IP_TYPE.
			 Create index IP_TRANSACT003, IP_TRANSACT004 on IP_TRANSACT.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o211130c';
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

    BEGIN
      Execute Immediate 'CREATE INDEX "NC_DISP_MANAGER002" ON "NC_DISP_MANAGER" ("NCSN", "BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      Execute Immediate 'CREATE INDEX "NC_DISP_MANAGER_HIST002" ON "NC_DISP_MANAGER_HIST" ("NCSN", "BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;

    BEGIN
      Execute Immediate 'CREATE INDEX "NC_CUSTOM_DATA001" ON "NC_CUSTOM_DATA" ("BUSINESS_UNIT", "NCSN", "SCREEN_NAME", "NC_LETTER", "NC_LINE", "ELEMENT_ID")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      Execute Immediate 'CREATE INDEX "NC_CUSTOM_DATA002" ON "NC_CUSTOM_DATA" ("BUSINESS_UNIT", "NCSN", "SCREEN_NAME", "ELEMENT_ID", "REVISION")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      Execute Immediate 'CREATE INDEX "NC_APPR003" ON "NC_APPR" ("NCSN", "BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      Execute Immediate 'CREATE INDEX "NC_HOLD_REL001" ON "NC_HOLD_REL" ("NCSN", "BUSINESS_UNIT", "REVISION")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      Execute Immediate 'CREATE INDEX "MATERIAL_EXPIR_SUP_OVERRIDE_001" ON "MATERIAL_EXPIR_SUP_OVERRIDE" ("MOD_LINK_FROM", "MOD_LINK_PK", "BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      Execute Immediate 'CREATE INDEX "NONCONFORM013" ON "NONCONFORM" ("NC_SUPPLIER", "BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      Execute Immediate 'CREATE INDEX "NONCONFORM014" ON "NONCONFORM" ("NC_TYPE", "BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      Execute Immediate 'CREATE INDEX "NONCONFORM015" ON "NONCONFORM" ("NCNUMBER", "BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      Execute Immediate 'CREATE INDEX "NONCONFORM016" ON "NONCONFORM" ("WORK_ORDER", "BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      Execute Immediate 'CREATE INDEX "IP_TYPE002" ON "IP_TYPE" ("TYPE_CODE", "R_STATUS", "BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      Execute Immediate 'CREATE INDEX "IP_TRANSACT003" ON "IP_TRANSACT" ("IPSN", "BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      Execute Immediate 'CREATE INDEX "IP_TRANSACT004" ON "IP_TRANSACT" ("IPSN", "BUSINESS_UNIT", "R_STATUS")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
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
