SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;
begin
  dbms_output.put_line('AM_TYPE_CA_TYPE_REL');
end;
/

Insert into AM_TYPE_CA_TYPE_REL (AM_TYPE,CA_TYPE,BUSINESS_UNIT,AM_TYPE_CA_TYPE_REL_PK) values ('SUPPLIER','SC','PRD',1);
Insert into AM_TYPE_CA_TYPE_REL (AM_TYPE,CA_TYPE,BUSINESS_UNIT,AM_TYPE_CA_TYPE_REL_PK) values ('EH&S','IC','PRD',2);
Insert into AM_TYPE_CA_TYPE_REL (AM_TYPE,CA_TYPE,BUSINESS_UNIT,AM_TYPE_CA_TYPE_REL_PK) values ('COMPLIANCE','IC','PRD',3);
Commit;
Exit;
