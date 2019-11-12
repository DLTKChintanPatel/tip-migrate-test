/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/12/2019
   versions:
      issue:
       desc: Update Data type of Column HOST_LAST_MODIFIED_DATE in Table STG_LOCATION_CODES
 New Fields:
*/

ALTER TABLE STG_LOCATION_CODES MODIFY HOST_LAST_MODIFIED_DATE DATE;