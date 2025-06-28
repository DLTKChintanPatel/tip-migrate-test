SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;
begin
  dbms_output.put_line('GT_TOOL_FAMILY');
end;
/

INSERT INTO GT_TOOL_FAMILY (TOOL_FAMILY,TOOL_FAMILY_DESC,REVISION,GT_GOOD_CAL,GT_BAD_CAL,PRCNT_GOOD_FREQ,PRCNT_BAD_FREQ,MIN_FREQ,MAX_FREQ,DATE_MODIFIED,WHO_MODIFIED,R_STATUS,ACTIVATE_FREQ_ADJ,REQ_CAL_ADJUSTMENT,GT_CRON_RUN_DATE,BUSINESS_UNIT) VALUES ('DFLT','Default Serialized Gage and Tool',1,null,null,null,null,null,null,to_date('01-MAR-99','DD-MON-RR'),'admin','A','F','N',null,'PRD');
Commit;
Exit;
