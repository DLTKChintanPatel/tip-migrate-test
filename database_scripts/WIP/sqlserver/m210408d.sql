/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: tab
   date: 04/08/2021
   versions: 10.0.0.16
   issue: TWJ-3776
   desc: Add PAGE fields to the *_ATTACH_CRIT tables
*/

DECLARE @filename varchar(10)
    DECLARE @res int
    DECLARE @ex int
    select @filename = 'm210408d'

        execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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

    IF EXISTS(SELECT * from information_schema.columns WHERE table_name = 'AC_CRIT_ATTACH')
    AND NOT EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'AC_CRIT_ATTACH'
    AND column_name = 'PAGE')

    ALTER TABLE AC_CRIT_ATTACH ADD PAGE NUMERIC(10, 0);

    IF EXISTS(SELECT * from information_schema.columns WHERE table_name = 'AM_CRIT_ATTACH')
    AND NOT EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'AM_CRIT_ATTACH'
    AND column_name = 'PAGE')

    ALTER TABLE AM_CRIT_ATTACH ADD PAGE NUMERIC(10, 0);

    IF EXISTS(SELECT * from information_schema.columns WHERE table_name = 'APQ_CRIT_ATTACH')
    AND NOT EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'APQ_CRIT_ATTACH'
    AND column_name = 'PAGE')

    ALTER TABLE APQ_CRIT_ATTACH ADD PAGE NUMERIC(10, 0);

    IF EXISTS(SELECT * from information_schema.columns WHERE table_name = 'CA_CRIT_ATTACH')
    AND NOT EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'CA_CRIT_ATTACH'
    AND column_name = 'PAGE')

    ALTER TABLE CA_CRIT_ATTACH ADD PAGE NUMERIC(10, 0);

    IF EXISTS(SELECT * from information_schema.columns WHERE table_name = 'CH_CRIT_ATTACH')
    AND NOT EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'CH_CRIT_ATTACH'
    AND column_name = 'PAGE')

    ALTER TABLE CH_CRIT_ATTACH ADD PAGE NUMERIC(10, 0);

    IF EXISTS(SELECT * from information_schema.columns WHERE table_name = 'DM_CRIT_ATTACH')
    AND NOT EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'DM_CRIT_ATTACH'
    AND column_name = 'PAGE')

    ALTER TABLE DM_CRIT_ATTACH ADD PAGE NUMERIC(10, 0);

    IF EXISTS(SELECT * from information_schema.columns WHERE table_name = 'G_CRIT_ATTACH')
    AND NOT EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_CRIT_ATTACH'
    AND column_name = 'PAGE')

    ALTER TABLE G_CRIT_ATTACH ADD PAGE NUMERIC(10, 0);

    IF EXISTS(SELECT * from information_schema.columns WHERE table_name = 'GT_CRIT_ATTACH')
    AND NOT EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'GT_CRIT_ATTACH'
    AND column_name = 'PAGE')

    ALTER TABLE GT_CRIT_ATTACH ADD PAGE NUMERIC(10, 0);

    IF EXISTS(SELECT * from information_schema.columns WHERE table_name = 'IP_CRIT_ATTACH')
    AND NOT EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'IP_CRIT_ATTACH'
    AND column_name = 'PAGE')

    ALTER TABLE IP_CRIT_ATTACH ADD PAGE NUMERIC(10, 0);

    IF EXISTS(SELECT * from information_schema.columns WHERE table_name = 'NC_CRIT_ATTACH')
    AND NOT EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'NC_CRIT_ATTACH'
    AND column_name = 'PAGE')

    ALTER TABLE NC_CRIT_ATTACH ADD PAGE NUMERIC(10, 0);

    IF EXISTS(SELECT * from information_schema.columns WHERE table_name = 'RI_CRIT_ATTACH')
    AND NOT EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RI_CRIT_ATTACH'
    AND column_name = 'PAGE')

    ALTER TABLE RI_CRIT_ATTACH ADD PAGE NUMERIC(10, 0);

    IF EXISTS(SELECT * from information_schema.columns WHERE table_name = 'SN_CRIT_ATTACH')
    AND NOT EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'SN_CRIT_ATTACH'
    AND column_name = 'PAGE')

    ALTER TABLE SN_CRIT_ATTACH ADD PAGE NUMERIC(10, 0);

    IF EXISTS(SELECT * from information_schema.columns WHERE table_name = 'SPC_CRIT_ATTACH')
    AND NOT EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'SPC_CRIT_ATTACH'
    AND column_name = 'PAGE')

    ALTER TABLE SPC_CRIT_ATTACH ADD PAGE NUMERIC(10, 0);

    IF EXISTS(SELECT * from information_schema.columns WHERE table_name = 'SR_CRIT_ATTACH')
    AND NOT EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'SR_CRIT_ATTACH'
    AND column_name = 'PAGE')

    ALTER TABLE SR_CRIT_ATTACH ADD PAGE NUMERIC(10, 0);

    IF EXISTS(SELECT * from information_schema.columns WHERE table_name = 'TCM_CRIT_ATTACH')
    AND NOT EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'TCM_CRIT_ATTACH'
    AND column_name = 'PAGE')

    ALTER TABLE TCM_CRIT_ATTACH ADD PAGE NUMERIC(10, 0);

    IF EXISTS(SELECT * from information_schema.columns WHERE table_name = 'TM_CRIT_ATTACH')
    AND NOT EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'TM_CRIT_ATTACH'
    AND column_name = 'PAGE')

    ALTER TABLE TM_CRIT_ATTACH ADD PAGE NUMERIC(10, 0);

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
end
go