
/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/10/2019
      issue: 
       desc: Update Agent name from Contract to Project
*/

UPDATE G_AGENTS SET AGENT_TYPE = 'Project' WHERE INTERFACE_TYPE = 'ORACLETOQA' AND AGENT_TYPE = 'Contract'