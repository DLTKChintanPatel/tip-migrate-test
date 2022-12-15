/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 14/12/2022
   versions: 10.0.0.17
   issue: TWJ-8732
   desc:  Adding default values for columns of a few tables.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm221214a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
if @res = 1
Begin
  PRINT 'skipped ' + @filename 
  RETURN
End
Else
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------	

  SET @ex = dbo.columnExists('FME_TYPE', 'REQ_TASK_ACTION_DUE_DATE');
  IF @ex > 0
  BEGIN   
       UPDATE FME_TYPE SET REQ_TASK_ACTION_DUE_DATE = 'T' WHERE REQ_TASK_ACTION_DUE_DATE IS NULL;
	   ALTER TABLE FME_TYPE ADD DEFAULT 'T' FOR REQ_TASK_ACTION_DUE_DATE; 
            
  END;
   
   SET @ex = dbo.columnExists('FME_TYPE', 'SEND_TASK_EMAIL_ASSIGNED');
   IF @ex > 0
    BEGIN            
        UPDATE FME_TYPE SET SEND_TASK_EMAIL_ASSIGNED = 'T' WHERE SEND_TASK_EMAIL_ASSIGNED IS NULL;
        ALTER TABLE FME_TYPE ADD DEFAULT 'T' FOR SEND_TASK_EMAIL_ASSIGNED;  
    END;
   
   SET @ex = dbo.columnExists('FME_TYPE', 'SEND_TASK_EMAIL_PRIOR');
   IF @ex > 0
    BEGIN            
        UPDATE FME_TYPE SET SEND_TASK_EMAIL_PRIOR = 'F' WHERE SEND_TASK_EMAIL_PRIOR IS NULL;
        ALTER TABLE FME_TYPE ADD DEFAULT 'F' FOR SEND_TASK_EMAIL_PRIOR;  
    END;
   
   SET @ex = dbo.columnExists('FME_TYPE_HIST', 'REQ_TASK_ACTION_DUE_DATE');
   IF @ex > 0
    BEGIN            
        UPDATE FME_TYPE_HIST SET REQ_TASK_ACTION_DUE_DATE = 'T' WHERE REQ_TASK_ACTION_DUE_DATE IS NULL;
        ALTER TABLE FME_TYPE_HIST ADD DEFAULT 'T' FOR REQ_TASK_ACTION_DUE_DATE;  
    END;
   
   SET @ex = dbo.columnExists('FME_TYPE_HIST', 'SEND_TASK_EMAIL_ASSIGNED');
   IF @ex > 0
    BEGIN            
        UPDATE FME_TYPE_HIST SET SEND_TASK_EMAIL_ASSIGNED = 'T' WHERE SEND_TASK_EMAIL_ASSIGNED IS NULL;
        ALTER TABLE FME_TYPE_HIST ADD DEFAULT 'T' FOR SEND_TASK_EMAIL_ASSIGNED;  
    END;
   
   SET @ex = dbo.columnExists('FME_TYPE_HIST', 'SEND_TASK_EMAIL_PRIOR');
   IF @ex > 0
    BEGIN            
        UPDATE FME_TYPE_HIST SET SEND_TASK_EMAIL_PRIOR = 'F' WHERE SEND_TASK_EMAIL_PRIOR IS NULL;
        ALTER TABLE FME_TYPE_HIST ADD DEFAULT 'F' FOR SEND_TASK_EMAIL_PRIOR;  
    END;
   
   SET @ex = dbo.columnExists('FME_TYPE_HIST', 'AUTO_ASSIGN_AUTHOR_WA');
   IF @ex > 0
    BEGIN            
        UPDATE FME_TYPE_HIST SET AUTO_ASSIGN_AUTHOR_WA = 'F' WHERE AUTO_ASSIGN_AUTHOR_WA IS NULL;
        ALTER TABLE FME_TYPE_HIST ADD DEFAULT 'F' FOR AUTO_ASSIGN_AUTHOR_WA;  
    END;
   
   SET @ex = dbo.columnExists('FME_TYPE_HIST', 'AUTO_ASSIGN_AUTHOR_WCL');
   IF @ex > 0
    BEGIN            
        UPDATE FME_TYPE_HIST SET AUTO_ASSIGN_AUTHOR_WCL = 'F' WHERE AUTO_ASSIGN_AUTHOR_WCL IS NULL;
        ALTER TABLE FME_TYPE_HIST ADD DEFAULT 'F' FOR AUTO_ASSIGN_AUTHOR_WCL;  
    END;
   
   SET @ex = dbo.columnExists('FME_TYPE_HIST', 'USE_EMAIL_FOR_FME');
   IF @ex > 0
    BEGIN            
        UPDATE FME_TYPE_HIST SET USE_EMAIL_FOR_FME = 'T' WHERE USE_EMAIL_FOR_FME IS NULL;
        ALTER TABLE FME_TYPE_HIST ADD DEFAULT 'T' FOR USE_EMAIL_FOR_FME;  
    END;
   
   SET @ex = dbo.columnExists('G_BUSINESS_UNIT', 'ACTIVATE_WO_GROUP_PROCESSING');
   IF @ex > 0
    BEGIN            
        UPDATE G_BUSINESS_UNIT SET ACTIVATE_WO_GROUP_PROCESSING = 'F' WHERE ACTIVATE_WO_GROUP_PROCESSING IS NULL;
        ALTER TABLE G_BUSINESS_UNIT ADD DEFAULT 'F' FOR ACTIVATE_WO_GROUP_PROCESSING;  
    END;
   
   SET @ex = dbo.columnExists('G_BUSINESS_UNIT', 'ACTIVATE_OP_WITNESS');
   IF @ex > 0
    BEGIN            
        UPDATE G_BUSINESS_UNIT SET ACTIVATE_OP_WITNESS = 'F' WHERE ACTIVATE_OP_WITNESS IS NULL;
        ALTER TABLE G_BUSINESS_UNIT ADD DEFAULT 'F' FOR ACTIVATE_OP_WITNESS;  
    END;
   
   SET @ex = dbo.columnExists('G_DASHBOARD_CONFIG', 'POINTS_TO_PLOT');
   IF @ex > 0
    BEGIN            
        UPDATE G_DASHBOARD_CONFIG SET POINTS_TO_PLOT = 100 WHERE POINTS_TO_PLOT IS NULL;
        ALTER TABLE G_DASHBOARD_CONFIG ADD DEFAULT 100 FOR POINTS_TO_PLOT;  
    END;
   
   SET @ex = dbo.columnExists('G_DASHBOARD_CONFIG', 'POINTS_TO_SAVE');
   IF @ex > 0
    BEGIN            
        UPDATE G_DASHBOARD_CONFIG SET POINTS_TO_SAVE = 9999 WHERE POINTS_TO_SAVE IS NULL;
        ALTER TABLE G_DASHBOARD_CONFIG ADD DEFAULT 9999 FOR POINTS_TO_SAVE;  
    END;
   
   SET @ex = dbo.columnExists('G_UI_ELEMENTS', 'CARRY_FORWARD_DATA');
   IF @ex > 0
    BEGIN            
        UPDATE G_UI_ELEMENTS SET CARRY_FORWARD_DATA = 'F' WHERE CARRY_FORWARD_DATA IS NULL;
        ALTER TABLE G_UI_ELEMENTS ADD DEFAULT 'F' FOR CARRY_FORWARD_DATA;  
    END;
   
   SET @ex = dbo.columnExists('RSK_TYPE', 'EDIT_OWNER_WO_REVERSE');
   IF @ex > 0
    BEGIN            
        UPDATE RSK_TYPE SET EDIT_OWNER_WO_REVERSE = 'F' WHERE EDIT_OWNER_WO_REVERSE IS NULL;
        ALTER TABLE RSK_TYPE ADD DEFAULT 'F' FOR EDIT_OWNER_WO_REVERSE;  
    END;
   
   SET @ex = dbo.columnExists('RSK_TYPE', 'STATUS_FOR_TASK_EMAIL');
   IF @ex > 0
    BEGIN            
        UPDATE RSK_TYPE SET STATUS_FOR_TASK_EMAIL = 'P' WHERE STATUS_FOR_TASK_EMAIL IS NULL;
        ALTER TABLE RSK_TYPE ADD DEFAULT 'P' FOR STATUS_FOR_TASK_EMAIL;  
    END;
   
   SET @ex = dbo.columnExists('RSK_TYPE_HIST', 'EDIT_OWNER_WO_REVERSE');
   IF @ex > 0
    BEGIN            
        UPDATE RSK_TYPE_HIST SET EDIT_OWNER_WO_REVERSE = 'F' WHERE EDIT_OWNER_WO_REVERSE IS NULL;
        ALTER TABLE RSK_TYPE_HIST ADD DEFAULT 'F' FOR EDIT_OWNER_WO_REVERSE;  
    END;
   
   SET @ex = dbo.columnExists('RSK_TYPE_HIST', 'STATUS_FOR_TASK_EMAIL');
   IF @ex > 0
    BEGIN            
        UPDATE RSK_TYPE_HIST SET STATUS_FOR_TASK_EMAIL = 'P' WHERE STATUS_FOR_TASK_EMAIL IS NULL;
        ALTER TABLE RSK_TYPE_HIST ADD DEFAULT 'P' FOR STATUS_FOR_TASK_EMAIL;  
    END;
   
   SET @ex = dbo.columnExists('SN_SETUP', 'PRVNT_DEV_APPR_INCOMP_WO_ROUTE');
   IF @ex > 0
    BEGIN            
        UPDATE SN_SETUP SET PRVNT_DEV_APPR_INCOMP_WO_ROUTE = 'F' WHERE PRVNT_DEV_APPR_INCOMP_WO_ROUTE IS NULL;
        ALTER TABLE SN_SETUP ADD DEFAULT 'F' FOR PRVNT_DEV_APPR_INCOMP_WO_ROUTE;  
    END;
   
   SET @ex = dbo.columnExists('STG_ASL_STATUS', 'STATUS');
   IF @ex > 0
    BEGIN            
        UPDATE STG_ASL_STATUS SET STATUS = 'A' WHERE STATUS IS NULL;
        ALTER TABLE STG_ASL_STATUS ADD DEFAULT 'A' FOR STATUS;  
    END;
   
   SET @ex = dbo.columnExists('STG_LOCATION_CODES', 'HOST_MRP_TYPE');
   IF @ex > 0
    BEGIN            
        UPDATE STG_LOCATION_CODES SET HOST_MRP_TYPE = 'TIPQA' WHERE HOST_MRP_TYPE IS NULL;
        ALTER TABLE STG_LOCATION_CODES ADD DEFAULT 'TIPQA' FOR HOST_MRP_TYPE;  
    END;
   
   SET @ex = dbo.columnExists('STG_REPAIR_ORDER', 'HOST_MRP_TYPE');
   IF @ex > 0
    BEGIN            
        UPDATE STG_REPAIR_ORDER SET HOST_MRP_TYPE = 'TIPQA' WHERE HOST_MRP_TYPE IS NULL;
        ALTER TABLE STG_REPAIR_ORDER ADD DEFAULT 'TIPQA' FOR HOST_MRP_TYPE;  
    END;
   
   SET @ex = dbo.columnExists('STG_SN_CONFIG', 'TRANS_TYPE');
   IF @ex > 0
    BEGIN            
        UPDATE STG_SN_CONFIG SET TRANS_TYPE = 'A' WHERE TRANS_TYPE IS NULL;
        ALTER TABLE STG_SN_CONFIG ADD DEFAULT 'A' FOR TRANS_TYPE;  
    END;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
