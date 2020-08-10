/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 07/28/2020
   versions: 10.0.0.14
      issue: TWJ-516
       desc: Adding Q_JOIN records to support data query in dashboard
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm200728a'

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
	-- RI_RECORD Join Tables
	select @cnt = count(1) from q_join where join_table = 'G_ITEM_MASTER' and q_type = 'RI' and JOIN_TEXT = 'JOIN G_ITEM_MASTER ON RI_RECORD.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER AND RI_RECORD.BUSINESS_UNIT = G_ITEM_MASTER.BUSINESS_UNIT';
	if @cnt < 1
	BEGIN
		Insert into Q_JOIN (JOIN_TABLE,Q_TYPE,JOIN_TEXT,JOIN_LEVEL)
		values ('G_ITEM_MASTER','RI','JOIN G_ITEM_MASTER ON RI_RECORD.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER AND RI_RECORD.BUSINESS_UNIT = G_ITEM_MASTER.BUSINESS_UNIT',1);
	END

	-- CORRECT Join Tables
	select @cnt = count(1) from q_join where join_table = 'CALINE_CA_CO' and q_type = 'CA' and JOIN_TEXT = 'JOIN CALINE_CA_CO ON CORRECT.CASN = CALINE_CA_CO.CASN AND CORRECT.BUSINESS_UNIT = CALINE_CA_CO.BUSINESS_UNIT';
	if @cnt < 1
	BEGIN
		Insert into Q_JOIN (JOIN_TABLE,Q_TYPE,JOIN_TEXT,JOIN_LEVEL)
		values ('CALINE_CA_CO','CA','JOIN CALINE_CA_CO ON CORRECT.CASN = CALINE_CA_CO.CASN AND CORRECT.BUSINESS_UNIT = CALINE_CA_CO.BUSINESS_UNIT',1);
	END

	select @cnt = count(1) from q_join where join_table = 'G_WORK_CENTER' and q_type = 'CA' and JOIN_TEXT = 'JOIN G_WORK_CENTER ON CORRECT.WORK_CENTER = G_WORK_CENTER.WORK_CENTER AND CORRECT.BUSINESS_UNIT = G_WORK_CENTER.BUSINESS_UNIT';
	if @cnt < 1
	BEGIN
		Insert into Q_JOIN (JOIN_TABLE,Q_TYPE,JOIN_TEXT,JOIN_LEVEL)
		values ('G_WORK_CENTER','CA','JOIN G_WORK_CENTER ON CORRECT.WORK_CENTER = G_WORK_CENTER.WORK_CENTER AND CORRECT.BUSINESS_UNIT = G_WORK_CENTER.BUSINESS_UNIT',1);
	END

	-- IP_RECORD Join Tables
	select @cnt = count(1) from q_join where join_table = 'G_ITEM_MASTER' and q_type = 'IP' and JOIN_TEXT = 'JOIN G_ITEM_MASTER ON IP_RECORD.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER AND IP_RECORD.BUSINESS_UNIT = G_ITEM_MASTER.BUSINESS_UNIT';
	if @cnt < 1
	BEGIN
		Insert into Q_JOIN (JOIN_TABLE,Q_TYPE,JOIN_TEXT,JOIN_LEVEL)
		values ('G_ITEM_MASTER','IP','JOIN G_ITEM_MASTER ON IP_RECORD.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER AND IP_RECORD.BUSINESS_UNIT = G_ITEM_MASTER.BUSINESS_UNIT',1);
	END

	-- NONCONFORM Join Tables
	select @cnt = count(1) from q_join where join_table = 'G_WORK_CENTER' and q_type = 'NC' and JOIN_TEXT = 'JOIN G_WORK_CENTER ON NONCONFORM.WORK_CENTER = G_WORK_CENTER.WORK_CENTER AND NONCONFORM.BUSINESS_UNIT = G_WORK_CENTER.BUSINESS_UNI';
	if @cnt < 1
	BEGIN
		Insert into Q_JOIN (JOIN_TABLE,Q_TYPE,JOIN_TEXT,JOIN_LEVEL)
		values ('G_WORK_CENTER','NC','JOIN G_WORK_CENTER ON NONCONFORM.WORK_CENTER = G_WORK_CENTER.WORK_CENTER AND NONCONFORM.BUSINESS_UNIT = G_WORK_CENTER.BUSINESS_UNIT',1);
	END

	select @cnt = count(1) from q_join where join_table = 'NC_TYPE_HIST' and q_type = 'NC' and JOIN_TEXT = 'JOIN NC_TYPE_HIST ON NONCONFORM.NC_TYPE = NC_TYPE_HIST.TYPE_CODE AND NONCONFORM.NC_TYPE_REV = NC_TYPE_HIST.TYPE_REV 
	AND NONCONFORM.BUSINESS_UNIT = NC_TYPE_HIST.BUSINESS_UNIT';
	if @cnt < 1
	BEGIN
		Insert into Q_JOIN (JOIN_TABLE,Q_TYPE,JOIN_TEXT,JOIN_LEVEL)
		values ('NC_TYPE_HIST','NC','JOIN NC_TYPE_HIST ON NONCONFORM.NC_TYPE = NC_TYPE_HIST.TYPE_CODE AND NONCONFORM.NC_TYPE_REV = NC_TYPE_HIST.TYPE_REV 
		AND NONCONFORM.BUSINESS_UNIT = NC_TYPE_HIST.BUSINESS_UNIT',1);
	END
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go