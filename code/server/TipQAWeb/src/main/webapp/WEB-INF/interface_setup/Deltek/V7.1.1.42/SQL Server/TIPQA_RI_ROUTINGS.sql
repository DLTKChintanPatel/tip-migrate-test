/*
  TIPQA DELTEK V7.1.1.42 Script
  SQL used to create optional Table for External Purchase Routings
  Copyright (C) TIP Technologies, Inc. 1989-2020

  Generated via SqlViewUtility on 4/28/2020
  Version 7.10.13.153

  Description:
  lgh 2/8/2017 #34297: improved the existence check TIPQA_RI_ROUTINGS_&bu.
  bsb 11/4/2014 28814 RDN says blank lines can mess up some customers after create table
    The table is only necessary if you intend to use the RIROUTINGS cron agent. The RIROUTINGS cron agent will populate this table with the criteria needed to complete a particular receiving inspection before the inspection is started. This is intended to allow a host MRP system to be used for inspection planning or reporting in advance of the actual inspection in TIPQA. Variations exist for this table - database specific tables that will be installed in the host MRP system or views to an external table. 
  qrs 8/13/2013 #26191 Updating to Upper Case
  bsb 9/06/13 #26576 MSSQL collation requires lower case system tables and uppercase TIP tables and fields

*/

Begin 
  if not exists (select * from INFORMATION_SCHEMA.TABLES where TABLE_NAME = 'TIPQA_RI_ROUTINGS_' and TABLE_SCHEMA = '<TIPQAWEBVIEW>')
	Create Table <TIPQAWEBVIEW>.TIPQA_RI_ROUTINGS_ (
	  BUSINESS_UNIT VARCHAR(3) NOT NULL,
	  APPLIES_TO_CERTIFY VARCHAR(1) NOT NULL,
	  PO_NUMBER VARCHAR(20),
	  PO_LINE NUMERIC(10,0),
	  PO_LINE_STATUS VARCHAR(1) NOT NULL,
	  ROUTE_CODE_SN VARCHAR(32),
	  PART_NUMBER VARCHAR(50),
	  PART_REVISION VARCHAR(6),
	  PART_GROUP VARCHAR(20),
	  INSP_REQUIRED VARCHAR(1) NOT NULL,
	  CRIT_CODE VARCHAR(20) NOT NULL,
	  CRIT_DESC VARCHAR(30),
	  CRIT_CODE_ORDER NUMERIC(10,0),
	  CRIT_GROUP_ORDER NUMERIC(10,0),
	  CRIT_REV NUMERIC(10,0),
	  CRIT_TYPE VARCHAR(1) NOT NULL,
	  CRIT_SN NUMERIC(10,0),  
	  SKILL_LEVEL VARCHAR(10)
	);
end
go
begin
  if not exists (select * from sysindexes where name = 'TIPQARIROUTINGS_001')
    CREATE UNIQUE INDEX TIPQARIROUTINGS_001 ON <TIPQAWEBVIEW>.TIPQA_RI_ROUTINGS_ (BUSINESS_UNIT, PO_NUMBER, PO_LINE, CRIT_SN, CRIT_CODE);
end
go
