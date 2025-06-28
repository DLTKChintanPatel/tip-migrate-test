/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Niraj
       date: 10/21/2019
    versions: WEB
      issue: Adding new field for Part Revision lock parameter
       desc: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191021c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.06';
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
  IF COL_LENGTH('NC_TYPE_EXT','LOCK_PN_REV_FLD_GEN') IS NULL
    ALTER TABLE NC_TYPE_EXT ADD LOCK_PN_REV_FLD_GEN NVARCHAR(1);
  IF COL_LENGTH('NC_TYPE_EXT_HIST','LOCK_PN_REV_FLD_GEN') IS NULL
    ALTER TABLE NC_TYPE_EXT_HIST ADD LOCK_PN_REV_FLD_GEN NVARCHAR(1);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191021c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.06';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	UPDATE NC_TYPE_EXT SET LOCK_PN_REV_FLD_GEN = 'F';
  
  IF COL_LENGTH('NC_TYPE_EXT','LOCK_PN_REV_FLD_GEN') IS NOT NULL
    ALTER TABLE NC_TYPE_EXT ALTER COLUMN LOCK_PN_REV_FLD_GEN NVARCHAR(1) not null;
	
	UPDATE NC_TYPE_EXT_HIST SET LOCK_PN_REV_FLD_GEN = 'F';
  
  IF COL_LENGTH('NC_TYPE_EXT_HIST','LOCK_PN_REV_FLD_GEN') IS NOT NULL
    ALTER TABLE NC_TYPE_EXT_HIST ALTER COLUMN LOCK_PN_REV_FLD_GEN NVARCHAR(1) not null;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go