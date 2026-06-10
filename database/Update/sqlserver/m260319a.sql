/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
   mods by: Shivamdangi
      date: 03/19/2026
  versions: 10.20
     issue: 2469421
      desc: Fix Q_JOIN INNER JOINs to LEFT JOINs for optional related tables
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm260319a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.20';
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

	UPDATE Q_JOIN
	SET JOIN_TEXT = 'LEFT JOIN CALINE_CA_CO ON CORRECT.CASN = CALINE_CA_CO.CASN AND CORRECT.BUSINESS_UNIT = CALINE_CA_CO.BUSINESS_UNIT'
	WHERE JOIN_TABLE = 'CALINE_CA_CO'
	AND Q_TYPE = 'CA'
	AND JOIN_LEVEL = 1;

	UPDATE Q_JOIN
	SET JOIN_TEXT = 'LEFT JOIN AM_AUDIT_TO_PN ON AM_AUDIT_TO_PN.AMSN = AM_RECORD.AMSN AND AM_AUDIT_TO_PN.BUSINESS_UNIT = AM_RECORD.BUSINESS_UNIT'
	WHERE JOIN_TABLE = 'AM_AUDIT_TO_PN'
	AND Q_TYPE = 'AM'
	AND JOIN_LEVEL = 1;

	UPDATE Q_JOIN
	SET JOIN_TEXT = 'LEFT JOIN G_DM_ITEM_MASTER_REL ON G_DM_ITEM_MASTER_REL.DMSN = DM_DOCUMENT.DMSN AND G_DM_ITEM_MASTER_REL.BUSINESS_UNIT = DM_DOCUMENT.BUSINESS_UNIT'
	WHERE JOIN_TABLE = 'G_DM_ITEM_MASTER_REL'
	AND Q_TYPE = 'DM'
	AND JOIN_LEVEL = 1;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
