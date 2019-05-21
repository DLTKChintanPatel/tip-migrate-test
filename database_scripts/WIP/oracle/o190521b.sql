/*
	Adding Date Revised and Revised By fields to GT code maintenance
*/


ALTER TABLE GT_FED_SUPPLY_CLASS
  ADD ( REVISED_BY varchar2(8 char),
  DATE_REVISED date );
  
ALTER TABLE GT_INDUSTRIAL_SEC_CLASS
  ADD ( REVISED_BY varchar2(8 char),
  DATE_REVISED date );
  
ALTER TABLE GT_INTERVAL
  ADD ( REVISED_BY varchar2(8 char),
  DATE_REVISED date );
  
ALTER TABLE GT_COMM_CODE
  ADD ( REVISED_BY varchar2(8 char),
  DATE_REVISED date );
  
ALTER TABLE GT_REPAIR_CD
  ADD ( REVISED_BY varchar2(8 char),
  DATE_REVISED date );
  
ALTER TABLE GT_LOCATION
  ADD ( REVISED_BY varchar2(8 char),
  DATE_REVISED date );
  
ALTER TABLE GT_TOOL_CLASS
  ADD ( REVISED_BY varchar2(8 char),
  DATE_REVISED date );

ALTER TABLE GT_CATEGORY
  ADD ( REVISED_BY varchar2(8 char),
  DATE_REVISED date );
  
ALTER TABLE GT_TOOL_LIMITATIONS
  ADD ( REVISED_BY varchar2(8 char),
  DATE_REVISED date );
  
ALTER TABLE GT_TOOL_CRITICALITY
  ADD ( REVISED_BY varchar2(8 char),
  DATE_REVISED date );
  
ALTER TABLE GT_STATUS
  ADD ( REVISED_BY varchar2(8 char),
  DATE_REVISED date );