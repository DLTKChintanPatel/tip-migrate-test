/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/21/2019
   versions: 
      issue: 36709
       desc: Request maximum description text limit be increased to 80 characters for all fields listed in the ticket
*/

ALTER TABLE G_CAUSE_CODES MODIFY CAUSE_LONG_DESC VARCHAR2(80 CHAR);

ALTER TABLE G_CA_CODE MODIFY CORRECT_LONG_DESC VARCHAR2(80 CHAR);

ALTER TABLE G_PROCESS_CODES MODIFY PROCESS_DESC VARCHAR2(80 CHAR);

ALTER TABLE G_DISP_CODES MODIFY DIS_LONG_DESC VARCHAR2(80 CHAR);

ALTER TABLE G_DEFECT_CODES MODIFY DEF_LONG_DESC VARCHAR2(80 CHAR);