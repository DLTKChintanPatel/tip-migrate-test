/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Nahid Hossain
   date: 06/07/2024
   versions: 10.18.2
   issue: 2158573
   desc: Set G_HOST_TRANS_PK to null in G_HOST_TRANS_DISP to avoid foreign key constraint
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm240607a'

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18.2';
IF @res = 1
	BEGIN
		PRINT 'skipped ' + @filename 
		RETURN
	END
ELSE
	BEGIN
		PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

    UPDATE G_HOST_TRANS_DISP SET G_HOST_TRANS_PK = NULL FROM G_HOST_TRANS_DISP LEFT JOIN
    G_HOST_TRANS ON G_HOST_TRANS_DISP.G_HOST_TRANS_PK = G_HOST_TRANS.G_HOST_TRANS_PK
    WHERE G_HOST_TRANS.G_HOST_TRANS_PK IS NULL;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

