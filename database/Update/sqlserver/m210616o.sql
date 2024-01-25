/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 06/16/2021
   versions: 10.0.0.16
      issue: TWJ-1016
       desc: New History Table G_VENDOR_SUBTIERS_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210616o'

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

  set @ex = dbo.tableExists('G_VENDOR_SUBTIERS_HIST');
  if @ex < 1
	begin
    CREATE TABLE G_VENDOR_SUBTIERS_HIST (
      G_VENDOR_SITES_PK numeric(10,0) NOT NULL,
      G_VENDOR_PK numeric(10,0) NOT NULL,
      G_VENDOR_SUBTIERS_HIST_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
      SITE_SUPPLIER_REVISION numeric(10,0) NOT NULL,
      R_STATUS nvarchar(1) NOT NULL,
      CONSTRAINT FK_SUBTIERSITES_HIST FOREIGN KEY (G_VENDOR_SITES_PK) REFERENCES G_VENDOR_SITES(G_VENDOR_SITES_PK),
      CONSTRAINT FK_SUBTIERSTOVENDORS_HIST FOREIGN KEY (G_VENDOR_PK) REFERENCES G_VENDOR(G_VENDOR_PK),
      CONSTRAINT G_VENDOR_SUBTIERS_HIST_PK PRIMARY KEY (G_VENDOR_SUBTIERS_HIST_PK)
    );
    CREATE INDEX G_VENDOR_SUBTIERS_HIST001 ON G_VENDOR_SUBTIERS_HIST (G_VENDOR_SITES_PK, G_VENDOR_PK, SITE_SUPPLIER_REVISION);
  end;

  -- ----------------------------------------------------------------------
  -- This EXECUTE MUST be here to prevent this batch from running again
  -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go