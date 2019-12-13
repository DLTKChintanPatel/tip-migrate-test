/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Niraj
       date: 10/21/2019
    versions: WEB
      issue: Adding new field for Part Revision lock parameter
       desc: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o191021c';
  res := update_begin_step(filename, '10.0.0.06');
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
	  Execute Immediate
	  'alter table NC_TYPE_EXT add LOCK_PN_REV_FLD_GEN varchar2(1 char)';
	  
	  Execute Immediate
	  'update NC_TYPE_EXT set LOCK_PN_REV_FLD_GEN = ''F''';
	  
	  Execute Immediate
	  'alter table NC_TYPE_EXT modify LOCK_PN_REV_FLD_GEN varchar2(1 char) NOT NULL';
	  
	  Execute Immediate
	  'alter table NC_TYPE_EXT_HIST add LOCK_PN_REV_FLD_GEN varchar2(1 char)';
	  
	  Execute Immediate
	  'update NC_TYPE_EXT_HIST set LOCK_PN_REV_FLD_GEN = ''F''';
	  
	  Execute Immediate
	  'alter table NC_TYPE_EXT_HIST modify LOCK_PN_REV_FLD_GEN varchar2(1 char) NOT NULL';
	  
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