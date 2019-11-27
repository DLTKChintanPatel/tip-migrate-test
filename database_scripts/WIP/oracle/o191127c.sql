/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/27/2019
   versions: WEB
      issue: TQ-1532
       desc: Add Revised by and Date Revised columns into Cause Code, Complaint Code, Correctve Action Code tables
 New Fields: REVISED_BY, DATE_REVISED
*/

ALTER TABLE G_CAUSE_CODES ADD DATE_REVISED DATE;
ALTER TABLE G_CAUSE_CODES ADD REVISED_BY VARCHAR2(8 CHAR);

ALTER TABLE G_COMPLAINT_CODE ADD DATE_REVISED DATE;
ALTER TABLE G_COMPLAINT_CODE ADD REVISED_BY VARCHAR2(8 CHAR);

ALTER TABLE G_CA_CODE ADD DATE_REVISED DATE;
ALTER TABLE G_CA_CODE ADD REVISED_BY VARCHAR2(8 CHAR);