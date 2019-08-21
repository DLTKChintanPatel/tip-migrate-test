/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 21/08/2019
      issue: TQ-594
       desc: Rename column from MINIMUM_WARMUP_DAYS to  MINIMUM_WARMUP_MINUTES  G_ITEM_MASTER_EXT table.
 New Fields: 
*/
ALTER TABLE G_ITEM_MASTER_EXT RENAME COLUMN MINIMUM_WARMUP_DAYS TO MINIMUM_WARMUP_MINUTES;