/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Chintan
       date: 10/10/2023
   versions: 10.17.1
      issue: 2019372
       desc:  Added Foriegn key in G_MOTD_EXT table and added primary key in Q_JOIN table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm231010m'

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
	
	if Not exists (select * from information_schema.table_constraints where constraint_type = 'FOREIGN KEY' and table_name = 'G_MOTD_EXT')
    ALTER TABLE G_MOTD_EXT ADD CONSTRAINT FK_G_MOTD_EXT FOREIGN KEY (G_MOTD_PK) REFERENCES G_MOTD(G_MOTD_PK);

	if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'Q_JOIN')
	ALTER TABLE Q_JOIN ADD CONSTRAINT Q_JOIN_PK PRIMARY KEY (JOIN_TABLE, Q_TYPE, JOIN_TEXT);
	

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end