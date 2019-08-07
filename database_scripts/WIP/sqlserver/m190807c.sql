/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/07/2019
   versions: WEB
      issue: TQ-167
       desc: INSERTED NEW ROW
 New Fields: WORK_SHIFT
*/

INSERT INTO CONDITIONAL_FIELD VALUES ('timeLapseExpirationDate', 'SN', 'TIME_LAPSE_EXPIRATION_DATE', 14, 'tcmDate');
INSERT INTO CONDITIONAL_FIELD VALUES ('timeLapseWarning', 'SN', 'TIME_LAPSE_WARNING', 15, 'tcmDate');