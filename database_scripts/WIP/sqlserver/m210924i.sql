/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/24/2021
   versions: 10.0.0.16
      issue: TWJ-5821
       desc: New column REQUIRE_COMPLETE_CM in Table DM_TYPE_EXT and DM_TYPE_EXT_HIST and
	   		 New column APPLIES_TO_CM in Table G_UI_ELEMENTS and
			 New column REQUIRE_COMPLETE_CM in Table G_PLANNING_APPROVAL_TYPE
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210924i'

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

	set @ex = dbo.columnExists('DM_TYPE_EXT', 'REQUIRE_COMPLETE_CM');
	if @ex < 1
	begin
		ALTER TABLE DM_TYPE_EXT ADD REQUIRE_COMPLETE_CM NVARCHAR(1) NOT NULL DEFAULT ('F');
	end;
	
	set @ex = dbo.columnExists('DM_TYPE_EXT_HIST', 'REQUIRE_COMPLETE_CM');
	if @ex < 1
	begin
		ALTER TABLE DM_TYPE_EXT_HIST ADD REQUIRE_COMPLETE_CM NVARCHAR(1) NOT NULL DEFAULT ('F');
	end;

  	set @ex = dbo.columnExists('G_UI_ELEMENTS', 'APPLIES_TO_CM');
	if @ex < 1
	begin
		ALTER TABLE G_UI_ELEMENTS ADD APPLIES_TO_CM NVARCHAR(1) NOT NULL DEFAULT ('F');
	end;

  	set @ex = dbo.columnExists('G_PLANNING_APPROVAL_TYPE', 'REQUIRE_COMPLETE_CM');
	if @ex < 1
	begin
		ALTER TABLE G_PLANNING_APPROVAL_TYPE ADD REQUIRE_COMPLETE_CM NVARCHAR(1) NOT NULL DEFAULT ('F');
	end;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go