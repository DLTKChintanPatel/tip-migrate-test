/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 12/20/2022
   versions: 10.0.0.17
      issue: TWJ-8732
       desc: Add default values in columns of a few tables.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  column_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o221220b';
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
      --            Put all SQL statements here
      -- ----------------------------------------------------------------------

         BEGIN
         execute immediate 'ALTER TABLE FME_TYPE MODIFY REQ_TASK_ACTION_DUE_DATE DEFAULT ''T''';
         execute immediate 'ALTER TABLE FME_TYPE MODIFY SEND_TASK_EMAIL_ASSIGNED DEFAULT ''T''';
         execute immediate 'ALTER TABLE FME_TYPE MODIFY SEND_TASK_EMAIL_PRIOR DEFAULT ''F''';
         
         execute immediate 'ALTER TABLE FME_TYPE_HIST MODIFY REQ_TASK_ACTION_DUE_DATE DEFAULT ''T''';
         execute immediate 'ALTER TABLE FME_TYPE_HIST MODIFY SEND_TASK_EMAIL_ASSIGNED DEFAULT ''T''';
         execute immediate 'ALTER TABLE FME_TYPE_HIST MODIFY SEND_TASK_EMAIL_PRIOR DEFAULT ''F''';
         execute immediate 'ALTER TABLE FME_TYPE_HIST MODIFY AUTO_ASSIGN_AUTHOR_WA DEFAULT ''F''';
         execute immediate 'ALTER TABLE FME_TYPE_HIST MODIFY AUTO_ASSIGN_AUTHOR_WCL DEFAULT ''F''';
         execute immediate 'ALTER TABLE FME_TYPE_HIST MODIFY USE_EMAIL_FOR_FME DEFAULT ''T''';
         
        
         execute immediate 'ALTER TABLE G_BUSINESS_UNIT MODIFY ACTIVATE_WO_GROUP_PROCESSING DEFAULT ''F''';
         execute immediate 'ALTER TABLE G_BUSINESS_UNIT MODIFY ACTIVATE_OP_WITNESS DEFAULT ''F''';
        
         execute immediate 'ALTER TABLE G_DASHBOARD_CONFIG MODIFY POINTS_TO_PLOT DEFAULT 100';
         execute immediate 'ALTER TABLE G_DASHBOARD_CONFIG MODIFY POINTS_TO_SAVE DEFAULT 9999';
        
         execute immediate 'ALTER TABLE G_UI_ELEMENTS MODIFY CARRY_FORWARD_DATA DEFAULT ''F''';
        
         execute immediate 'ALTER TABLE RSK_TYPE MODIFY EDIT_OWNER_WO_REVERSE DEFAULT ''F''';
        
         execute immediate 'ALTER TABLE RSK_TYPE MODIFY STATUS_FOR_TASK_EMAIL DEFAULT ''P''';
        
         execute immediate 'ALTER TABLE RSK_TYPE_HIST MODIFY EDIT_OWNER_WO_REVERSE DEFAULT ''F''';
        
         execute immediate 'ALTER TABLE RSK_TYPE_HIST MODIFY STATUS_FOR_TASK_EMAIL DEFAULT ''P''';
       
         execute immediate 'ALTER TABLE SN_SETUP MODIFY PRVNT_DEV_APPR_INCOMP_WO_ROUTE DEFAULT ''F''';
        
         execute immediate 'ALTER TABLE STG_ASL_STATUS MODIFY STATUS DEFAULT ''A''';
       
         execute immediate 'ALTER TABLE STG_LOCATION_CODES MODIFY HOST_MRP_TYPE DEFAULT ''TIPQA''';
        
         execute immediate 'ALTER TABLE STG_REPAIR_ORDER MODIFY HOST_MRP_TYPE DEFAULT ''TIPQA''';
        
         execute immediate 'ALTER TABLE STG_SN_CONFIG MODIFY TRANS_TYPE DEFAULT ''A''';
        EXCEPTION
          WHEN column_not_exists THEN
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