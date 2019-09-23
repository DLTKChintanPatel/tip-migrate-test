/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Dhaivat
       date: 09/09/2019
   versions: WEB
      issue: 
       desc: Add Sequence to G_DASHBOARD_CHART
 New Fields: 
*/

BEGIN
  DECLARE
    seqval NUMBER;
  BEGIN
    SELECT (NVL(MAX(G_DASHBOARD_CHART_PK),0) + 1) INTO seqval FROM G_DASHBOARD_CHART;
    EXECUTE immediate('CREATE SEQUENCE G_DASHBOARD_CHART_SEQ MINVALUE 0 START WITH '||seqval||'INCREMENT BY 1 CACHE 20');
  END;
END;
/

Insert Into SQL_UPDATE values ('o190909a', '7.10.11', SYSDATE, SYSDATE);
