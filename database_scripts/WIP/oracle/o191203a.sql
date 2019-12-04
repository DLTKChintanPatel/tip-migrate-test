/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis Solutions
       date: 03/12/2019
      issue: 1563
       desc: Remove Duplicate data from DM_CATEGORY_EXT and Add Primary key constraint in DM_CATEGORY_EXT
 Modified Field: DM_CATEGORY_PK	
*/

DELETE FROM DM_CATEGORY_EXT
WHERE rowid IN ( SELECT rid FROM ( SELECT rowid rid, ROW_NUMBER()OVER(PARTITION BY DM_CATEGORY_PK ORDER BY DATE_REVISED DESC) RN FROM DM_CATEGORY_EXT  ) where rn > 1)

ALTER TABLE DM_CATEGORY_EXT
ADD PRIMARY KEY (DM_CATEGORY_PK)