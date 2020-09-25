/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Chintan
       date: 09/25/2020
   versions: 10.0.0.15
      issue: TWJ-1446
       desc: New column SPLIT_TO_NCNUMBER in Table NC_LINE and NC_LINE_HIST
*/

ALTER TABLE NCLINE ADD SPLIT_TO_NCNUMBER VARCHAR2(10 CHAR);
ALTER TABLE NCLINE_HIST ADD SPLIT_TO_NCNUMBER VARCHAR2(10 CHAR);

