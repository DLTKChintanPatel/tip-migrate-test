/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 9/26/2019
   versions: 10.0.0.06
      issue: 
       desc: Correct numbering of the sequence
 New Fields: 
   
*/

DROP SEQUENCE G_OPERATION_EXT_SEQ;

BEGIN DECLARE seqval NUMBER; BEGIN SELECT (NVL(MAX(OPERATION_EXT_ID),0) + 1) INTO seqval FROM G_OPERATION_EXT; execute immediate('CREATE SEQUENCE G_OPERATION_EXT_SEQ MINVALUE 0 START WITH '||seqval||'INCREMENT BY 1 CACHE 20'); END; END;
/

Insert Into SQL_UPDATE values ('o190926a', '10.0.0.06', SYSDATE, SYSDATE);
