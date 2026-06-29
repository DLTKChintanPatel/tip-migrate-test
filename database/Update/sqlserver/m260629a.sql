
  /*
     Quality Database Modification SQL Script
     Copyright (C) TIP Technologies, Inc. 1989-2026
      mods by: Pranay Rane
         date: 29/06/2026
     versions: 10.20
        issue: 2070341
         desc: 3D model viewer - store the selected 3D part name for an RI specific criteria.
   New Fields: CRIT_3D_PART_NAME to RI_CRITERIA
  */

  DECLARE @filename varchar(10)
  DECLARE @res int
  select @filename = 'm260629a'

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

      -- RI_CRITERIA: Add the selected 3D part name (mirrors RiCriteria.hbm.xml)
      if Not exists (select * from information_schema.columns where table_name = 'RI_CRITERIA' and column_name = 'CRIT_3D_PART_NAME')
      Begin
          ALTER TABLE RI_CRITERIA ADD CRIT_3D_PART_NAME nvarchar(100) NULL;
          PRINT 'RI_CRITERIA: Added CRIT_3D_PART_NAME';
      End
      Else
          PRINT 'RI_CRITERIA: CRIT_3D_PART_NAME already exists, skipping';

      -- ----------------------------------------------------------------------
      PRINT 'Script completed successfully.';
      EXECUTE update_end_step @p_update_filename = @filename;
  end
 GO
