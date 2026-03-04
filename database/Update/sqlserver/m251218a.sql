
  /*
     Quality Database Modification SQL Script
     Copyright (C) TIP Technologies, Inc. 1989-2025
      mods by: Pranay Rane
         date: 18/12/2025
     versions: 10.20
        issue: Bug 2528591
         desc: The column for 'Approval/Rejection Reason' is missing from CH_APPR, DM_APPR, and NC_APPR
   New Fields: APPR_REJECT_REASON, APPR_REJECT_COMMENT_MTSN to NC_APPR, CH_APPR, DM_APPR
               REQ_APPR_REJECT_REASON, REQ_APPR_REJECT_COMMENT to NC_TYPE_EXT, NC_TYPE_EXT_HIST, CH_TYPE_EXT, DM_TYPE_EXT, DM_TYPE_EXT_HIST
  */

  DECLARE @filename varchar(10)
  DECLARE @res int
  select @filename = 'm251218a'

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
      --            NONCONFORMANCE (NC) TABLES
      -- ----------------------------------------------------------------------

      -- NC_APPR: Add approval rejection fields
      if Not exists (select * from information_schema.columns where table_name = 'NC_APPR' and column_name = 'APPR_REJECT_REASON')
      Begin
          ALTER TABLE NC_APPR ADD APPR_REJECT_REASON nvarchar(50) NULL;
          PRINT 'NC_APPR: Added APPR_REJECT_REASON';
      End
      Else
          PRINT 'NC_APPR: APPR_REJECT_REASON already exists, skipping';

      if Not exists (select * from information_schema.columns where table_name = 'NC_APPR' and column_name = 'APPR_REJECT_COMMENT_MTSN')
      Begin
          ALTER TABLE NC_APPR ADD APPR_REJECT_COMMENT_MTSN numeric(10,0) NULL;
          PRINT 'NC_APPR: Added APPR_REJECT_COMMENT_MTSN';
      End
      Else
          PRINT 'NC_APPR: APPR_REJECT_COMMENT_MTSN already exists, skipping';

      -- NC_TYPE_EXT: Add validation config fields
      if Not exists (select * from information_schema.columns where table_name = 'NC_TYPE_EXT' and column_name = 'REQ_APPR_REJECT_REASON')
      Begin
          ALTER TABLE NC_TYPE_EXT ADD REQ_APPR_REJECT_REASON nvarchar(1) NOT NULL DEFAULT 'N';
          PRINT 'NC_TYPE_EXT: Added REQ_APPR_REJECT_REASON';
      End
      Else
          PRINT 'NC_TYPE_EXT: REQ_APPR_REJECT_REASON already exists, skipping';

      if Not exists (select * from information_schema.columns where table_name = 'NC_TYPE_EXT' and column_name = 'REQ_APPR_REJECT_COMMENT')
      Begin
          ALTER TABLE NC_TYPE_EXT ADD REQ_APPR_REJECT_COMMENT nvarchar(1) NOT NULL DEFAULT 'N';
          PRINT 'NC_TYPE_EXT: Added REQ_APPR_REJECT_COMMENT';
      End
      Else
          PRINT 'NC_TYPE_EXT: REQ_APPR_REJECT_COMMENT already exists, skipping';

      -- NC_TYPE_EXT_HIST: Add validation config fields
      if Not exists (select * from information_schema.columns where table_name = 'NC_TYPE_EXT_HIST' and column_name = 'REQ_APPR_REJECT_REASON')
      Begin
          ALTER TABLE NC_TYPE_EXT_HIST ADD REQ_APPR_REJECT_REASON nvarchar(1) NOT NULL DEFAULT 'N';
          PRINT 'NC_TYPE_EXT_HIST: Added REQ_APPR_REJECT_REASON';
      End
      Else
          PRINT 'NC_TYPE_EXT_HIST: REQ_APPR_REJECT_REASON already exists, skipping';

      if Not exists (select * from information_schema.columns where table_name = 'NC_TYPE_EXT_HIST' and column_name = 'REQ_APPR_REJECT_COMMENT')
      Begin
          ALTER TABLE NC_TYPE_EXT_HIST ADD REQ_APPR_REJECT_COMMENT nvarchar(1) NOT NULL DEFAULT 'N';
          PRINT 'NC_TYPE_EXT_HIST: Added REQ_APPR_REJECT_COMMENT';
      End
      Else
          PRINT 'NC_TYPE_EXT_HIST: REQ_APPR_REJECT_COMMENT already exists, skipping';

      -- ----------------------------------------------------------------------
      --            COMPLAINT HANDLING (CH) TABLES
      -- ----------------------------------------------------------------------

      -- CH_APPR: Add approval rejection fields
      if Not exists (select * from information_schema.columns where table_name = 'CH_APPR' and column_name = 'APPR_REJECT_REASON')
      Begin
          ALTER TABLE CH_APPR ADD APPR_REJECT_REASON nvarchar(50) NULL;
          PRINT 'CH_APPR: Added APPR_REJECT_REASON';
      End
      Else
          PRINT 'CH_APPR: APPR_REJECT_REASON already exists, skipping';

      if Not exists (select * from information_schema.columns where table_name = 'CH_APPR' and column_name = 'APPR_REJECT_COMMENT_MTSN')
      Begin
          ALTER TABLE CH_APPR ADD APPR_REJECT_COMMENT_MTSN numeric(10,0) NULL;
          PRINT 'CH_APPR: Added APPR_REJECT_COMMENT_MTSN';
      End
      Else
          PRINT 'CH_APPR: APPR_REJECT_COMMENT_MTSN already exists, skipping';

      -- CH_TYPE_EXT: Add validation config fields
      if Not exists (select * from information_schema.columns where table_name = 'CH_TYPE_EXT' and column_name = 'REQ_APPR_REJECT_REASON')
      Begin
          ALTER TABLE CH_TYPE_EXT ADD REQ_APPR_REJECT_REASON nvarchar(1) NOT NULL DEFAULT 'N';
          PRINT 'CH_TYPE_EXT: Added REQ_APPR_REJECT_REASON';
      End
      Else
          PRINT 'CH_TYPE_EXT: REQ_APPR_REJECT_REASON already exists, skipping';

      if Not exists (select * from information_schema.columns where table_name = 'CH_TYPE_EXT' and column_name = 'REQ_APPR_REJECT_COMMENT')
      Begin
          ALTER TABLE CH_TYPE_EXT ADD REQ_APPR_REJECT_COMMENT nvarchar(1) NOT NULL DEFAULT 'N';
          PRINT 'CH_TYPE_EXT: Added REQ_APPR_REJECT_COMMENT';
      End
      Else
          PRINT 'CH_TYPE_EXT: REQ_APPR_REJECT_COMMENT already exists, skipping';

      -- ----------------------------------------------------------------------
      --            DOCUMENT MANAGEMENT (DM) TABLES
      -- ----------------------------------------------------------------------

      -- DM_APPR: Add approval rejection fields
      if Not exists (select * from information_schema.columns where table_name = 'DM_APPR' and column_name = 'APPR_REJECT_REASON')
      Begin
          ALTER TABLE DM_APPR ADD APPR_REJECT_REASON nvarchar(50) NULL;
          PRINT 'DM_APPR: Added APPR_REJECT_REASON';
      End
      Else
          PRINT 'DM_APPR: APPR_REJECT_REASON already exists, skipping';

      if Not exists (select * from information_schema.columns where table_name = 'DM_APPR' and column_name = 'APPR_REJECT_COMMENT_MTSN')
      Begin
          ALTER TABLE DM_APPR ADD APPR_REJECT_COMMENT_MTSN numeric(10,0) NULL;
          PRINT 'DM_APPR: Added APPR_REJECT_COMMENT_MTSN';
      End
      Else
          PRINT 'DM_APPR: APPR_REJECT_COMMENT_MTSN already exists, skipping';

      -- DM_TYPE_EXT: Add validation config fields
      if Not exists (select * from information_schema.columns where table_name = 'DM_TYPE_EXT' and column_name = 'REQ_APPR_REJECT_REASON')
      Begin
          ALTER TABLE DM_TYPE_EXT ADD REQ_APPR_REJECT_REASON nvarchar(1) NOT NULL DEFAULT 'N';
          PRINT 'DM_TYPE_EXT: Added REQ_APPR_REJECT_REASON';
      End
      Else
          PRINT 'DM_TYPE_EXT: REQ_APPR_REJECT_REASON already exists, skipping';

      if Not exists (select * from information_schema.columns where table_name = 'DM_TYPE_EXT' and column_name = 'REQ_APPR_REJECT_COMMENT')
      Begin
          ALTER TABLE DM_TYPE_EXT ADD REQ_APPR_REJECT_COMMENT nvarchar(1) NOT NULL DEFAULT 'N';
          PRINT 'DM_TYPE_EXT: Added REQ_APPR_REJECT_COMMENT';
      End
      Else
          PRINT 'DM_TYPE_EXT: REQ_APPR_REJECT_COMMENT already exists, skipping';

      -- DM_TYPE_EXT_HIST: Add validation config fields
      if Not exists (select * from information_schema.columns where table_name = 'DM_TYPE_EXT_HIST' and column_name = 'REQ_APPR_REJECT_REASON')
      Begin
          ALTER TABLE DM_TYPE_EXT_HIST ADD REQ_APPR_REJECT_REASON nvarchar(1) NOT NULL DEFAULT 'N';
          PRINT 'DM_TYPE_EXT_HIST: Added REQ_APPR_REJECT_REASON';
      End
      Else
          PRINT 'DM_TYPE_EXT_HIST: REQ_APPR_REJECT_REASON already exists, skipping';

      if Not exists (select * from information_schema.columns where table_name = 'DM_TYPE_EXT_HIST' and column_name = 'REQ_APPR_REJECT_COMMENT')
      Begin
          ALTER TABLE DM_TYPE_EXT_HIST ADD REQ_APPR_REJECT_COMMENT nvarchar(1) NOT NULL DEFAULT 'N';
          PRINT 'DM_TYPE_EXT_HIST: Added REQ_APPR_REJECT_COMMENT';
      End
      Else
          PRINT 'DM_TYPE_EXT_HIST: REQ_APPR_REJECT_COMMENT already exists, skipping';

      -- ----------------------------------------------------------------------
      PRINT 'Script completed successfully.';
      EXECUTE update_end_step @p_update_filename = @filename;
  end
 GO 