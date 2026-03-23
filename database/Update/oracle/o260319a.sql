SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;
begin
  dbms_output.put_line('o260319a');
end;
/

-- Bug 2469421: Fix Q_JOIN INNER JOINs to LEFT JOINs for optional related tables
-- When a query builder field from an optional table (e.g. CAUSE_CODE, PART_NUMBER)
-- is used with "Which Contains" and a blank value, the INNER JOIN from Q_JOIN
-- excluded records that had no rows in the optional table.
-- Changing to LEFT JOIN ensures all records are returned when the filter is blank.

UPDATE Q_JOIN
SET JOIN_TEXT = 'LEFT JOIN CALINE_CA_CO ON CORRECT.CASN = CALINE_CA_CO.CASN AND CORRECT.BUSINESS_UNIT = CALINE_CA_CO.BUSINESS_UNIT'
WHERE JOIN_TABLE = 'CALINE_CA_CO'
AND Q_TYPE = 'CA'
AND JOIN_LEVEL = 1;

UPDATE Q_JOIN
SET JOIN_TEXT = 'LEFT JOIN AM_AUDIT_TO_PN ON AM_AUDIT_TO_PN.AMSN = AM_RECORD.AMSN AND AM_AUDIT_TO_PN.BUSINESS_UNIT = AM_RECORD.BUSINESS_UNIT'
WHERE JOIN_TABLE = 'AM_AUDIT_TO_PN'
AND Q_TYPE = 'AM'
AND JOIN_LEVEL = 1;

UPDATE Q_JOIN
SET JOIN_TEXT = 'LEFT JOIN G_DM_ITEM_MASTER_REL ON G_DM_ITEM_MASTER_REL.DMSN = DM_DOCUMENT.DMSN AND G_DM_ITEM_MASTER_REL.BUSINESS_UNIT = DM_DOCUMENT.BUSINESS_UNIT'
WHERE JOIN_TABLE = 'G_DM_ITEM_MASTER_REL'
AND Q_TYPE = 'DM'
AND JOIN_LEVEL = 1;

Commit;
Exit;
