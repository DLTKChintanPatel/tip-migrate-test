/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 10/31/2023
   versions: 10.18
      issue: 2016770
       desc: Add TAB_OPT_FOR_CONTAINMENT_ACTION columns in CA_TYPE_EXT amd CA_TYPE_EXT_HIST tables.
	   		 Add CONTAIN_IMPLEMENTED, CONTAIN_PERFORMED_BY, CONTAIN_MTSN, CONTAIN_ATTACHMENT_GRP, DATE_CONTAIN_COMPLETE, DATE_CONTAINMENT_DUE columns in CALINE_CA_CO amd CALINE_CA_CO_HIST tables.
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o231031a';
  res := update_begin_step(filename, '10.18');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
      dbms_output.put_line(concat('execute ', filename));
      -- ----------------------------------------------------------------------
      --            Put all SQL statements here
      -- ----------------------------------------------------------------------

          BEGIN
            Execute Immediate 'ALTER TABLE CA_TYPE_EXT ADD TAB_OPT_FOR_CONTAINMENT_ACTION VARCHAR2(1 CHAR) DEFAULT ''D'' NOT NULL';
          EXCEPTION
            WHEN column_exists THEN
              NULL;
          END;

          BEGIN
            Execute Immediate 'ALTER TABLE CA_TYPE_EXT_HIST ADD TAB_OPT_FOR_CONTAINMENT_ACTION VARCHAR2(1 CHAR) DEFAULT ''D'' NOT NULL';
          EXCEPTION
            WHEN column_exists THEN
              NULL;
          END;




          BEGIN
            Execute Immediate 'ALTER TABLE CALINE_CA_CO ADD CONTAIN_IMPLEMENTED VARCHAR2(1 CHAR)';
          EXCEPTION
            WHEN column_exists THEN
              NULL;
          END;

          BEGIN
            Execute Immediate 'ALTER TABLE CALINE_CA_CO ADD CONTAIN_PERFORMED_BY VARCHAR2(8 CHAR)';
          EXCEPTION
            WHEN column_exists THEN
              NULL;
          END;

          BEGIN
            Execute Immediate 'ALTER TABLE CALINE_CA_CO ADD CONTAIN_MTSN NUMBER(10, 0)';
          EXCEPTION
            WHEN column_exists THEN
              NULL;
          END;

          BEGIN
            Execute Immediate 'ALTER TABLE CALINE_CA_CO ADD CONTAIN_ATTACHMENT_GRP NUMBER(10, 0) DEFAULT 0 NOT NULL';
          EXCEPTION
            WHEN column_exists THEN
              NULL;
          END;

          BEGIN
            Execute Immediate 'ALTER TABLE CALINE_CA_CO ADD DATE_CONTAIN_COMPLETE DATE';
          EXCEPTION
            WHEN column_exists THEN
              NULL;
          END;

          BEGIN
            Execute Immediate 'ALTER TABLE CALINE_CA_CO ADD DATE_CONTAINMENT_DUE DATE';
          EXCEPTION
            WHEN column_exists THEN
              NULL;
          END;


          BEGIN
            Execute Immediate 'ALTER TABLE CALINE_CA_CO_HIST ADD CONTAIN_IMPLEMENTED VARCHAR2(1 CHAR)';
          EXCEPTION
            WHEN column_exists THEN
              NULL;
          END;

          BEGIN
            Execute Immediate 'ALTER TABLE CALINE_CA_CO_HIST ADD CONTAIN_PERFORMED_BY VARCHAR2(8 CHAR)';
          EXCEPTION
            WHEN column_exists THEN
              NULL;
          END;

          BEGIN
            Execute Immediate 'ALTER TABLE CALINE_CA_CO_HIST ADD CONTAIN_MTSN NUMBER(10, 0)';
          EXCEPTION
            WHEN column_exists THEN
              NULL;
          END;

          BEGIN
            Execute Immediate 'ALTER TABLE CALINE_CA_CO_HIST ADD CONTAIN_ATTACHMENT_GRP NUMBER(10, 0) DEFAULT 0 NOT NULL';
          EXCEPTION
            WHEN column_exists THEN
              NULL;
          END;

          BEGIN
            Execute Immediate 'ALTER TABLE CALINE_CA_CO_HIST ADD DATE_CONTAIN_COMPLETE DATE';
          EXCEPTION
            WHEN column_exists THEN
              NULL;
          END;

          BEGIN
            Execute Immediate 'ALTER TABLE CALINE_CA_CO_HIST ADD DATE_CONTAINMENT_DUE DATE';
          EXCEPTION
            WHEN column_exists THEN
              NULL;
          END;
          
          

      -- ----------------------------------------------------------------------
      -- This EXECUTE MUST be here to prevent this batch from running again
      -- ----------------------------------------------------------------------
      update_end_step(filename);
      commit;
      
    end;
  End If;     
END;
/
Exit;