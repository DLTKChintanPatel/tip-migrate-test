/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
   mods by: Enosis
   date: 10/10/2023
   versions: 10.17.1
   issue: 2019372 
   desc: fixed db mismatch and set default value
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm231010b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.17.1';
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

     set @ex = dbo.columnExists('STG_GT_CAL_STD_USED', 'R_STATUS');
	 if @ex > 0
	 IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_GT_CAL_STD_USED'
	 AND column_name = 'R_STATUS' AND column_default is NULL)
	 ALTER TABLE STG_GT_CAL_STD_USED ADD DEFAULT 'A' FOR R_STATUS;

     set @ex = dbo.columnExists('STG_GT_CAL_STD_USED', 'TRANS_TYPE');
	 if @ex > 0
	 IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_GT_CAL_STD_USED'
	 AND column_name = 'TRANS_TYPE' AND column_default is NULL)
	 ALTER TABLE STG_GT_CAL_STD_USED ADD DEFAULT 'A' FOR TRANS_TYPE;

     set @ex = dbo.columnExists('STG_GT_CAL_RESULT', 'IS_TEXT_REVISED');
	 if @ex > 0
	 IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_GT_CAL_RESULT'
	 AND column_name = 'IS_TEXT_REVISED' AND column_default is NULL)
	 ALTER TABLE STG_GT_CAL_RESULT ADD DEFAULT 'F' FOR IS_TEXT_REVISED;

     set @ex = dbo.columnExists('STG_GT_CAL_RESULT', 'R_STATUS');
	 if @ex > 0
	 IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_GT_CAL_RESULT'
	 AND column_name = 'R_STATUS' AND column_default is NULL)
	 ALTER TABLE STG_GT_CAL_RESULT ADD DEFAULT 'A' FOR R_STATUS;

     set @ex = dbo.columnExists('STG_GT_CAL_RESULT', 'TRANS_TYPE');
	 if @ex > 0
	 IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_GT_CAL_RESULT'
	 AND column_name = 'TRANS_TYPE' AND column_default is NULL)
	 ALTER TABLE STG_GT_CAL_RESULT ADD DEFAULT 'A' FOR TRANS_TYPE;

     set @ex = dbo.columnExists('STG_ALT_ITEM', 'R_STATUS');
	 if @ex > 0
	 IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_ALT_ITEM'
	 AND column_name = 'R_STATUS' AND column_default is NULL)
	 ALTER TABLE STG_ALT_ITEM ADD DEFAULT 'A' FOR R_STATUS;

     set @ex = dbo.columnExists('STG_ALT_ITEM', 'TRANS_TYPE');
	 if @ex > 0
	 IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_ALT_ITEM'
	 AND column_name = 'TRANS_TYPE' AND column_default is NULL)
	 ALTER TABLE STG_ALT_ITEM ADD DEFAULT 'A' FOR TRANS_TYPE;

     set @ex = dbo.columnExists('STG_ALT_ITEM', 'PREFERRED_PART');
	 if @ex > 0
	 IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_ALT_ITEM'
	 AND column_name = 'PREFERRED_PART' AND column_default is NULL)
	 ALTER TABLE STG_ALT_ITEM ADD DEFAULT 'T' FOR PREFERRED_PART;

     set @ex = dbo.columnExists('STG_ALT_ITEM', 'HOST_MRP_TYPE');
	 if @ex > 0
	 IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_ALT_ITEM'
	 AND column_name = 'HOST_MRP_TYPE' AND column_default is NULL)
	 ALTER TABLE STG_ALT_ITEM ADD DEFAULT 'TIPQA' FOR HOST_MRP_TYPE;

	 set @ex = dbo.columnExists('SR_RECEIVER', 'R_STATUS');
	 if @ex > 0
	 IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'SR_RECEIVER'
	 AND column_name = 'R_STATUS' AND column_default is NULL)
	 ALTER TABLE SR_RECEIVER ADD DEFAULT 'A' FOR R_STATUS;

	 set @ex = dbo.columnExists('SR_LETTER_DISTRIBUTION', 'LIMIT_RATING');
	 if @ex > 0
	 IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'SR_LETTER_DISTRIBUTION'
	 AND column_name = 'LIMIT_RATING' AND column_default is NULL)
	 ALTER TABLE SR_LETTER_DISTRIBUTION ADD DEFAULT 'F' FOR LIMIT_RATING;

	 set @ex = dbo.columnExists('SR_LETTER_DISTRIBUTION', 'INCLUDE_MONTH');
	 if @ex > 0
	 IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'SR_LETTER_DISTRIBUTION'
	 AND column_name = 'INCLUDE_MONTH' AND column_default is NULL)
	 ALTER TABLE SR_LETTER_DISTRIBUTION ADD DEFAULT 'F' FOR INCLUDE_MONTH;

	 set @ex = dbo.columnExists('SR_LETTER_DISTRIBUTION', 'USE_SUPPLIER');
	 if @ex > 0
	 IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'SR_LETTER_DISTRIBUTION'
	 AND column_name = 'USE_SUPPLIER' AND column_default is NULL)
	 ALTER TABLE SR_LETTER_DISTRIBUTION ADD DEFAULT 'F' FOR USE_SUPPLIER;

	 set @ex = dbo.columnExists('SR_LETTER_DISTRIBUTION', 'AUTOMATE_DISTRIBUTION');
	 if @ex > 0
	 IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'SR_LETTER_DISTRIBUTION'
	 AND column_name = 'AUTOMATE_DISTRIBUTION' AND column_default is NULL)
	 ALTER TABLE SR_LETTER_DISTRIBUTION ADD DEFAULT 'F' FOR AUTOMATE_DISTRIBUTION;
     


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
