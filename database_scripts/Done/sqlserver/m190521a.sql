/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/21/2019
   versions: 
      issue: 36709
       desc: Request maximum description text limit be increased to 80 characters for all fields listed in the ticket
*/

ALTER TABLE G_CAUSE_CODES ALTER COLUMN CAUSE_LONG_DESC NVARCHAR(80);

ALTER TABLE G_CA_CODE ALTER COLUMN CORRECT_LONG_DESC NVARCHAR(80);

ALTER TABLE G_PROCESS_CODES ALTER COLUMN PROCESS_DESC NVARCHAR(80);

ALTER TABLE G_DISP_CODES ALTER COLUMN DIS_LONG_DESC NVARCHAR(80);

ALTER TABLE G_DEFECT_CODES ALTER COLUMN DEF_LONG_DESC NVARCHAR(80);