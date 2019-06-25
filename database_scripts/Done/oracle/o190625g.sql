/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/22/2019
   versions: WEB
      issue: 
       desc: Add new parameter for SN_SETUP_EXT
 New Fields: ENABLE_LOWER_TRACE_CONF_EMAIL
*/

ALTER TABLE SN_SETUP_EXT ADD ENABLE_LOWER_TRACE_CONF_EMAIL VARCHAR2(1 char) DEFAULT ('F') NOT NULL;
