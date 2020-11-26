/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/26/2020
   versions: 10.0.0.15
      issue: TWJ-2166
       desc: Update null property in multiple tables
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o201126b';
  res := update_begin_step(filename, '10.0.0.15');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------

    Execute Immediate 'alter table RI_PO_DISTRIBUTIONS modify PROJECT varchar2(50 char) NULL';

    Execute Immediate 'alter table AC_IDS_BUM_EXT modify DM_VIEWER_ONLY varchar2(1 char) default ''F'' NOT NULL';
	  
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;
	  
    end;
  End If;	 
END;
/
