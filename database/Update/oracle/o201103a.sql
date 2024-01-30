/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Riley
       date: 11/03/2020
   versions: 10.0.0.15
      issue: TWJ-1904
       desc: TIPWEB How do you Query for Inactive Types when there is no Inactive type check box or choice in Query Builder? (e.g CA Types, NC Types)
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o201103a';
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

	update Q_OP_GROUP SET QUERY = 'select ch_type.ch_type as "VAL", case when ch_type.r_status = ''A'' then ''T'' else ''F'' end as "VAL2" from ch_type where ch_type.business_unit in ( :buList ) and ch_type.type_rev = (select max(hist.type_rev) from ch_type hist where hist.business_unit = ch_type.business_unit and hist.ch_type = ch_type.ch_type) order by ch_type.ch_type' WHERE NAME = 'chType';
    
	update Q_OP_GROUP SET QUERY = 'select ca_type_hist.type as "VAL", case when exists ( select ca_type.type from ca_type where ca_type.type = ca_type_hist.type and ca_type.business_unit = ca_type_hist.business_unit ) then ''T'' else ''F'' end as "VAL2" from ca_type_hist where ca_type_hist.business_unit in ( :buList ) and ca_type_hist.type_rev = (select max(hist.type_rev) from ca_type_hist hist where hist.type = ca_type_hist.type and hist.business_unit = ca_type_hist.business_unit) order by ca_type_hist.type_order, ca_type_hist.type' WHERE NAME = 'caType';
    
	update Q_OP_GROUP SET QUERY = 'select nc_type_hist.type_code as "VAL", case when exists ( select nc_type.type_code from nc_type where nc_type.type_code = nc_type_hist.type_code and nc_type.business_unit = nc_type_hist.business_unit ) then ''T'' else ''F'' end as "VAL2" from nc_type_hist where nc_type_hist.business_unit in ( :buList ) and nc_type_hist.type_rev = (select max(hist.type_rev) from nc_type_hist hist where hist.type_code = nc_type_hist.type_code and hist.business_unit = nc_type_hist.business_unit) order by nc_type_hist.type_order, nc_type_hist.type_code' WHERE NAME = 'ncType';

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