/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis Solutions
       date: 03/12/2019
      issue: 1563
       desc: Remove Duplicate data from DM_CATEGORY_EXT and Add Primary key constraint in DM_CATEGORY_EXT
 Modified Field: DM_CATEGORY_PK	
*/

WITH CTE AS(
   SELECT DM_CATEGORY_PK, DATE_REVISED, REVISED_BY, BUSINESS_UNIT, ROW_NUMBER()OVER(PARTITION BY DM_CATEGORY_PK ORDER BY DATE_REVISED DESC) RN
   FROM DM_CATEGORY_EXT
)
DELETE FROM CTE WHERE RN > 1

ALTER TABLE DM_CATEGORY_EXT
ADD PRIMARY KEY (DM_CATEGORY_PK)