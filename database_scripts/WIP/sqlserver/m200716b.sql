/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/16/2020
    versions: 10.0.0.14
      issue: TWJ-532
       desc: Adding new query builder field and removing unused query builder field for supplier master
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm200716b'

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
	
	select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'SM' and Q_FIELD_ID = 901;
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(901, 'ENTID_LD_DO_DAAC', 'SUPPLIER_INFO_GROUP', 'text', 'G_VENDOR_SITES.ENTID_LD_DO_DAAC', 'F');
	End;
	
	select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'SM' and Q_FIELD_ID = 15;
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES('SM', 15, 48, 'SUPPLIER_INFO_GROUP');
	End;
	
	select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'SM' and Q_FIELD_ID = 16;
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES('SM', 16, 49, 'SUPPLIER_INFO_GROUP');
	End;
	
	select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'SM' and Q_FIELD_ID = 901;
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES('SM', 901, 50, 'SUPPLIER_INFO_GROUP');
	End;
	
	DELETE FROM Q_TYPE_FIELDS WHERE Q_TYPE='SM' AND Q_FIELD_ID = 324;
	DELETE FROM Q_TYPE_FIELDS WHERE Q_TYPE='SM' AND Q_FIELD_ID = 325;
	DELETE FROM Q_TYPE_FIELDS WHERE Q_TYPE='SM' AND Q_FIELD_ID = 326;
	DELETE FROM Q_TYPE_FIELDS WHERE Q_TYPE='SM' AND Q_FIELD_ID = 327;
	DELETE FROM Q_TYPE_FIELDS WHERE Q_TYPE='SM' AND Q_FIELD_ID = 328;
	DELETE FROM Q_TYPE_FIELDS WHERE Q_TYPE='SM' AND Q_FIELD_ID = 329;
	DELETE FROM Q_TYPE_FIELDS WHERE Q_TYPE='SM' AND Q_FIELD_ID = 330;
	DELETE FROM Q_TYPE_FIELDS WHERE Q_TYPE='SM' AND Q_FIELD_ID = 331;
	DELETE FROM Q_TYPE_FIELDS WHERE Q_TYPE='SM' AND Q_FIELD_ID = 332;
	DELETE FROM Q_TYPE_FIELDS WHERE Q_TYPE='SM' AND Q_FIELD_ID = 333;
	DELETE FROM Q_TYPE_FIELDS WHERE Q_TYPE='SM' AND Q_FIELD_ID = 334;
	DELETE FROM Q_TYPE_FIELDS WHERE Q_TYPE='SM' AND Q_FIELD_ID = 335;
	DELETE FROM Q_TYPE_FIELDS WHERE Q_TYPE='SM' AND Q_FIELD_ID = 336;
	DELETE FROM Q_TYPE_FIELDS WHERE Q_TYPE='SM' AND Q_FIELD_ID = 337;
	DELETE FROM Q_TYPE_FIELDS WHERE Q_TYPE='SM' AND Q_FIELD_ID = 338;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go