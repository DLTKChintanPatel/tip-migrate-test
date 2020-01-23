/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/18/2019
   versions: WEB
      issue: 
       desc: Create MATERIAL_EXPIR_SUP_OVERRIDE table
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  table_not_exists EXCEPTION;
  pragma exception_init(table_not_exists, -00942);
BEGIN
  filename := 'o190718a';
  res := update_begin_step(filename, '7.10.10');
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
	   EXECUTE IMMEDIATE 'SELECT COUNT(*) FROM MATERIAL_EXPIR_SUP_OVERRIDE';
	   EXCEPTION
		  WHEN table_not_exists THEN 
			Execute Immediate 
			'create table MATERIAL_EXPIR_SUP_OVERRIDE (
			MOD_LINK_FROM varchar2(20 char) not null,
			MOD_LINK_PK number(10, 0) not null,
			MOD_LINK_REV number(10, 0),
			OVERRIDE_MTSN number(10, 0) not null,
			OVERRIDE_ATTACHMENT_GRP number(10, 0) not null,
			WHO_APPROVED varchar2(8 char) not null,
			DATE_APPROVED date not null,
			BUSINESS_UNIT varchar2(3 char) not null,
			OVERRIDDEN_FOR varchar2(8 char)
			)'; 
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