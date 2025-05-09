/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 05/09/2025
   versions: 10.19.2
      issue: 2362178
       desc: Add "Host Last Import Date" in SM > Supplier Management Query Builder Dropdown and Quick Find Dropdown
 */
DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm250509a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19.2';
if @res = 1
BEGIN
  PRINT 'skipped ' + @filename 
  RETURN
END
Else
BEGIN
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

      BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
        VALUES (1437, 'HOST_LAST_IMPORT_DATE', 'SUPPLIER_INFO_GROUP', 'date', 'G_VENDOR.HOST_LAST_IMPORT_DATE', 'F');
      END;

      BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) 
        VALUES ('SM', 1437, 140, 'SUPPLIER_INFO_GROUP', 'date', null, null);
      END;
    
      BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, MRU_NAME, MODAL_NAME)
        VALUES ('SM', 1437, 14, null, null);
      END;
  
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
END
go