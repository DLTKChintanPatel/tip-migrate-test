/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
   mods by: Enosis Solutions
   date: 10/10/2023
   versions: 10.17.1
   issue: 2019372
   desc:  Setting default value to column.
*/

DECLARE @filename varchar(10)
select @filename = 'm231010i'
DECLARE @res int

DECLARE @cnt int

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.17.1';
if @res = 1
Begin
  PRINT 'skipped ' + @filename
  RETURN
End
Else
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

    set @cnt = dbo.columnExists('IP_CRITERIA', 'MEASUREMENT_REQ');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'IP_CRITERIA' and column_name = 'MEASUREMENT_REQ' and column_default is not null))
                begin
                    ALTER TABLE IP_CRITERIA ADD DEFAULT ('F') FOR MEASUREMENT_REQ;
                end;
        end;

    set @cnt = dbo.columnExists('IP_CRITERIA', 'PLAN_CODE');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'IP_CRITERIA' and column_name = 'PLAN_CODE' and column_default is not null))
                begin
                    ALTER TABLE IP_CRITERIA ADD DEFAULT ('%') FOR PLAN_CODE;
                end;
        end;

    set @cnt = dbo.columnExists('IP_CRITERIA', 'FIRSTARTICLE');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'IP_CRITERIA' and column_name = 'FIRSTARTICLE' and column_default is not null))
                begin
                    ALTER TABLE IP_CRITERIA ADD DEFAULT ('F') FOR FIRSTARTICLE;
                end;
        end;

    set @cnt = dbo.columnExists('IP_CRITERIA', 'LOT_BY_LOT');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'IP_CRITERIA' and column_name = 'LOT_BY_LOT' and column_default is not null))
                begin
                    ALTER TABLE IP_CRITERIA ADD DEFAULT ('T') FOR LOT_BY_LOT;
                end;
        end;

    set @cnt = dbo.columnExists('IP_CRITERIA', 'REWORK');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'IP_CRITERIA' and column_name = 'REWORK' and column_default is not null))
                begin
                    ALTER TABLE IP_CRITERIA ADD DEFAULT ('F') FOR REWORK;
                end;
        end;

    set @cnt = dbo.columnExists('IP_CRITERIA', 'PERCENT_QTY');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'IP_CRITERIA' and column_name = 'PERCENT_QTY' and column_default is not null))
                begin
                    ALTER TABLE IP_CRITERIA ADD DEFAULT (100) FOR PERCENT_QTY;
                end;
        end;

    set @cnt = dbo.columnExists('IP_CRITERIA', 'ENGINEERING');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'IP_CRITERIA' and column_name = 'ENGINEERING' and column_default is not null))
                begin
                    ALTER TABLE IP_CRITERIA ADD DEFAULT ('F') FOR ENGINEERING;
                end;
        end;

    set @cnt = dbo.columnExists('IP_CRITERIA', 'PERIOD_TYPE');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'IP_CRITERIA' and column_name = 'PERIOD_TYPE' and column_default is not null))
                begin
                    ALTER TABLE IP_CRITERIA ADD DEFAULT ('N') FOR PERIOD_TYPE;
                end;
        end;

    set @cnt = dbo.columnExists('IP_CRITERIA', 'ACCOUNTABILITY');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'IP_CRITERIA' and column_name = 'ACCOUNTABILITY' and column_default is not null))
                begin
                    ALTER TABLE IP_CRITERIA ADD DEFAULT ('C') FOR ACCOUNTABILITY;
                end;
        end;

    set @cnt = dbo.columnExists('IP_CRITERIA', 'MEASUREMENT_TYPE');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'IP_CRITERIA' and column_name = 'MEASUREMENT_TYPE' and column_default is not null))
                begin
                    ALTER TABLE IP_CRITERIA ADD DEFAULT ('A') FOR MEASUREMENT_TYPE;
                end;
        end;

    set @cnt = dbo.columnExists('IP_CRITERIA', 'TOLERANCE_TYPE');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'IP_CRITERIA' and column_name = 'TOLERANCE_TYPE' and column_default is not null))
                begin
                    ALTER TABLE IP_CRITERIA ADD DEFAULT ('D') FOR TOLERANCE_TYPE;
                end;
        end;

    set @cnt = dbo.columnExists('IP_CRITERIA', 'TOOL_NUMBERS_REQUIRED');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'IP_CRITERIA' and column_name = 'TOOL_NUMBERS_REQUIRED' and column_default is not null))
                begin
                    ALTER TABLE IP_CRITERIA ADD DEFAULT ('F') FOR TOOL_NUMBERS_REQUIRED;
                end;
        end;

    set @cnt = dbo.columnExists('IP_CRITERIA', 'ALLOW_ATTRIBUTE_SPECS');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'IP_CRITERIA' and column_name = 'ALLOW_ATTRIBUTE_SPECS' and column_default is not null))
                begin
                    ALTER TABLE IP_CRITERIA ADD DEFAULT ('F') FOR ALLOW_ATTRIBUTE_SPECS;
                end;
        end;

    set @cnt = dbo.columnExists('IP_CRITERIA', 'REQUIRE_REVISION');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'IP_CRITERIA' and column_name = 'REQUIRE_REVISION' and column_default is not null))
                begin
                    ALTER TABLE IP_CRITERIA ADD DEFAULT ('F') FOR REQUIRE_REVISION;
                end;
        end;

    set @cnt = dbo.columnExists('IP_CRITERIA', 'PRVNT_IF_PRIOR_CRIT_INCMP');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'IP_CRITERIA' and column_name = 'PRVNT_IF_PRIOR_CRIT_INCMP' and column_default is not null))
                begin
                    ALTER TABLE IP_CRITERIA ADD DEFAULT ('F') FOR PRVNT_IF_PRIOR_CRIT_INCMP;
                end;
        end;

    set @cnt = dbo.columnExists('G_WORK_ORDERS_PICK_LIST', 'R_STATUS');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_WORK_ORDERS_PICK_LIST' and column_name = 'R_STATUS' and column_default is not null))
                begin
                    ALTER TABLE G_WORK_ORDERS_PICK_LIST ADD DEFAULT ('A') FOR R_STATUS;
                end;
        end;

    set @cnt = dbo.columnExists('G_WORK_ORDERS', 'R_STATUS');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_WORK_ORDERS' and column_name = 'R_STATUS' and column_default is not null))
                begin
                    ALTER TABLE G_WORK_ORDERS ADD DEFAULT ('A') FOR R_STATUS;
                end;
        end;

    set @cnt = dbo.columnExists('G_WORK_ORDERS', 'WORK_ORDER_NOTE_MTSN');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_WORK_ORDERS' and column_name = 'WORK_ORDER_NOTE_MTSN' and column_default is not null))
                begin
                    ALTER TABLE G_WORK_ORDERS ADD DEFAULT (0) FOR WORK_ORDER_NOTE_MTSN;
                end;
        end;

    set @cnt = dbo.columnExists('G_WORK_ORDERS', 'WORK_ORDER_STATUS');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_WORK_ORDERS' and column_name = 'WORK_ORDER_STATUS' and column_default is not null))
                begin
                    ALTER TABLE G_WORK_ORDERS ADD DEFAULT ('REL') FOR WORK_ORDER_STATUS;
                end;
        end;

    set @cnt = dbo.columnExists('RI_PO_LINE_ITEM', 'PO_LINE_STATUS');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'RI_PO_LINE_ITEM' and column_name = 'PO_LINE_STATUS' and column_default is not null))
                begin
                    ALTER TABLE RI_PO_LINE_ITEM ADD DEFAULT ('O') FOR PO_LINE_STATUS;
                end;
        end;

    set @cnt = dbo.columnExists('RI_PO_LINE_ITEM', 'R_STATUS');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'RI_PO_LINE_ITEM' and column_name = 'R_STATUS' and column_default is not null))
                begin
                    ALTER TABLE RI_PO_LINE_ITEM ADD DEFAULT ('A') FOR R_STATUS;
                end;
        end;

    set @cnt = dbo.columnExists('RI_PO_LINE_ITEM', 'RELEASE_NUM');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'RI_PO_LINE_ITEM' and column_name = 'RELEASE_NUM' and column_default is not null))
                begin
                    ALTER TABLE RI_PO_LINE_ITEM ADD DEFAULT (0) FOR RELEASE_NUM;
                end;
        end;

    set @cnt = dbo.columnExists('RI_RECORD', 'R_STATUS');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'RI_RECORD' and column_name = 'R_STATUS' and column_default is not null))
                begin
                    ALTER TABLE RI_RECORD ADD DEFAULT ('A') FOR R_STATUS;
                end;
        end;


    set @cnt = dbo.columnExists('RSK_TYPE', 'NOTI_TEMPLT_REASSIGNED');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'RSK_TYPE' and column_name = 'NOTI_TEMPLT_REASSIGNED' and column_default is not null))
                begin
                    ALTER TABLE RSK_TYPE ADD DEFAULT ('Default RSK Escalation Template') FOR NOTI_TEMPLT_REASSIGNED;
                end;
        end;

    set @cnt = dbo.columnExists('RSK_TYPE', 'NOTI_TEMPLT_WARN_USER');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'RSK_TYPE' and column_name = 'NOTI_TEMPLT_WARN_USER' and column_default is not null))
                begin
                    ALTER TABLE RSK_TYPE ADD DEFAULT ('Default RSK Escalation Template') FOR NOTI_TEMPLT_WARN_USER;
                end;
        end;

    set @cnt = dbo.columnExists('RSK_TYPE', 'NOTI_TEMPLT_ESCALATION');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'RSK_TYPE' and column_name = 'NOTI_TEMPLT_ESCALATION' and column_default is not null))
                begin
                    ALTER TABLE RSK_TYPE ADD DEFAULT ('Default RSK Escalation Template') FOR NOTI_TEMPLT_ESCALATION;
                end;
        end;

    set @cnt = dbo.columnExists('SN_BOM_UPPER', 'R_STATUS');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'SN_BOM_UPPER' and column_name = 'R_STATUS' and column_default is not null))
                begin
                    ALTER TABLE SN_BOM_UPPER ADD DEFAULT ('A') FOR R_STATUS;
                end;
        end;

    set @cnt = dbo.columnExists('G_CHAR_MNGMNT_BUBBLES', 'MAPPED_FIELD_REL_PK');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_CHAR_MNGMNT_BUBBLES' and column_name = 'MAPPED_FIELD_REL_PK' and column_default is not null))
                begin
                    ALTER TABLE G_CHAR_MNGMNT_BUBBLES ADD DEFAULT (0) FOR MAPPED_FIELD_REL_PK;
                end;
        end;

    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
execute update_end_step @p_update_filename = @filename;
end
go