/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 08/14/2019
    versions: WEB
      issue: 36849
       desc: Add primary key to CA_6M_POPUP_CODES_REL
*/

ALTER TABLE CA_6M_POPUP_CODES_REL ADD CONSTRAINT CA_6M_POPUP_CODES_REL_PK PRIMARY KEY (CA_6M_POPUP_PK, G_DLL_CODES_PK);

Insert Into SQL_UPDATE values ('m190814a', '7.10.11', GETDATE(), GETDATE());
