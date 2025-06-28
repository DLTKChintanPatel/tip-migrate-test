/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Paul K
       date: 05/09/2020
   versions: 10.0.0.12
      issue: 40842
       desc: match dmReleased and dmDocumentHist on superseded
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200510a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.12';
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

	update dm_released
	set doc_superseded = 'T'
	where dm_released_pk in
	(select rel.dm_released_pk
	from dm_document_hist hist
	inner join dm_released rel on rel.dmsn = hist.dmsn and rel.business_unit = hist.business_unit and rel.doc_rev = hist.doc_rev
	where hist.doc_superseded = 'T' 
	and rel.doc_superseded <> 'T');

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go