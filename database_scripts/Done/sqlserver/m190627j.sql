/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/27/2019
   versions: WEB
      issue: 
       desc: Add additional options to Query Builder
 New Fields: 
*/
DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190627j'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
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
	INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(829, 'STORAGE_TYPE', 'GT_MASTER_GROUP', 'text', 'GT_MASTER.STORAGE_TYPE');
	INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(830, 'SUB_TIER_SUPPLIER_NAME', 'RI_INFO_GROUP', 'text', 'RI_SUBTIER_ASSOCIATION.SUB_TIER_SUPPLIER_NAME');
	INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(831, 'SUB_TIER_SUPPLIER_NUMBER', 'RI_INFO_GROUP', 'text', 'RI_SUBTIER_ASSOCIATION.SUB_TIER_SUPPLIER_NUMBER');
	INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES('GT_MS', 829, 42, 'GT_MASTER_GROUP');
	INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES('RI', 830, 48, 'RI_INFO_GROUP');
	INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES('RI', 831, 49, 'RI_INFO_GROUP');

	INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES('coolerExpirationDate', 'SN', 'COOLER_EXPIRATION_DATE', 12, 'datetime' );
	INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES('remainingCoolerMinutes', 'SN', 'REMAINING_COOLER_MINUTES', 13, 'numeric' );
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go	
