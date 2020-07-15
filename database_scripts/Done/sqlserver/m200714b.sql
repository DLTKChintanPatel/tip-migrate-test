/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 07/14/2020
   versions: 10.0.0.14
   issue: TWJ-622
   desc: show options for "Contains In List" for MRP Status, Supplier Status, Part Number Status, Capability code and Survey Approval Class in query builder of SM
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm200714b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.14';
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
		
		UPDATE Q_OPERATION 
        SET DISPLAY_KEY = 'TEXT_CONTAINED_IN_LIST', TEMPLATE = 'col in (snip)', VALUE_TYPE = 'choicemulti' 
        WHERE ID = '152';
		
        UPDATE Q_FIELD SET  Q_OP_GROUP_NAME='smSupplierStatus' WHERE ID = 7;

        select @cnt = count(1) from Q_OPERATION where id = '320';
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES('320', 'TEXT_CONTAINED_IN_LIST', 'smSupplierStatus', 'col in (snip)', 'choicemulti', 'T');
        End;
        
        select @cnt = count(1) from Q_OPERATION where id = '321';
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES('321', 'WHICH_IS_BLANK', 'smSupplierStatus', '(col is null or col = '''')', 'text', 'F');
        End;
        
        select @cnt = count(1) from Q_OP_GROUP where NAME = 'smSupplierStatus';
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OP_GROUP(NAME, QUERY)VALUES('smSupplierStatus', 'select supplier_status as "VAL" from SR_VALID_STATUS where business_unit in ( :buList ) and R_STATUS = ''A'' and APPLIES_TO_SUPPLIER = ''T'' order by supplier_status');
        End;


        UPDATE Q_FIELD SET  Q_OP_GROUP_NAME = 'pnSupplierStatus' WHERE ID = 14;
        
        select @cnt = count(1) from Q_OPERATION where id = '322';
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES('322', 'TEXT_CONTAINED_IN_LIST', 'pnSupplierStatus', 'col in (snip)', 'choicemulti', 'T');
        End;
        
        select @cnt = count(1) from Q_OPERATION where id = '323';
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES('323', 'WHICH_IS_BLANK', 'pnSupplierStatus', '(col is null or col = '''')', 'text', 'F');
        End;
        
        select @cnt = count(1) from Q_OP_GROUP where NAME = 'pnSupplierStatus';
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OP_GROUP(NAME, QUERY)VALUES('pnSupplierStatus', 'select supplier_status as "VAL" from SR_VALID_STATUS where business_unit in ( :buList ) and R_STATUS = ''A'' and APPLIES_TO_PART = ''T'' order by supplier_status');
        End;

        UPDATE Q_FIELD SET  Q_OP_GROUP_NAME='capabilityCode' WHERE ID=20;
        
        select @cnt = count(1) from Q_OPERATION where id = '324';
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES('324', 'TEXT_CONTAINED_IN_LIST', 'capabilityCode', 'col in (snip)', 'choicemulti', 'T');
        End;
        
        select @cnt = count(1) from Q_OPERATION where id = '325';
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES('325', 'WHICH_IS_BLANK', 'capabilityCode', '(col is null or col = '''')', 'text', 'F');
        End;
        
        select @cnt = count(1) from Q_OP_GROUP where NAME = 'capabilityCode';
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OP_GROUP(NAME, QUERY)VALUES('capabilityCode', 'select STATUS_CODE as "VAL" from SR_P_CODE_STATUS where business_unit in ( :buList ) and R_STATUS = ''A'' order by STATUS_CODE');
        End;
    
        UPDATE Q_FIELD SET  Q_OP_GROUP_NAME='supApvlCls' WHERE ID=321;
        
        select @cnt = count(1) from Q_OPERATION where id = '326';
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES('326', 'TEXT_CONTAINED_IN_LIST', 'supApvlCls', 'col in (snip)', 'choicemulti', 'T');
        End;
        
        select @cnt = count(1) from Q_OPERATION where id = '327';
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES('327', 'WHICH_IS_BLANK', 'supApvlCls', '(col is null or col = '''')', 'text', 'F');
        End;
        
        select @cnt = count(1) from Q_OP_GROUP where NAME = 'supApvlCls';
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OP_GROUP(NAME, QUERY)VALUES('supApvlCls', 'select APP_CLASS as "VAL" from G_APP_CLASS where business_unit in ( :buList ) and R_STATUS = ''A'' order by APP_CLASS');
        End;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
