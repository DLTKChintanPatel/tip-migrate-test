/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: tab
       date: 03/20/2020
   versions: 
      issue: 40211
       desc: updating Supplier Status and MRP Status fields of the Supplier query grid to use the new subquery data
*/

update q_field set db_field = 'SR_STAT.SUPPLIER_STATUS' where display_key = 'SM_SUPPLIER_STATUS' and grouping_key = 'SUPPLIER_INFO_GROUP';
update q_field set db_field = 'SR_STAT.NEW_STATUS' where display_key = 'SM_MRP_STATUS' and grouping_key = 'SUPPLIER_INFO_GROUP';
