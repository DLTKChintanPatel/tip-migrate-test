/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Niraj J Patel
       date: 10/03/2019
   versions: 10.0.0.06
      issue: 36591
       desc: Drop the index (applicable only for oracle database)
*/

DECLARE
   COUNT_INDEXES   INTEGER;
BEGIN
   SELECT COUNT ( * )
     INTO COUNT_INDEXES
     FROM USER_INDEXES
    WHERE INDEX_NAME = 'SN_CUSTOM_DATA001';
   IF COUNT_INDEXES > 0
   THEN
      EXECUTE IMMEDIATE 'DROP INDEX SN_CUSTOM_DATA001';
	  INSERT INTO SQL_UPDATE values ('o190310a', '10.0.0.06', SYSDATE, SYSDATE);
   END IF;
END;

