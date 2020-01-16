/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Chintan
       date: 01/16/2020
    versions: 10.0.0.09
      issue: 39045
       desc: Add ALW_RVRS_RVS_CAL and ALW_RVRS_RVS_PM  to the GT_PWADMIN table and allow user to Reverse/Revise Calibration and Preventive Maintenance with a Status of 'S' Started.
*/


ALTER TABLE GT_PWADMIN ADD ALW_RVRS_RVS_CAL VARCHAR2(1 char); 
UPDATE GT_PWADMIN SET ALW_RVRS_RVS_CAL = 'F' WHERE ALW_RVRS_RVS_CAL IS NULL;

ALTER TABLE GT_PWADMIN ADD ALW_RVRS_RVS_PM VARCHAR2(1 char); 
UPDATE GT_PWADMIN SET ALW_RVRS_RVS_PM = 'F' WHERE ALW_RVRS_RVS_PM IS NULL;
