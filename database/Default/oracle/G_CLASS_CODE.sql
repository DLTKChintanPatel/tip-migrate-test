SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;
begin
  dbms_output.put_line('G_CLASS_CODE');
end;
/

INSERT INTO G_CLASS_CODE (CLASSIFICATION,DESCRIPTION,BUSINESS_UNIT,R_STATUS,CLASS_CRITICALITY_CODE) VALUES ('MAJOR','Major Characteristic','PRD','A',null);
INSERT INTO G_CLASS_CODE (CLASSIFICATION,DESCRIPTION,BUSINESS_UNIT,R_STATUS,CLASS_CRITICALITY_CODE) VALUES ('MINOR','Minor Characteristic','PRD','A',null);
Commit;
Exit;
