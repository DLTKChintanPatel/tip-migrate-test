/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/24/2021
   versions: 10.0.0.16
      issue: TWJ-6084
       desc: Add SET_ALLOC_MAT_CURE_ON_OP_COMP and INIT_MACH_HANDL_EXP_IN_SFE in GT_MASTER and GT_MASTER_HIST
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o211124d';
  res := update_begin_step(filename, '10.0.0.16');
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

	  	BEGIN
		Execute Immediate 
		'alter table GT_MASTER add SET_ALLOC_MAT_CURE_ON_OP_COMP varchar2(1 char) default ''F''';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 
		'alter table GT_MASTER add INIT_MACH_HANDL_EXP_IN_SFE varchar2(1 char) default ''F''';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;
	  
	  	BEGIN
		Execute Immediate 
		'alter table GT_MASTER_HIST add SET_ALLOC_MAT_CURE_ON_OP_COMP varchar2(1 char) default ''F''';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 
		'alter table GT_MASTER_HIST add INIT_MACH_HANDL_EXP_IN_SFE varchar2(1 char) default ''F''';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;

	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;

    end;
  End If;
END;
/
Exit;
