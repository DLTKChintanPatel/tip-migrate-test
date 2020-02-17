/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 02/17/2020
   versions: 10.0.0.10
      issue: 39656
       desc: Delete configuration for CA Escalation.
*/

DELETE FROM G_USER_SETTINGS WHERE GENERIC_NAME = 'caEscalationListGenericName';