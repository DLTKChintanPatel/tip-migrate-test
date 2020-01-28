/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Riley
       date: 05/16/2019
   versions: WEB
      issue: 
       desc: Adding who modified and date modified to Gt code maintenance screens
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  already_exists EXCEPTION;
  pragma exception_init(already_exists, -955);
BEGIN
  filename := 'o190516c';
  res := update_begin_step(filename, '7.10.9');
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
		  'CREATE TABLE GT_STOCK_ROOM_EXT (
		    STOCK_ROOM varchar2(2 char) NOT NULL,
		    REVISED_BY varchar2(8 char) NOT NULL,
		    DATE_REVISED date NOT NULL,
		    BUSINESS_UNIT varchar2(3 char) NOT NULL
		  )';
		 exception
		  	WHEN already_exists THEN
					NULL;
		END;

		BEGIN
	   Execute Immediate
		  'CREATE TABLE GT_FED_SUPPLY_CODE_EXT (
		    FED_SUPPLY_CODE varchar2(8 char) NOT NULL,
		    REVISED_BY varchar2(8 char) NOT NULL,
		    DATE_REVISED date NOT NULL,
		    BUSINESS_UNIT varchar2(3 char) NOT NULL
		  )';
		  exception
		  	WHEN already_exists THEN
					NULL;
		END;
	  
	  BEGIN
	   Execute Immediate 
		  'CREATE TABLE GT_REPAIR_EXT (
		    REPAIR_SN NUMBER(10,0) NOT NULL,
		    REVISED_BY varchar2(8 char) NOT NULL,
		    DATE_REVISED date NOT NULL,
		    BUSINESS_UNIT varchar2(3 char) NOT NULL
		  )';
		  exception
		  	WHEN already_exists THEN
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