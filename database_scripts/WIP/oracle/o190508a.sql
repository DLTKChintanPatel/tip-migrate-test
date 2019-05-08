/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Niraj J Patel
       date: 05/08/2019
   versions: 7.10.9
      issue: 36591
       desc: Need new field to have ability to capture the data at Operation Level or Piece level
 New Fields: DATA_CAPTURE_LEVEL	
*/


alter table G_UI_ELEMENTS add DATA_CAPTURE_LEVEL varchar2(1 char);
UPDATE G_UI_ELEMENTS SET DATA_CAPTURE_LEVEL = 'O';