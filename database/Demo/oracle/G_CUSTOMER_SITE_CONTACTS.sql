SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;
begin
  dbms_output.put_line('G_CUSTOMER_SITE_CONTACTS');
end;
/
INSERT INTO G_CUSTOMER_SITE_CONTACTS (CONTACT_ID,BUSINESS_UNIT,CUSTOMER_NUMBER,SITE_ID,LAST_NAME,FIRST_NAME,PHONE_NUMBER,FAX_NUMBER,EMAIL_ADDRESS,HOST_CONTACT_ID,R_STATUS,HOST_ADDRESS_ID) VALUES (1,'PRD','DEMO-CUSTOMER1',1,'Doe','John','123-555-1234',null,'john.doe@demo-customer1.com',null,'A',null);
Commit;
Exit;
