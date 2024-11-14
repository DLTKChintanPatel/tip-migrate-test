// LINT_TAG CF8CFA083F2EFEDAC33B70C07F248D35BD3CB9BD03993EEE3FCC4BB4DDF823D5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcIdSecgrpRel;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.AcIdsBumAudit;
import com.tiptech.tipqadatamodel.domain.GAgentServers;
import com.tiptech.tipqadatamodel.domain.GAgents;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GOperationHist;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.SnSetupExt;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.nio.charset.Charset;
import java.sql.Blob;
import java.sql.CallableStatement;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "BusinessUnitHelperDAO")
public class BusinessUnitHelperDAO extends BaseDAO{
    
    @Autowired
    DateUtils dateUtils;
    
    @Autowired
    BusinessUnitDAO businessUnitDAO;
    
    @Autowired
    SecurityDAO securityDAO;
    
    @Autowired
    UtilDAO utilDAO;

    @Autowired
    AccessControlDAO accessControlDAO;
    
    public void createBusinessUnitInDb(GBusinessUnit businessUnitObj, String lData, Session session) throws Exception {
        try{
            if(!isNullorEmpty(lData)){
                //Blob blob = new javax.sql.rowset.serial.SerialBlob(lData);
                Blob blob = session.getLobHelper().createBlob(lData.getBytes(Charset.forName("UTF-8")));
                businessUnitObj.setReportHeaderImage(blob);
            }
            if(businessUnitObj.getNcTransType() == null || businessUnitObj.getNcTransType().isEmpty()) {
                businessUnitObj.setNcTransType("C");
            }
            session.save(businessUnitObj);
         
           AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBumByBusinessUnitAndLoginId(businessUnitObj.getBusinessUnit(), businessUnitObj.getAdministrator(), businessUnitObj.getRevisedBy());
           AcIdsBumAudit acIdsBumAudit = new AcIdsBumAudit();
           if(acIdsBum.getAcIdsBumPk() == 0){
               session.save(acIdsBum);
           }
           accessControlDAO.saveOrUpdateAcIdsBumExtTable(session, acIdsBum);
           BeanUtils.copyProperties(acIdsBum, acIdsBumAudit);
           session.save(acIdsBumAudit);
           
           AcIdSecgrpRel acIdSecgrpRel = securityDAO.getAcIdSecgrpRel(businessUnitObj.getBusinessUnit(), businessUnitObj.getAdministrator());
           if(isNull(acIdSecgrpRel)){
               acIdSecgrpRel = new AcIdSecgrpRel();
               acIdSecgrpRel.setAcIdSecgrpRelPk(0);
               acIdSecgrpRel.setLoginid(businessUnitObj.getAdministrator());
               acIdSecgrpRel.setSecurityGroup("SUPERUSER");
               acIdSecgrpRel.setBusinessUnit(businessUnitObj.getBusinessUnit());
               acIdSecgrpRel.setAllowMaintainPublicGrids("F");
               session.save(acIdSecgrpRel);
           }
        }catch(Exception e){
            throw e;
        }
    }
    
    public void saveOrUpdateObjectInDb(Object object, Session session) throws Exception {
        try {
            session.saveOrUpdate(object);
        } catch (IllegalArgumentException e) {
            Exception exception = new Exception(e);
            throw exception;
        }
    }
    
    public void insertDefaultNcProcessReport(Session session, String businessUnit){
         StringBuilder sb = new StringBuilder(2000);
        sb.append(" INSERT INTO NC_PROCESS_REPORT (NC_RPT_TYPE,   \n" +
        "        NC_RPT_TYPE_ORDER, SHOW_CREATE_PRE, SHOW_CAUSE_CA,   \n" +
        "        SHOW_DISPOSITION, SHOW_APPROVALS, SHOW_CLOSURE,   \n" +
        "        SHOW_ACTION_HIST, SHOW_PART_COST, DFLT_LINES_HEADER,   \n" +
        "        DFLT_LINES_BODY, DFLT_LINES_FOOTER, REPORT_STYLE,   \n" +
        "        SHOW_ATTENTION, NC_RPT_INT_EXT, SHOW_REPORT_TITLE,   \n" +
        "        INTRO_MTSN, SHOW_INTRO_MTSN, CLOSE_MTSN, SHOW_CLOSE_MTSN,   \n" +
        "        SHOW_AUTHOR, SHOW_AUTH_TILE, BUSINESS_UNIT, SHOW_BLANK_WCL,  \n" +
        "        SHOW_BLANK_WA, SHOW_BLANK_WD, SHOW_BLANK_WCA,  \n" +
        "        MASS_EMAIL_SELECTION, NC_ENABLE_SUP_EMAIL_DEST, ADD_PAGE_HEADER, ADD_PAGE_FOOTER, \n" +
        "        SHOW_IDENTIFICATION, REPORT_ID_TYPE,  \n" +
        "        ALLOW_REPORT_NEW, ALLOW_REPORT_SPR, ALLOW_REPORT_WPD,  \n" +
        "        ALLOW_REPORT_WCA, ALLOW_REPORT_WD, ALLOW_REPORT_WA,  \n" +
        "        ALLOW_REPORT_WCL, ALLOW_REPORT_CLS, ALLOW_REPORT_VD,  \n" +
        "        DEFAULT_POPUP_CHECKBOX, SHOW_INVESTIGATION_TEXT,  \n" +
        "        EXCLUDE_PROCESSING_DATES, PRINT_TASK_PLAN_END, SUPPRESS_SUBASSY, GROUP_REPORT_BY)  \n" +
        "         values (:NC_RPT_TYPE,   \n" +
        "        :NC_RPT_TYPE_ORDER, :SHOW_CREATE_PRE, :SHOW_CAUSE_CA,   \n" +
        "        :SHOW_DISPOSITION, :SHOW_APPROVALS, :SHOW_CLOSURE,   \n" +
        "        :SHOW_ACTION_HIST, :SHOW_PART_COST, :DFLT_LINES_HEADER,   \n" +
        "        :DFLT_LINES_BODY, :DFLT_LINES_FOOTER, :REPORT_STYLE,   \n" +
        "        :SHOW_ATTENTION, :NC_RPT_INT_EXT,  :SHOW_REPORT_TITLE,  \n" +
        "        :INTRO_MTSN, :SHOW_INTRO_MTSN, :CLOSE_MTSN, :SHOW_CLOSE_MTSN,   \n" +
        "        :SHOW_AUTHOR, :SHOW_AUTH_TILE, :BUSINESS_UNIT, :SHOW_BLANK_WCL,  \n" +
        "        :SHOW_BLANK_WA, :SHOW_BLANK_WD, :SHOW_BLANK_WCA,  \n" +
        "        :MASS_EMAIL_SELECTION, :NC_ENABLE_SUP_EMAIL_DEST, :ADD_PAGE_HEADER, :ADD_PAGE_FOOTER,  \n" +
        "        :SHOW_IDENTIFICATION, :REPORT_ID_TYPE, \n" +
        "        :ALLOW_REPORT_NEW, :ALLOW_REPORT_SPR, :ALLOW_REPORT_WPD,  \n" +
        "        :ALLOW_REPORT_WCA, :ALLOW_REPORT_WD, :ALLOW_REPORT_WA,  \n" +
        "        :ALLOW_REPORT_WCL, :ALLOW_REPORT_CLS, :ALLOW_REPORT_VD,  \n" +
        "        :DEFAULT_POPUP_CHECKBOX, :SHOW_INVESTIGATION_TEXT,  \n" +
        "        :EXCLUDE_PROCESSING_DATES, :PRINT_TASK_PLAN_END, :SUPPRESS_SUBASSY, :GROUP_REPORT_BY)");

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("NC_RPT_TYPE", "DEFUALT");
        query.setParameter("NC_RPT_TYPE_ORDER", 1);
        query.setParameter("SHOW_CREATE_PRE", "T");
        query.setParameter("SHOW_CAUSE_CA", "T");
        query.setParameter("SHOW_DISPOSITION", "T");
        query.setParameter("SHOW_APPROVALS", "T");
        query.setParameter("SHOW_CLOSURE", "T");
        query.setParameter("SHOW_ACTION_HIST", "T");
        query.setParameter("SHOW_PART_COST", "F");
        query.setParameter("DFLT_LINES_HEADER", Long.valueOf(7));
        query.setParameter("DFLT_LINES_BODY", Long.valueOf(7));
        query.setParameter("DFLT_LINES_FOOTER", Long.valueOf(7));
        query.setParameter("REPORT_STYLE", "N");
        query.setParameter("SHOW_ATTENTION", "F");
        query.setParameter("NC_RPT_INT_EXT", "I");
        query.setParameter("SHOW_REPORT_TITLE", "F");
        query.setParameter("INTRO_MTSN", Long.valueOf(0));
        query.setParameter("SHOW_INTRO_MTSN", Long.valueOf(0));
        query.setParameter("SHOW_CLOSE_MTSN", Long.valueOf(0));
        query.setParameter("CLOSE_MTSN", Long.valueOf(0));
        query.setParameter("SHOW_AUTHOR", "F");
        query.setParameter("SHOW_AUTH_TILE", "F");
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("SHOW_BLANK_WCL", "F");
        query.setParameter("SHOW_BLANK_WA", "F");
        query.setParameter("SHOW_BLANK_WD", "F");
        query.setParameter("SHOW_BLANK_WCA", "F");
        query.setParameter("MASS_EMAIL_SELECTION", "Q");
        query.setParameter("NC_ENABLE_SUP_EMAIL_DEST", "F");
        query.setParameter("ADD_PAGE_HEADER", "F");
        query.setParameter("ADD_PAGE_FOOTER", "F");
        query.setParameter("SHOW_IDENTIFICATION", "F");
        query.setParameter("REPORT_ID_TYPE", "F");
        query.setParameter("ALLOW_REPORT_NEW", "T");
        query.setParameter("ALLOW_REPORT_SPR", "T");
        query.setParameter("ALLOW_REPORT_WPD", "T");
        query.setParameter("ALLOW_REPORT_WCA", "T");
        query.setParameter("ALLOW_REPORT_WD", "T");
        query.setParameter("ALLOW_REPORT_WA", "T");
        query.setParameter("ALLOW_REPORT_WCL", "T");
        query.setParameter("ALLOW_REPORT_CLS", "T");
        query.setParameter("ALLOW_REPORT_VD", "T");
        query.setParameter("DEFAULT_POPUP_CHECKBOX", "F");
        query.setParameter("SHOW_INVESTIGATION_TEXT", "F");
        query.setParameter("EXCLUDE_PROCESSING_DATES", "F");
        query.setParameter("PRINT_TASK_PLAN_END", "F");
        query.setParameter("SUPPRESS_SUBASSY", "F");
        query.setParameter("GROUP_REPORT_BY", "S");
        query.executeUpdate();
    }
    
    public void insertDefaultRiCriteria(Session session, String businessUnit, String loginId) throws SQLException{
         StringBuilder sb = new StringBuilder(2000);
        sb.append(" INSERT INTO RI_CRITERIA (CRIT_SN,  \n" +
            "      CRIT_CODE, CRIT_DESC, CRIT_REV, MEASUREMENT_REQ,   \n" +
            "      PLAN_CODE,PERIOD_TYPE, CRIT_DATE, WHO_MODIFIED, FIRSTARTICLE,  \n" +
            "      ENGINEERING, LOT_BY_LOT, PERIODIC_INSP, INST_MTSN,  \n" +
            "      PERCENT_QTY, APPLIES_TO_CERTIFY, SOURCE_INSP,  \n" +
            "      R_STATUS, ATTACHMENT_GRP, BUSINESS_UNIT, CRIT_STATUS, ACCOUNTABILITY, \n" +
            "      ATTACHMENT_GRP_TEMPLATE, \n" +
            "      MEASUREMENT_TYPE, TOLERANCE_TYPE, PRELOAD_QTY_TYPE, ATTACHMENT_GRP_VIEWABLE,  \n" +
            "      TOOL_NUMBERS_REQUIRED, MINIMUM_NUMBER_TOOLS_REQUIRED, ALLOW_ATTRIBUTE_SPECS ) \n" +
            "      values (:CRIT_SN,   \n" +
            "      :CRIT_CODE, :CRIT_DESC, :CRIT_REV, :MEASUREMENT_REQ,  \n" +
            "      :PLAN_CODE, :PERIOD_TYPE, :CRIT_DATE, :WHO_MODIFIED,  :FIRSTARTICLE,   \n" +
            "      :ENGINEERING, :LOT_BY_LOT, :PERIODIC_INSP, :INST_MTSN,   \n" +
            "      :PERCENT_QTY, :APPLIES_TO_CERTIFY, :SOURCE_INSP,  \n" +
            "      :R_STATUS, :ATTACHMENT_GRP, :BUSINESS_UNIT, :CRIT_STATUS, \n" +
            "      :ACCOUNTABILITY, :ATTACHMENT_GRP_TEMPLATE, \n" +
            "      :MEASUREMENT_TYPE, :TOLERANCE_TYPE, :PRELOAD_QTY_TYPE, :ATTACHMENT_GRP_VIEWABLE,  \n" +
            "      :TOOL_NUMBERS_REQUIRED, :MINIMUM_NUMBER_TOOLS_REQUIRED, :ALLOW_ATTRIBUTE_SPECS ) ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("CRIT_SN", 1);
        query.setParameter("CRIT_CODE", "DFLT");
        query.setParameter("CRIT_DESC", "Default");
        query.setParameter("CRIT_REV", 1);
        query.setParameter("MEASUREMENT_REQ", "F");
        query.setParameter("PLAN_CODE", "%");
        query.setParameter("PERIOD_TYPE", "N");
        query.setParameter("CRIT_DATE", dateUtils.getCurrentUTCDate());
        query.setParameter("WHO_MODIFIED", loginId);
        query.setParameter("FIRSTARTICLE", "T");
        query.setParameter("ENGINEERING", "T");
        query.setParameter("LOT_BY_LOT", "T");
        query.setParameter("PERIODIC_INSP", "T");
        query.setParameter("INST_MTSN", Long.valueOf(0));
        query.setParameter("PERCENT_QTY", Long.valueOf(100));
        query.setParameter("APPLIES_TO_CERTIFY", "F");
        query.setParameter("SOURCE_INSP", "T");
        query.setParameter("R_STATUS", "A");
        query.setParameter("ATTACHMENT_GRP", 0);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("CRIT_STATUS", "A");
        query.setParameter("ACCOUNTABILITY", "C");
        query.setParameter("ATTACHMENT_GRP_TEMPLATE", 0);
        query.setParameter("MEASUREMENT_TYPE", "A");
        query.setParameter("TOLERANCE_TYPE", "T");
        query.setParameter("PRELOAD_QTY_TYPE", String.valueOf(1));
        query.setParameter("ATTACHMENT_GRP_VIEWABLE", 0);
        query.setParameter("TOOL_NUMBERS_REQUIRED", "F");
        query.setParameter("MINIMUM_NUMBER_TOOLS_REQUIRED", Long.valueOf(0));
        query.setParameter("ALLOW_ATTRIBUTE_SPECS", "F");
        query.executeUpdate();
    }
    
    public void insertDefaultRiSetup(Session session, String businessUnit, String loginId) throws SQLException{
         StringBuilder sb = new StringBuilder(2000);
        sb.append(" INSERT INTO RI_SETUP (RISETUP_SN,  \n" +
        "      USING_NC_TRACE, DISP_RI_NC_BTH_HST,  \n" +
        "      FIRST_RECEIPT, HOLD_OPEN_IN_MRB, REQ_RESULT_TEXT,  \n" +
        "      REQ_PASS_FAIL, ALW_PF_ED_AFT_MEAS, SKIPACTIVE,  \n" +
        "      COUNTRY, DEF_UNITS, FORCE_FI_IF_FIRST, SAMP_MTHD_DFLT,  \n" +
        "      USE_DEF_IFNO_CRIT, REC_OR_PART_PRIOR,  \n" +
        "      ALLOW_MOD_PART_REV, NO_CRIT_CMNT1,  \n" +
        "      ALW_DT_ENT_ON_LOT, SKIP_CO_OF_ORIGIN,  \n" +
        "      EDIT_EXPIR_DATE, PRMPT_BF_LBL_PRINT,  \n" +
        "      DISP_LOT_NMBR_LABL, PRNT_NON_REQ_INSP,  \n" +
        "      ACTIVATE_TIME_TRAC, REVISION_DATE, REVISED_BY,  \n" +
        "      PGRP_GRP_ORD, COMM_GRP_ORD, SPEC_GRP_ORD,  \n" +
        "      STATUS_REQUIRED, LOCATION_VALIDATE, MANUFACTR_VALIDATE,  \n" +
        "      FACTORY_VALIDATE, GAGE_VALIDATE, FIRST_RCPT_KEY_REL,  \n" +
        "      SKIP_LOT_KEY_REL, AUTO_SAMP_KEY_REL, DFLT_KEY_REL_VAL,  \n" +
        "      SUBST_PART_REV, IGNORE_PART_REV, INSERT_AUTO_SAMP, INSP_TYPE_DFLT,  \n" +
        "      LABEL_SN, LABEL_PROMPT, SKIP_LOT_REJECT,  \n" +
        "      SKIP_LOT_SCRAP, SKIP_LOT_MRB, ACTIVATE_SRC_INSP,  \n" +
        "      CHECK_PART_REV, AUTOFILL_RCVR_CRIT,  \n" +
        "      APPLIES_TO_SI_LOC, APPLIES_TO_SI_MAN, APPLIES_TO_SI_FAC,  \n" +
        "      BUSINESS_UNIT, USE_SUP_OR_PN_CERT, Z14_STOP_SAMPLING,  \n" +
        "      Z14_NUM_STOP_SAMP, Z14_INIT_SAMP_LVL, PROJECT_VALIDATE,  \n" +
        "      APPLIES_TO_SI_PROJ, LOCK_PROJECT_FLD, SUPPLIER_VALIDATE,  \n" +
        "      APPLIES_TO_SI_SUP, IGNORE_CRIT_CERT, LOCKOUT_Z_CRIT_AQL,  \n" +
        "      REQUIRE_SERIAL_MEASUREMENTS, INVOKE_TRACE_CONTROL,  \n" +
        "      COMMENTS_MTSN, ATTACHMENT_GRP, CHECK_DUP_PN_SN,  \n" +
        "      FORCE_RI_MAINT_CMNTS, PO_NUMBER_VALIDATE,  \n" +
        "      APPLIES_TO_SI_PO_NUMBER, LOCK_PO_FLD, LOCK_PO_LINE_FLD,  \n" +
        "      PROGRAM_VALIDATE, APPLIES_TO_SI_PROGRAM,  \n" +
        "      ACTIVATE_PLANNING_CHECK, ALLOW_ALL_NC_SAMP,  \n" +
        "      DFLT_CRIT_STATUS, AUTOFILL_MAN_W_SUP, REQ_CRIT_APPROVAL,  \n" +
        "      REQ_APPROVAL_DIFF, APPROVAL_GROUP, USE_ITEM_MASTER_PART_GROUP,  \n" +
        "      ALLOW_DEFECT_CODE, CRIT_INST_TO_NC, CRIT_INST_HEADER_TO_NC,  \n" +
        "      CRIT_RMRK_TO_NC, CRIT_RMRK_HEADER_TO_NC,  \n" +
        "      ALLOW_NC_WO_MRB, LOCK_SITE_CODE, REQ_PO_LINE_NUM_SI,  \n" +
        "      CLAUSE_GRP_ORD, ALLOW_AUTO_GEN_TRACE_CODE,  \n" +
        "      REQ_INSPECTOR_ATTACH, ACTIVATE_FIRST_ARTICLE,  \n" +
        "      NOTIFY_FAI, ACTIVATE_FAI_RSLT, FORCE_FI_IF_FIRST_ARTICLE,  \n" +
        "      ACTIVATE_PURCH_DETAIL, ACTIVATE_PURCH_OUTBOUND,  \n" +
        "      OUTBOUND_ARD_TYPE, PREVENT_COMPLETE_WO_NC,  \n" +
        "      PAGE_HEADER_MTSN, PAGE_FOOTER_MTSN, ADD_PAGE_HEADER,  \n" +
        "      ADD_PAGE_FOOTER, REQ_INSPECTOR_REMARKS, SKIP_CO_OF_MELT,  \n" +
        "      COUNTRY_OF_MELT, ALLOW_LBL_PRINTING_STARTED,  \n" +
        "      PART_FAMILY_VALIDATE, USE_ITEM_MASTER_PART_FAMILY,  \n" +
        "      APPLIES_TO_SI_PART_FAMILY, USE_PROJECT_TO_PROGRAM,  \n" +
        "      ACTIVATE_SAMPLING_OVERRIDE, NUM_GOOD_RI_SAMP_OVERRIDE,  \n" +
        "      NUM_BAD_RI_STOP_SAMP_OVERRIDE, NUM_NC_STOP_SAMP_OVERRIDE,  \n" +
        "      LOCK_INSPECTION_REQUIRED, TRACE_CODE_METHOD,  \n" +
        "      LAST_SHORT_VALUE_USED, TOOL_NUMBERS_ENTERED,  \n" +
        "      REQ_ARD_OR_NC, LOCKOUT_Z_CRIT_INSP_LEVEL,  \n" +
        "      COMM_CODE_VALIDATE, HOST_ORDER_NUM_VALIDATE,  \n" +
        "      MAN_PROCESS_REF_VALIDATE, SUPPLIER_PART_NUM_VALIDATE,  \n" +
        "      MAN_PART_NUM_VALIDATE, WAREHOUSE_VALIDATE,  \n" +
        "      PART_GROUP_VALIDATE, SALES_ORD_NUM_VALIDATE,  \n" +
        "      SALES_ORD_LINE_NUM_VALIDATE,  \n" +
        "      ENABLE_CONFIG_UPDATE, DEACTIVATE_FAI_FOR_COTS,  \n" +
        "      PO_INSP_REQUIRED_VALIDATE, USE_ITEM_MASTER_COMM_REF_NUM,  \n" +
        "      FRC_DEFECT_CODE_FAIL_CRIT,  \n" +
        "      ARD_NUM_AT_TRACE, CONTRACT_VALIDATE, LOCK_CONTRACT_FLD,  \n" +
        "      APPLIES_TO_SI_CONTRACT, AUTO_EXP_CRIT_INSTR  \n" +
        "      ) values (  \n" +
        "      :RISETUP_SN,  \n" +
        "      :USING_NC_TRACE, :DISP_RI_NC_BTH_HST, :FIRST_RECEIPT,  \n" +
        "      :HOLD_OPEN_IN_MRB, :REQ_RESULT_TEXT, :REQ_PASS_FAIL,  \n" +
        "      :ALW_PF_ED_AFT_MEAS, :SKIPACTIVE, :COUNTRY, :DEF_UNITS,  \n" +
        "      :FORCE_FI_IF_FIRST, :SAMP_MTHD_DFLT,  \n" +
        "      :USE_DEF_IFNO_CRIT, :REC_OR_PART_PRIOR,  \n" +
        "      :ALLOW_MOD_PART_REV, :NO_CRIT_CMNT1,  \n" +
        "      :ALW_DT_ENT_ON_LOT, :SKIP_CO_OF_ORIGIN,  \n" +
        "      :EDIT_EXPIR_DATE, :PRMPT_BF_LBL_PRINT, :DISP_LOT_NMBR_LABL,  \n" +
        "      :PRNT_NON_REQ_INSP, :ACTIVATE_TIME_TRAC,  \n" +
        "      :REVISION_DATE, :REVISED_BY, :PGRP_GRP_ORD,  \n" +
        "      :COMM_GRP_ORD, :SPEC_GRP_ORD, :STATUS_REQUIRED,  \n" +
        "      :LOCATION_VALIDATE, :MANUFACTR_VALIDATE,  \n" +
        "      :FACTORY_VALIDATE, :GAGE_VALIDATE, :FIRST_RCPT_KEY_REL,  \n" +
        "      :SKIP_LOT_KEY_REL, :AUTO_SAMP_KEY_REL, :DFLT_KEY_REL_VAL,  \n" +
        "      :SUBST_PART_REV, :IGNORE_PART_REV,  \n" +
        "      :INSERT_AUTO_SAMP, :INSP_TYPE_DFLT, :LABEL_SN, :LABEL_PROMPT,  \n" +
        "      :SKIP_LOT_REJECT, :SKIP_LOT_SCRAP, :SKIP_LOT_MRB,  \n" +
        "      :ACTIVATE_SRC_INSP, :CHECK_PART_REV,  \n" +
        "      :AUTOFILL_RCVR_CRIT, :APPLIES_TO_SI_LOC,  \n" +
        "      :APPLIES_TO_SI_MAN, :APPLIES_TO_SI_FAC, :BUSINESS_UNIT,  \n" +
        "      :USE_SUP_OR_PN_CERT, :Z14_STOP_SAMPLING,  \n" +
        "      :Z14_NUM_STOP_SAMP, :Z14_INIT_SAMP_LVL, :PROJECT_VALIDATE,  \n" +
        "      :APPLIES_TO_SI_PROJ, :LOCK_PROJECT_FLD, :SUPPLIER_VALIDATE,  \n" +
        "      :APPLIES_TO_SI_SUP, :IGNORE_CRIT_CERT, :LOCKOUT_Z_CRIT_AQL,  \n" +
        "      :REQUIRE_SERIAL_MEASUREMENTS, :INVOKE_TRACE_CONTROL,  \n" +
        "      :COMMENTS_MTSN, :ATTACHMENT_GRP, :CHECK_DUP_PN_SN,  \n" +
        "      :FORCE_RI_MAINT_CMNTS, :PO_NUMBER_VALIDATE,  \n" +
        "      :APPLIES_TO_SI_PO_NUMBER, :LOCK_PO_FLD, :LOCK_PO_LINE_FLD,  \n" +
        "      :PROGRAM_VALIDATE, :APPLIES_TO_SI_PROGRAM,  \n" +
        "      :ACTIVATE_PLANNING_CHECK, :ALLOW_ALL_NC_SAMP,  \n" +
        "      :DFLT_CRIT_STATUS, :AUTOFILL_MAN_W_SUP, :REQ_CRIT_APPROVAL,  \n" +
        "      :REQ_APPROVAL_DIFF, :APPROVAL_GROUP, :USE_ITEM_MASTER_PART_GROUP,  \n" +
        "      :ALLOW_DEFECT_CODE, :CRIT_INST_TO_NC, :CRIT_INST_HEADER_TO_NC,  \n" +
        "      :CRIT_RMRK_TO_NC, :CRIT_RMRK_HEADER_TO_NC,  \n" +
        "      :ALLOW_NC_WO_MRB, :LOCK_SITE_CODE, :REQ_PO_LINE_NUM_SI,  \n" +
        "      :CLAUSE_GRP_ORD, :ALLOW_AUTO_GEN_TRACE_CODE,  \n" +
        "      :REQ_INSPECTOR_ATTACH, :ACTIVATE_FIRST_ARTICLE,  \n" +
        "      :NOTIFY_FAI, :ACTIVATE_FAI_RSLT, :FORCE_FI_IF_FIRST_ARTICLE,  \n" +
        "      :ACTIVATE_PURCH_DETAIL, :ACTIVATE_PURCH_OUTBOUND,  \n" +
        "      :OUTBOUND_ARD_TYPE, :PREVENT_COMPLETE_WO_NC,  \n" +
        "      :PAGE_HEADER_MTSN, :PAGE_FOOTER_MTSN, :ADD_PAGE_HEADER,  \n" +
        "      :ADD_PAGE_FOOTER, :REQ_INSPECTOR_REMARKS,  \n" +
        "      :SKIP_CO_OF_MELT, :COUNTRY_OF_MELT, :ALLOW_LBL_PRINTING_STARTED,  \n" +
        "      :PART_FAMILY_VALIDATE, :USE_ITEM_MASTER_PART_FAMILY,  \n" +
        "      :APPLIES_TO_SI_PART_FAMILY, :USE_PROJECT_TO_PROGRAM,  \n" +
        "      :ACTIVATE_SAMPLING_OVERRIDE, :NUM_GOOD_RI_SAMP_OVERRIDE,  \n" +
        "      :NUM_BAD_RI_STOP_SAMP_OVERRIDE, :NUM_NC_STOP_SAMP_OVERRIDE,  \n" +
        "      :LOCK_INSPECTION_REQUIRED, :TRACE_CODE_METHOD,  \n" +
        "      :LAST_SHORT_VALUE_USED, :TOOL_NUMBERS_ENTERED,  \n" +
        "      :REQ_ARD_OR_NC, :LOCKOUT_Z_CRIT_INSP_LEVEL,  \n" +
        "      :COMM_CODE_VALIDATE, :HOST_ORDER_NUM_VALIDATE,  \n" +
        "      :MAN_PROCESS_REF_VALIDATE, :SUPPLIER_PART_NUM_VALIDATE,  \n" +
        "      :MAN_PART_NUM_VALIDATE, :WAREHOUSE_VALIDATE,  \n" +
        "      :PART_GROUP_VALIDATE, :SALES_ORD_NUM_VALIDATE,  \n" +
        "      :SALES_ORD_LINE_NUM_VALIDATE,  \n" +
        "      :ENABLE_CONFIG_UPDATE, :DEACTIVATE_FAI_FOR_COTS,  \n" +
        "      :PO_INSP_REQUIRED_VALIDATE, :USE_ITEM_MASTER_COMM_REF_NUM,  \n" +
        "      :FRC_DEFECT_CODE_FAIL_CRIT,  \n" +
        "      :ARD_NUM_AT_TRACE, :CONTRACT_VALIDATE, :LOCK_CONTRACT_FLD,  \n" +
        "      :APPLIES_TO_SI_CONTRACT, :AUTO_EXP_CRIT_INSTR) ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("RISETUP_SN", 1);
        query.setParameter("USING_NC_TRACE", "T");
        query.setParameter("DISP_RI_NC_BTH_HST", "B");
        query.setParameter("FIRST_RECEIPT", "F");
        query.setParameter("HOLD_OPEN_IN_MRB", "T");
        query.setParameter("REQ_RESULT_TEXT", "N");
        query.setParameter("REQ_PASS_FAIL", "M");
        query.setParameter("ALW_PF_ED_AFT_MEAS", "P");
        query.setParameter("SKIPACTIVE", "F");
        query.setParameter("COUNTRY", "USA");
        query.setParameter("DEF_UNITS", "EA");
        query.setParameter("FORCE_FI_IF_FIRST", "F");
        query.setParameter("SAMP_MTHD_DFLT", "%");
        query.setParameter("USE_DEF_IFNO_CRIT", "T");
        query.setParameter("REC_OR_PART_PRIOR", "R");
        query.setParameter("ALLOW_MOD_PART_REV", "F");
        query.setParameter("NO_CRIT_CMNT1", "Comment");
        query.setParameter("ALW_DT_ENT_ON_LOT", "F");
        query.setParameter("SKIP_CO_OF_ORIGIN", "F");
        query.setParameter("EDIT_EXPIR_DATE", "T");
        query.setParameter("PRMPT_BF_LBL_PRINT", "F");
        query.setParameter("DISP_LOT_NMBR_LABL", "F");
        query.setParameter("PRNT_NON_REQ_INSP", "F");
        query.setParameter("ACTIVATE_TIME_TRAC", "T");
        query.setParameter("REVISION_DATE", dateUtils.getCurrentUTCDate());
        query.setParameter("REVISED_BY", "system");
        query.setParameter("PGRP_GRP_ORD", Long.valueOf(1));
        query.setParameter("COMM_GRP_ORD", Long.valueOf(1));
        query.setParameter("SPEC_GRP_ORD", Long.valueOf(1));
        query.setParameter("STATUS_REQUIRED", "T");
        query.setParameter("LOCATION_VALIDATE", "O");
        query.setParameter("MANUFACTR_VALIDATE", "O");
        query.setParameter("FACTORY_VALIDATE", "O");
        query.setParameter("GAGE_VALIDATE", "O");
        query.setParameter("FIRST_RCPT_KEY_REL", "S");
        query.setParameter("SKIP_LOT_KEY_REL", "S");
        query.setParameter("AUTO_SAMP_KEY_REL", "S");
        query.setParameter("DFLT_KEY_REL_VAL", "N/A");
        query.setParameter("SUBST_PART_REV", "N/A");
        query.setParameter("IGNORE_PART_REV", "F");
        query.setParameter("INSERT_AUTO_SAMP", "F");
        query.setParameter("INSP_TYPE_DFLT", "L");
        query.setParameter("LABEL_SN", 0);
        query.setParameter("LABEL_PROMPT", "F");
        query.setParameter("SKIP_LOT_REJECT", "F");
        query.setParameter("SKIP_LOT_SCRAP", "F");
        query.setParameter("SKIP_LOT_MRB", "F");
        query.setParameter("ACTIVATE_SRC_INSP", "F");
        query.setParameter("CHECK_PART_REV", "N");
        query.setParameter("AUTOFILL_RCVR_CRIT", "A");
        query.setParameter("APPLIES_TO_SI_LOC", "T");
        query.setParameter("APPLIES_TO_SI_MAN", "T");
        query.setParameter("APPLIES_TO_SI_FAC", "T");
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("USE_SUP_OR_PN_CERT", "B");
        query.setParameter("Z14_STOP_SAMPLING", "T");
        query.setParameter("Z14_NUM_STOP_SAMP", 10);
        query.setParameter("Z14_INIT_SAMP_LVL", "Z14N");
        query.setParameter("PROJECT_VALIDATE", "O");
        query.setParameter("APPLIES_TO_SI_PROJ", "T");
        query.setParameter("LOCK_PROJECT_FLD", "F");
        query.setParameter("SUPPLIER_VALIDATE", "O");
        query.setParameter("APPLIES_TO_SI_SUP", "T");
        query.setParameter("IGNORE_CRIT_CERT", "T");
        query.setParameter("LOCKOUT_Z_CRIT_AQL", "T");
        query.setParameter("REQUIRE_SERIAL_MEASUREMENTS", "T");
        query.setParameter("INVOKE_TRACE_CONTROL", "p");
        query.setParameter("COMMENTS_MTSN", Long.valueOf(0));
        query.setParameter("ATTACHMENT_GRP", 0);
        query.setParameter("CHECK_DUP_PN_SN", "M");
        query.setParameter("FORCE_RI_MAINT_CMNTS", "T");
        query.setParameter("PO_NUMBER_VALIDATE", "O");
        query.setParameter("APPLIES_TO_SI_PO_NUMBER", "T");
        query.setParameter("LOCK_PO_FLD", "F");
        query.setParameter("LOCK_PO_LINE_FLD", "F");
        query.setParameter("PROGRAM_VALIDATE", "O");
        query.setParameter("APPLIES_TO_SI_PROGRAM", "T");
        query.setParameter("ACTIVATE_PLANNING_CHECK", "F");
        query.setParameter("ALLOW_ALL_NC_SAMP", "F");
        query.setParameter("DFLT_CRIT_STATUS", "COMP");
        query.setParameter("AUTOFILL_MAN_W_SUP", "F");
        query.setParameter("REQ_CRIT_APPROVAL", "F");
        query.setParameter("REQ_APPROVAL_DIFF", "F");
        query.setParameter("APPROVAL_GROUP", "");
        query.setParameter("USE_ITEM_MASTER_PART_GROUP", "T");
        query.setParameter("ALLOW_DEFECT_CODE", "T");
        query.setParameter("CRIT_INST_TO_NC", "T");
        query.setParameter("CRIT_INST_HEADER_TO_NC", "T");
        query.setParameter("CRIT_RMRK_TO_NC", "T");
        query.setParameter("CRIT_RMRK_HEADER_TO_NC", "T");
        query.setParameter("ALLOW_NC_WO_MRB", "F");
        query.setParameter("LOCK_SITE_CODE", "T");
        query.setParameter("REQ_PO_LINE_NUM_SI", "T");
        query.setParameter("CLAUSE_GRP_ORD", Long.valueOf(1));
        query.setParameter("ALLOW_AUTO_GEN_TRACE_CODE", "F");
        query.setParameter("REQ_INSPECTOR_ATTACH", "F");
        query.setParameter("ACTIVATE_FIRST_ARTICLE", "F");
        query.setParameter("FORCE_FI_IF_FIRST_ARTICLE", "F");
        query.setParameter("NOTIFY_FAI", "F");
        query.setParameter("ACTIVATE_FAI_RSLT", "F");
        query.setParameter("ACTIVATE_PURCH_DETAIL", "D");
        query.setParameter("ACTIVATE_PURCH_OUTBOUND", "F");
        query.setParameter("OUTBOUND_ARD_TYPE", "D");
        query.setParameter("PREVENT_COMPLETE_WO_NC", "T");
        query.setParameter("PAGE_HEADER_MTSN", Long.valueOf(0));
        query.setParameter("PAGE_FOOTER_MTSN", Long.valueOf(0));
        query.setParameter("ADD_PAGE_FOOTER", "F");
        query.setParameter("ADD_PAGE_HEADER", "F");
        query.setParameter("REQ_INSPECTOR_REMARKS", "N");
        query.setParameter("SKIP_CO_OF_MELT", "F");
        query.setParameter("COUNTRY_OF_MELT", "USA");
        query.setParameter("ALLOW_LBL_PRINTING_STARTED", "F");
        query.setParameter("PART_FAMILY_VALIDATE", "O");
        query.setParameter("USE_ITEM_MASTER_PART_FAMILY", "T");
        query.setParameter("APPLIES_TO_SI_PART_FAMILY", "F");
        query.setParameter("USE_PROJECT_TO_PROGRAM", "F");
        query.setParameter("ACTIVATE_SAMPLING_OVERRIDE", "F");
        query.setParameter("NUM_GOOD_RI_SAMP_OVERRIDE", 30);
        query.setParameter("NUM_BAD_RI_STOP_SAMP_OVERRIDE", 1);
        query.setParameter("NUM_NC_STOP_SAMP_OVERRIDE", 1);
        query.setParameter("LOCK_INSPECTION_REQUIRED", "F");
        query.setParameter("TRACE_CODE_METHOD", "L");
        query.setParameter("LAST_SHORT_VALUE_USED", "AAAAA");
        query.setParameter("TOOL_NUMBERS_ENTERED", "N");
        query.setParameter("REQ_ARD_OR_NC", "F");
        query.setParameter("LOCKOUT_Z_CRIT_INSP_LEVEL", "T");
        query.setParameter("CONTRACT_VALIDATE", "O");
        query.setParameter("COMM_CODE_VALIDATE", "O");
        query.setParameter("HOST_ORDER_NUM_VALIDATE", "O");
        query.setParameter("MAN_PROCESS_REF_VALIDATE", "O");
        query.setParameter("SUPPLIER_PART_NUM_VALIDATE", "O");
        query.setParameter("MAN_PART_NUM_VALIDATE", "O");
        query.setParameter("PO_INSP_REQUIRED_VALIDATE", "N");
        query.setParameter("WAREHOUSE_VALIDATE", "O");
        query.setParameter("PART_GROUP_VALIDATE", "O");
        query.setParameter("SALES_ORD_NUM_VALIDATE", "O");
        query.setParameter("SALES_ORD_LINE_NUM_VALIDATE", "O");
        query.setParameter("ENABLE_CONFIG_UPDATE", "F");
        query.setParameter("DEACTIVATE_FAI_FOR_COTS", "F");
        query.setParameter("USE_ITEM_MASTER_COMM_REF_NUM", "T");
        query.setParameter("FRC_DEFECT_CODE_FAIL_CRIT", "M");
        query.setParameter("ARD_NUM_AT_TRACE", "F");
        query.setParameter("LOCK_CONTRACT_FLD", "F");
        query.setParameter("APPLIES_TO_SI_CONTRACT", "T");
        query.setParameter("AUTO_EXP_CRIT_INSTR", "F");
        query.executeUpdate();
    }
    
    
    
    
    public void insertDefaultSnSetup(Session session, String businessUnit, String loginId) throws SQLException{
        List<BaseDAO.QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"snsetupSn", 1L));
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        SnSetup record = querySingle(session, SnSetup.class, conditions);;
        if(isNull(record)){
            Date now = utilDAO.getCurrentUTCDate();
            record = new SnSetup();
            record.setActivateRevDiffCheck("F");
            record.setActivateTraceItemConfig("F");
            record.setAllowCommentWithZeroDefect("T");
            record.setAllowDateCodeEntry("T");
            record.setAllowDevApprOpenNc("M");
            record.setAllowDupLl("F");
            record.setAllowMultipleTiEntry("F");
            record.setAllowPhantomSnAssign("F");
            record.setAllowSuppressExtParts("T");
            record.setAlwRetstReinspct("T");
            record.setAttachmentGrp(0);
            record.setAutoCreateConfiguration("T");
            record.setBusinessUnit(businessUnit);
            record.setCheckPartRev("F");
            record.setClearAllTiFields("F");
            record.setCnfgLSnValidate("V");
            record.setCnfgUSnValidate("V");
            record.setCommentsMtsn(0L);
            record.setComponentDateValidate("O");
            record.setComponentHeatValidate("O");
            record.setComponentLotValidate("O");
            record.setComponentRefDesigValidate("O");
            record.setComponentSnValidate("O");
            record.setComponentTraceValidate("O");
            record.setComponentValidate("O");
            record.setContractValidate("O");
            record.setCsnUniqOrSnPn("P");
            record.setCustSnValidate("V");
            record.setDateCodeValidate("O");
            record.setDefaultAllowRevDiffValue("F");
            record.setDefaultOpcodeConfig("ASBLT");
            record.setDefectValidate("O");
            record.setDfltEssOpCode("ESS");
            record.setDfltLabelOpCode("ASSIGN");
            record.setDfltReAsgnOpcde("REASSIGN");
            record.setDfltScrapOpCode("SCRAP");
            record.setDfltStockOpCode("STOCK");
            record.setDfltUnAsgnOpcde("UNASSIGN");
            record.setDfltWaveOpCode("WAVE");
            record.setDisableCompDetails("F");
            record.setEmployeeValidate("O");
            record.setEnableConfigUpdate("T");
            record.setEnableLowerQaConfirm("F");
            record.setFilterOpcodeFindForm("F");
            record.setForceCompDetailsByDefect("F");
            record.setGageValidate("O");
            record.setHeatCodeValidate("O");
            record.setIgnoreTraceByUid("T");
            record.setIncrementBomRevisionTrace("F");
            record.setInvokeTraceControl("P");
            record.setInvokeTraceControlDevice("T");
            record.setLockContractFld("F");
            record.setLockOpcodeOnFailChain("F");
            record.setLockPartRev("T");
            record.setLockProjectFld("F");
            record.setLockUlConfgCmnt("T");
            record.setLotCodeValidate("O");
            record.setLowerRevFromBomRecv("T");
            record.setLowerWorkOrderValidate("O");
            record.setMoveOpcodeAfterPart("F");
            record.setOperationValidate("O");
            record.setPnValidate("O");
            record.setProjectValidate("O");
            record.setPromptTestInspPrint("F");
            record.setRNmbrValidate("M");
            record.setReceiverValidate("O");
            record.setRemoveFailChainChildRecs("F");
            record.setReqCnfmDfctInfo("T");
            record.setRequireGotoUsesSnpn("F");
            record.setRequireStepOrder("F");
            record.setRequireStepOrderSub("F");
            record.setRevFromBomRecv("R");
            record.setRevisedBy("system");
            record.setRevisionDate(now);
            record.setSetRetstReinspct("T");
            record.setShowAllNcViewConfig("T");
            record.setShowInspectionPartRev("T");
            record.setShowItemMasterPartRev("F");
            record.setShowWoInfoOnInspection("F");
            record.setSkipDefectNoPF("T");
            record.setSnGtrThanWoQty("P");
            record.setSnUniqueOrSnPn("P");
            record.setSnValidate("V");
            record.setSnsetupSn(1);
            record.setSubstPartNumber("N/A");
            record.setSubstPartRev("N/A");
            record.setSubstPartRevSpecInst("N/A");
            record.setSubstWorkOrder("N/A");
            record.setSupplierValidate("O");
            record.setSuppressNonTraceItems("T");
            record.setToolNumbersEntered("N");
            record.setTraceCodeValidate("O");
            record.setTurnOffPartRevSpecInst("T");
            record.setUpdateBomFromItemMaster("T");
            record.setUpdateConfigFromBom("D");
            record.setUpdateOpcodeInConfigChain("T");
            record.setUpdtNxtRtedOpcd("T");
            record.setUpdtQueTimeHrs("T");
            record.setUpdtWoStatus("T");
            record.setUseAllRevsWhenUsingBom("T");
            record.setUseAltOpDeviceApproval("F");
            record.setUseDevHistRecsOnly("T");
            record.setUseEffDateToCreateConfig("F");
            record.setUseOperationToDefectRel("F");
            record.setUseRefdesigCompFromBom("F");
            record.setUseSnFromRi("T");
            record.setUsingNcTrace("T");
            record.setUsingSpecInstructions("T");
            record.setValidateConfigAfterChange("F");
            record.setValidateLowerLevelComplete("P");
            record.setValidatePhantomNextAssembly("O");
            record.setWarnIfRetestInsp("T");
            record.setWoValidate("O");
            record.setWorkCenterValidate("O");
            
            SnSetupExt ext = new SnSetupExt();
            record.setSnSetupExt(ext);
            ext.setSnSetup(record);
            
            session.save(record);
        }
    }
    
    
    public void insertDefaultSrSetup(Session session, String businessUnit, String loginId) throws SQLException{
         StringBuilder sb = new StringBuilder(2000);
        sb.append(" INSERT INTO SR_SETUP (SR_CATEGORY, SR_CATEGORY_DESC,  \n" +
        "      SR_CATEGORY_REV, REVISED_BY, REVISION_DATE, VENDOR_TYPE_VALIDATE,  \n" +
        "      COMMODITY_VALIDATE, CAPABILITY_VALIDATE, PN_VALIDATE, USE_NC_CCA_CODE,  \n" +
        "      USE_CA_CCA_CODE, CA_ALLOW_NEGATIVE, NC_ALLOW_NEGATIVE, USE_NC_SCALES,  \n" +
        "      ALW_NCPCS_GT_NCQTY, QUAL_USES_DATE_REC, USE_WORK_DAYS, CA_STATUS_RATE,  \n" +
        "      SR_CERT_FROM_SM_PN, VALUE_FOR_NO_MONTH, RECALC_CA_DATE_REQ, DATE_FOR_DELIVERY,  \n" +
        "      VALUE_FOR_DORMANT, DORMANT_INACTIVE_MONTHS, CALC_ACTIVE_OR_CAL,  \n" +
        "      NULL_DATE_ONTIME, COMMENTS_MTSN, ATTACHMENT_GRP, WIN_OR_SCALE_DEL,  \n" +
        "      CARRYOVER_FOR_NO_ACTIV, CARRYOVER_FOR_NO_RECPT, ALERT_USE_RATE,  \n" +
        "      USE_IN_SKIP_LOT, SKIP_LOT_USE_RATING, LOW_RATING_DISABLE_SKIP_LOT,  \n" +
        "      LOW_RATING_RESET_QUAL_LOTS, PART_STATUS_EFFECTIVE_FROM, PART_STATUS_EFFECTIVE_TO,  \n" +
        "      SUPL_STAT_FOR_CALC, RTNG_TYPE_ON_LETT, CA_POINTS, CA_LATE_POINTS,  \n" +
        "      CA_LATE_FLW_PNTS, RI_WEIGHT_PIECES, RI_DELIV_PIECES, EARLY_SHIP_DAYS,  \n" +
        "      LATE_SHIP_DAYS, NCP_WEIGHT_PIECES, NCR_WEIGHT_PIECES, Q_NC_REC,  \n" +
        "      Q_CA, R_RI_DEL, R_NC_REC, R_CA, GBL_DLVR_PRFM_TRGT, GBL_QLTY_PRFM_TRGT,  \n" +
        "      BUSINESS_UNIT, R_STATUS, CA_INCLUDE_LATE_TASKS, RI_DATE_SCHEDULED, RI_DATE_PROMISED,  \n" +
        "      RI_DATE_MRP, PO_DATE_SCHEDULED, PO_DATE_PROMISED, PO_DATE_MRP, PO_NULL_DATE_ONTIME, \n" +
        "      D_RI_DEL, D_PO_DEL, Q_QUAL_ANALYSIS, Q_NC, R_PO_DEL, R_QUAL_ANALYSIS, R_NC, \n" +
        "      PO_WINDOW_OR_SCALE, PO_EARLY_SHIP_DAYS, PO_LATE_SHIP_DAYS, NC_WEIGHT_PIECES)  \n" +
        "      values (:SR_CATEGORY, :SR_CATEGORY_DESC, :SR_CATEGORY_REV, :REVISED_BY,  \n" +
        "      :REVISION_DATE, :VENDOR_TYPE_VALIDATE, :COMMODITY_VALIDATE,  \n" +
        "      :CAPABILITY_VALIDATE, :PN_VALIDATE, :USE_NC_CCA_CODE, :USE_CA_CCA_CODE,  \n" +
        "      :CA_ALLOW_NEGATIVE, :NC_ALLOW_NEGATIVE, :USE_NC_SCALES, :ALW_NCPCS_GT_NCQTY,  \n" +
        "      :QUAL_USES_DATE_REC, :USE_WORK_DAYS, :CA_STATUS_RATE, :SR_CERT_FROM_SM_PN,  \n" +
        "      :VALUE_FOR_NO_MONTH, :RECALC_CA_DATE_REQ, :DATE_FOR_DELIVERY,  \n" +
        "      :VALUE_FOR_DORMANT, :DORMANT_INACTIVE_MONTHS, :CALC_ACTIVE_OR_CAL,  \n" +
        "      :NULL_DATE_ONTIME, :COMMENTS_MTSN, :ATTACHMENT_GRP, :WIN_OR_SCALE_DEL,  \n" +
        "      :CARRYOVER_FOR_NO_ACTIV, :CARRYOVER_FOR_NO_RECPT, :ALERT_USE_RATE,  \n" +
        "      :USE_IN_SKIP_LOT, :SKIP_LOT_USE_RATING, :LOW_RATING_DISABLE_SKIP_LOT,  \n" +
        "      :LOW_RATING_RESET_QUAL_LOTS, :PART_STATUS_EFFECTIVE_FROM, :PART_STATUS_EFFECTIVE_TO,  \n" +
        "      :SUPL_STAT_FOR_CALC, :RTNG_TYPE_ON_LETT, :CA_POINTS, :CA_LATE_POINTS,  \n" +
        "      :CA_LATE_FLW_PNTS, :RI_WEIGHT_PIECES, :RI_DELIV_PIECES, :EARLY_SHIP_DAYS,  \n" +
        "      :LATE_SHIP_DAYS, :NCP_WEIGHT_PIECES, :NCR_WEIGHT_PIECES, :Q_NC_REC,  \n" +
        "      :Q_CA, :R_RI_DEL, :R_NC_REC, :R_CA, :GBL_DLVR_PRFM_TRGT, :GBL_QLTY_PRFM_TRGT,  \n" +
        "      :BUSINESS_UNIT, :R_STATUS, :CA_INCLUDE_LATE_TASKS, :RI_DATE_SCHEDULED, :RI_DATE_PROMISED,  \n" +
        "      :RI_DATE_MRP, :PO_DATE_SCHEDULED, :PO_DATE_PROMISED, :PO_DATE_MRP, :PO_NULL_DATE_ONTIME, \n" +
        "      :D_RI_DEL, :D_PO_DEL, :Q_QUAL_ANALYSIS, :Q_NC, :R_PO_DEL, :R_QUAL_ANALYSIS, :R_NC, \n" +
        "      :PO_WINDOW_OR_SCALE, :PO_EARLY_SHIP_DAYS, :PO_LATE_SHIP_DAYS, :NC_WEIGHT_PIECES)  \n");


        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("SR_CATEGORY", "DEFAULT");
        query.setParameter("SR_CATEGORY_DESC", "Default Category ");
        query.setParameter("SR_CATEGORY_REV", 1);
        query.setParameter("REVISED_BY", "system");
        query.setParameter("REVISION_DATE", dateUtils.getCurrentUTCDate());
        query.setParameter("VENDOR_TYPE_VALIDATE", "O");
        query.setParameter("COMMODITY_VALIDATE", "O");
        query.setParameter("CAPABILITY_VALIDATE", "O");
        query.setParameter("PN_VALIDATE", "l");
        query.setParameter("USE_NC_CCA_CODE", "F");
        query.setParameter("USE_CA_CCA_CODE", "T");
        query.setParameter("CA_ALLOW_NEGATIVE", "T");
        query.setParameter("NC_ALLOW_NEGATIVE", "T");
        query.setParameter("USE_NC_SCALES", "F");
        query.setParameter("ALW_NCPCS_GT_NCQTY", "F");
        query.setParameter("QUAL_USES_DATE_REC", "F");
        query.setParameter("USE_WORK_DAYS", "T");
        query.setParameter("CA_STATUS_RATE", "CLS");
        query.setParameter("SR_CERT_FROM_SM_PN", "S");
        query.setParameter("VALUE_FOR_NO_MONTH", Long.valueOf(100));
        query.setParameter("RECALC_CA_DATE_REQ", "F");
        query.setParameter("DATE_FOR_DELIVERY", "P");
        query.setParameter("VALUE_FOR_DORMANT", -1);
        query.setParameter("DORMANT_INACTIVE_MONTHS", Long.valueOf(24));
        query.setParameter("CALC_ACTIVE_OR_CAL", "C");
        query.setParameter("NULL_DATE_ONTIME", "F");
        query.setParameter("COMMENTS_MTSN", Long.valueOf(0));
        query.setParameter("ATTACHMENT_GRP", 0);
        query.setParameter("WIN_OR_SCALE_DEL", "Window");
        query.setParameter("CARRYOVER_FOR_NO_ACTIV", "T");
        query.setParameter("CARRYOVER_FOR_NO_RECPT", "T");
        query.setParameter("ALERT_USE_RATE", "Q01");
        query.setParameter("USE_IN_SKIP_LOT", "F");
        query.setParameter("SKIP_LOT_USE_RATING", "Q12");
        query.setParameter("LOW_RATING_DISABLE_SKIP_LOT", "F");
        query.setParameter("LOW_RATING_RESET_QUAL_LOTS", "F");
        query.setParameter("PART_STATUS_EFFECTIVE_FROM", "T");
        query.setParameter("PART_STATUS_EFFECTIVE_TO", "T");
        query.setParameter("SUPL_STAT_FOR_CALC", "A");
        query.setParameter("RTNG_TYPE_ON_LETT", "B");
        query.setParameter("CA_POINTS", BigDecimal.valueOf(5));
        query.setParameter("CA_LATE_POINTS", BigDecimal.TEN);
        query.setParameter("CA_LATE_FLW_PNTS", BigDecimal.valueOf(15));
        query.setParameter("RI_WEIGHT_PIECES", Long.valueOf(100));
        query.setParameter("RI_DELIV_PIECES", Long.valueOf(100));
        query.setParameter("EARLY_SHIP_DAYS", Long.valueOf(999));
        query.setParameter("LATE_SHIP_DAYS", Long.valueOf(3));
        query.setParameter("NCP_WEIGHT_PIECES", Long.valueOf(100));
        query.setParameter("NCR_WEIGHT_PIECES", Long.valueOf(100));
        query.setParameter("Q_NC_REC", BigDecimal.valueOf(80));
        query.setParameter("Q_CA", BigDecimal.valueOf(20));
        query.setParameter("R_RI_DEL", BigDecimal.valueOf(30));
        query.setParameter("R_NC_REC", BigDecimal.valueOf(50));
        query.setParameter("R_CA", BigDecimal.TEN);
        query.setParameter("GBL_DLVR_PRFM_TRGT", Long.valueOf(95));
        query.setParameter("GBL_QLTY_PRFM_TRGT", Long.valueOf(98));
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("R_STATUS", "A");
        query.setParameter("CA_INCLUDE_LATE_TASKS", "F");
        query.setParameter("RI_DATE_SCHEDULED", "F");
        query.setParameter("RI_DATE_PROMISED", "F");
        query.setParameter("RI_DATE_MRP", "F");
        query.setParameter("PO_DATE_SCHEDULED", "F");
        query.setParameter("PO_DATE_PROMISED", "F");
        query.setParameter("PO_DATE_MRP", "F");
        query.setParameter("PO_NULL_DATE_ONTIME", "F");
        query.setParameter("D_RI_DEL", Long.valueOf(70));
        query.setParameter("D_PO_DEL", Long.valueOf(30));
        query.setParameter("Q_QUAL_ANALYSIS", Long.valueOf(10));
        query.setParameter("Q_NC", Long.valueOf(70));
        query.setParameter("R_PO_DEL", Long.valueOf(10));
        query.setParameter("R_QUAL_ANALYSIS", Long.valueOf(5));
        query.setParameter("R_NC", Long.valueOf(45));
        query.setParameter("PO_WINDOW_OR_SCALE", "Window");
        query.setParameter("PO_EARLY_SHIP_DAYS", Long.valueOf(999));
        query.setParameter("PO_LATE_SHIP_DAYS", Long.valueOf(3));
        query.setParameter("NC_WEIGHT_PIECES", Long.valueOf(100));
        query.executeUpdate();
    }
    
    public void insertDefaultAmReports(Session session, String businessUnit, String loginId) throws SQLException{
         StringBuilder sb = new StringBuilder(2000);
        sb.append(" INSERT INTO AM_AUDIT_REPORT (AM_RPT_TYPE,   \n" +
        "        BUSINESS_UNIT, AM_RPT_TYPE_ORDER, SHOW_SUPP_CONTACT,   \n" +
        "        SHOW_INTRO_MTSN, INTRO_MTSN, SHOW_NC_LIST,   \n" +
        "        SHOW_RECEIPT_HIST, SHOW_COMM_LIST, SHOW_PROCESS_LIST,    \n" +
        "        SHOW_PARTGRP_LIST, SHOW_PARTNUM_LIST, SHOW_AUDIT_RESULT,    \n" +
        "        SHOW_AUDIT_PROC, MONTHS_NC_HIST, MONTHS_RECPT_HIST,    \n" +
        "        NC_STATUS_RATE, USE_NC_CCA_CODE, DFLT_LINES_HEADER,    \n" +
        "        DFLT_LINES_BODY, DFLT_LINES_FOOTER, AM_RPT_INT_EXT,    \n" +
        "        REPORT_STYLE, SHOW_ATTENTION, SHOW_REPORT_TITLE,   \n" +
        "        CLOSE_MTSN, SHOW_CLOSE_MTSN, SHOW_AUTHOR,   \n" +
        "        SHOW_AUTH_TITLE, ADD_PAGE_HEADER, ADD_PAGE_FOOTER,   \n" +
        "        SHOW_IDENTIFICATION, REPORT_ID_TYPE, SHOW_PROJECT, SHOW_SCORING)   \n" +
        "        values (:AM_RPT_TYPE, :BUSINESS_UNIT,    \n" +
        "        :AM_RPT_TYPE_ORDER, :SHOW_SUPP_CONTACT, :SHOW_INTRO_MTSN,    \n" +
        "        :INTRO_MTSN, :SHOW_NC_LIST, :SHOW_RECEIPT_HIST,    \n" +
        "        :SHOW_COMM_LIST, :SHOW_PROCESS_LIST, :SHOW_PARTGRP_LIST,    \n" +
        "        :SHOW_PARTNUM_LIST, :SHOW_AUDIT_RESULT, :SHOW_AUDIT_PROC,    \n" +
        "        :MONTHS_NC_HIST, :MONTHS_RECPT_HIST, :NC_STATUS_RATE,    \n" +
        "        :USE_NC_CCA_CODE, :DFLT_LINES_HEADER, :DFLT_LINES_BODY,    \n" +
        "        :DFLT_LINES_FOOTER, :AM_RPT_INT_EXT, :REPORT_STYLE,    \n" +
        "        :SHOW_ATTENTION, :SHOW_REPORT_TITLE, :CLOSE_MTSN,   \n" +
        "        :SHOW_CLOSE_MTSN, :SHOW_AUTHOR, :SHOW_AUTH_TITLE, :ADD_PAGE_HEADER, :ADD_PAGE_FOOTER,   \n" +
        "        :SHOW_IDENTIFICATION, :REPORT_ID_TYPE, :SHOW_PROJECT, :SHOW_SCORING) ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("AM_RPT_TYPE", "DEFAULT");
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("AM_RPT_TYPE_ORDER", 1);
        query.setParameter("SHOW_SUPP_CONTACT", "T");
        query.setParameter("SHOW_INTRO_MTSN", "T");
        query.setParameter("INTRO_MTSN", Long.valueOf(0));
        query.setParameter("SHOW_NC_LIST", "T");
        query.setParameter("SHOW_RECEIPT_HIST", "T");
        query.setParameter("SHOW_COMM_LIST", "T");
        query.setParameter("SHOW_PROCESS_LIST", "T");
        query.setParameter("SHOW_PARTGRP_LIST", "T");
        query.setParameter("SHOW_PARTNUM_LIST", "T");
        query.setParameter("SHOW_AUDIT_RESULT", "T");
        query.setParameter("SHOW_AUDIT_PROC", "T");
        query.setParameter("MONTHS_NC_HIST", 6);
        query.setParameter("MONTHS_RECPT_HIST", 6);
        query.setParameter("NC_STATUS_RATE", "WCL");
        query.setParameter("USE_NC_CCA_CODE", "T");
        query.setParameter("DFLT_LINES_HEADER", Long.valueOf(7));
        query.setParameter("DFLT_LINES_BODY", Long.valueOf(7));
        query.setParameter("DFLT_LINES_FOOTER", Long.valueOf(7));
        query.setParameter("AM_RPT_INT_EXT", "I");
        query.setParameter("REPORT_STYLE", "N");
        query.setParameter("SHOW_ATTENTION", "T");
        query.setParameter("SHOW_REPORT_TITLE", "T");
        query.setParameter("CLOSE_MTSN", Long.valueOf(0));
        query.setParameter("SHOW_CLOSE_MTSN", "T");
        query.setParameter("SHOW_AUTHOR", "T");
        query.setParameter("SHOW_AUTH_TITLE", "T");
        query.setParameter("ADD_PAGE_HEADER", "F");
        query.setParameter("ADD_PAGE_FOOTER", "F");
        query.setParameter("SHOW_IDENTIFICATION", "T");
        query.setParameter("REPORT_ID_TYPE", "F");
        query.setParameter("SHOW_PROJECT", "T");
        query.setParameter("SHOW_SCORING", "T");
        query.executeUpdate();
    }
    
    public void insertDefaultCaReports(Session session, String businessUnit, String loginId) throws SQLException{
         StringBuilder sb = new StringBuilder(2000);
        sb.append(" INSERT INTO CA_PROCESS_REPORT (CA_RPT_TYPE,    \n" +
                "        CA_RPT_TYPE_ORDER, SHOW_DISCREPANCY, SHOW_CAUSE_CA,    \n" +
                "        SHOW_APPROVALS, SHOW_FOLLOWUP, SHOW_CLOSURE,    \n" +
                "        SHOW_ACTION_HIST, SHOW_PART_COST, DFLT_LINES_HEADER,    \n" +
                "        DFLT_LINES_BODY, DFLT_LINES_FOOTER, REPORT_STYLE,    \n" +
                "        SHOW_ATTENTION, CA_RPT_INT_EXT,     SHOW_REPORT_TITLE, INTRO_MTSN,    \n" +
                "        SHOW_INTRO_MTSN, CLOSE_MTSN, SHOW_CLOSE_MTSN,    \n" +
                "        SHOW_AUTHOR, SHOW_AUTH_TILE,    \n" +
                "        BUSINESS_UNIT, SHOW_BLANK_NEW, SHOW_BLANK_WCA,    \n" +
                "        SHOW_BLANK_WA, SHOW_BLANK_WFL, SHOW_BLANK_WCL, CA_ENABLE_SUP_EMAIL_DEST, ADD_PAGE_HEADER, ADD_PAGE_FOOTER  \n" +
                "        ) values (:CA_RPT_TYPE, :CA_RPT_TYPE_ORDER,    \n" +
                "        :SHOW_DISCREPANCY, :SHOW_CAUSE_CA, :SHOW_APPROVALS,    \n" +
                "        :SHOW_FOLLOWUP, :SHOW_CLOSURE, :SHOW_ACTION_HIST,    \n" +
                "        :SHOW_PART_COST, :DFLT_LINES_HEADER, :DFLT_LINES_BODY,    \n" +
                "        :DFLT_LINES_FOOTER, :REPORT_STYLE, :SHOW_ATTENTION,   \n" +
                "        :CA_RPT_INT_EXT, :SHOW_REPORT_TITLE, :INTRO_MTSN,   \n" +
                "        :SHOW_INTRO_MTSN, :CLOSE_MTSN, :SHOW_CLOSE_MTSN,   \n" +
                "        :SHOW_AUTHOR, :SHOW_AUTH_TILE, :BUSINESS_UNIT,   \n" +
                "        :SHOW_BLANK_NEW, :SHOW_BLANK_WCA, :SHOW_BLANK_WA,    \n" +
                "        :SHOW_BLANK_WFL, :SHOW_BLANK_WCL, :CA_ENABLE_SUP_EMAIL_DEST, :ADD_PAGE_HEADER, :ADD_PAGE_FOOTER) ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("CA_RPT_TYPE", "DEFAULT");
        query.setParameter("CA_RPT_TYPE_ORDER", 1);
        query.setParameter("SHOW_DISCREPANCY", "T");
        query.setParameter("SHOW_CAUSE_CA", "T");
        query.setParameter("SHOW_APPROVALS", "T");
        query.setParameter("SHOW_FOLLOWUP", "T");
        query.setParameter("SHOW_CLOSURE", "T");
        query.setParameter("SHOW_ACTION_HIST", "T");
        query.setParameter("SHOW_PART_COST", "F");
        query.setParameter("DFLT_LINES_HEADER", Long.valueOf(7));
        query.setParameter("DFLT_LINES_BODY", Long.valueOf(7));
        query.setParameter("DFLT_LINES_FOOTER", Long.valueOf(7));
        query.setParameter("REPORT_STYLE", "N");
        query.setParameter("SHOW_ATTENTION", "F");
        query.setParameter("CA_RPT_INT_EXT", "I");
        query.setParameter("SHOW_REPORT_TITLE", "F");
        query.setParameter("INTRO_MTSN", Long.valueOf(0));
        query.setParameter("SHOW_INTRO_MTSN", "F");
        query.setParameter("CLOSE_MTSN", Long.valueOf(7));
        query.setParameter("SHOW_CLOSE_MTSN", "F");
        query.setParameter("SHOW_AUTHOR", "F");
        query.setParameter("SHOW_AUTH_TILE", "F");
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("SHOW_BLANK_NEW", "F");
        query.setParameter("SHOW_BLANK_WCA", "F");
        query.setParameter("SHOW_BLANK_WA", "F");
        query.setParameter("SHOW_BLANK_WFL", "F");
        query.setParameter("SHOW_BLANK_WCL", "F");
        query.setParameter("CA_ENABLE_SUP_EMAIL_DEST", "F");
        query.setParameter("ADD_PAGE_HEADER", "F");
        query.setParameter("ADD_PAGE_FOOTER", "F");
        query.executeUpdate();
    }
    
        
    public void insertDefaultCaLetters(Session session, String businessUnit, String loginId) throws SQLException{
        StringBuilder sb = new StringBuilder(2000);
        sb.append(" INSERT INTO CA_LETTER (CONFIG_NAME, INTRO_MTSN, CLOSE_MTSN, BUSINESS_UNIT)   \n" +
                    "   values (:CONFIG_NAME, :INTRO_MTSN, :CLOSE_MTSN, :BUSINESS_UNIT) ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("CONFIG_NAME", "LTRESPONSE");
        query.setParameter("INTRO_MTSN", Long.valueOf(0));
        query.setParameter("CLOSE_MTSN", Long.valueOf(0));
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();
        
        query.setParameter("CONFIG_NAME", "LTACTION");
        query.setParameter("INTRO_MTSN", Long.valueOf(0));
        query.setParameter("CLOSE_MTSN", Long.valueOf(0));
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();
    }
    
    public void insertDefaultSpcMachines(Session session, String businessUnit) throws SQLException{
        StringBuilder sb = new StringBuilder(2000);
        sb.append("INSERT INTO SPC_MACHINES (MACHINE, MACHINE_DESC, R_STATUS, BUSINESS_UNIT) \n" +
                    " VALUES (:MACHINE, :MACHINE_DESC, :R_STATUS, :BUSINESS_UNIT) ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("MACHINE", "FROMIP");
        query.setParameter("MACHINE_DESC", "MACHINE CODE FOR IP RESULT FLOW");
        query.setParameter("R_STATUS", "A");
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate(); 
        
        query.setParameter("MACHINE", "FROMRI");
        query.setParameter("MACHINE_DESC", "MACHINE CODE FOR RI RESULT FLOW");
        query.setParameter("R_STATUS", "A");
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();
        
        query.setParameter("MACHINE", "FROSFE");
        query.setParameter("MACHINE_DESC", "MACHINE CODE FOR SHOP RESULT FLOW");
        query.setParameter("R_STATUS", "A");
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();
    }
    
    public void insertDefaultHostInfo(Session session, String businessUnit) throws SQLException{
        StringBuilder sb = new StringBuilder(2000);
        
        String[][] hostInfo = 
        {
            {"INFOR", "BAAN 2.2b"}, {"INFOR", "BAAN 7.1c"},
            {"INFOR", "ERP LN FP3"}, {"INFOR", "ERP LN FP5"},
            {"INFOR", "ERP LN 10.4"}, 
            //{"INFOR", "INFOR_ERP_LN_10_4_DIRECT"},
            {"MANUGISTICS", "CC V2.2"}, {"MANUGISTICS", "CC V5.0"}, 
            {"MANUGISTICS", "CC V5.X"}, {"MANUGISTICS", "CC V6.X"}, 
            {"MANUGISTICS", "CC V7.X"}, {"MANUGISTICS", "MTO V7.X"}, 
            {"TIPQA", "N/A"}, {"ORACLE", "R12"}, {"ORACLE", "R12.2.5"},
            {"DELTEK", "V7.0"}, {"DELTEK", "V7.1"}, 
            {"DELTEK", "V7.1.1.42"}, {"DELTEK", "V8.0"},
            {"SAP", "S/4 HANA - 1909 Cloud"}, {"SAP", "ECC6.0-EhP7"},
            {"D365", "Finance & Operations"},
            {"MSDAX", "R2CU7"}
        };
                
        sb.append("INSERT INTO G_HOST_INFO (MRP_TYPE, MRP_VERSION, BUSINESS_UNIT) \n" +
                    "VALUES (:MRP_TYPE, :MRP_VERSION, :BUSINESS_UNIT) ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        for(int i = 0; i < hostInfo.length; i++){
            query.setParameter("MRP_TYPE", hostInfo[i][0]);
            query.setParameter("MRP_VERSION", hostInfo[i][1]);
            
            query.setParameter("BUSINESS_UNIT", businessUnit);
            query.executeUpdate();
        }         
    }
    
    public void insertDefaultSampleLevels(Session session, String businessUnit) throws SQLException{
        StringBuilder sb = new StringBuilder(2000);
        
        String[][] sampleLevels = 
        {
            {"Z14S1", "Z1.4 Special Inspection Level S1", "Z14"}, 
            {"Z14S2", "Z1.4 Special Inspection Level S2", "Z14"},
            {"Z14S3", "Z1.4 Special Inspection Level S3", "Z14"},
            {"Z14S4", "Z1.4 Special Inspection Level S4", "Z14"},
            {"Z14_I", "Z1.4 General Inspection Level I", "Z14"},
            {"Z14_II", "Z1.4 General Inspection Level II", "Z14"},
            {"Z14_III", "Z1.4 General Inspection Level III", "Z14"},
            {"1916-I", "MIL-STD-1916 VL I", "1916"},
            {"1916-II", "MIL-STD-1916 VL II", "1916"},
            {"1916-III", "MIL-STD-1916 VL III", "1916"},
            {"1916-IV", "MIL-STD-1916 VL IV", "1916"},
            {"1916-V", "MIL-STD-1916 VL V", "1916"},
            {"1916-VI", "MIL-STD-1916 VL VI", "1916"},
            {"1916-VII", "MIL-STD-1916 VL VII", "1916"}            
        };
                
        sb.append("INSERT INTO G_SAMPLE_LEVELS (INSPECTION_LEVEL, INSP_LEVEL_NAME, BUSINESS_UNIT, TIP_DEFAULT, PLAN_CODE) \n" +
                    "VALUES (:INSPECTION_LEVEL, :INSP_LEVEL_NAME, :BUSINESS_UNIT, :TIP_DEFAULT, :PLAN_CODE) ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        for(int i = 0; i < sampleLevels.length; i++){
            query.setParameter("INSPECTION_LEVEL", sampleLevels[i][0]);
            query.setParameter("INSP_LEVEL_NAME", sampleLevels[i][1]);
            query.setParameter("BUSINESS_UNIT", businessUnit);
            query.setParameter("TIP_DEFAULT", "T");
            query.setParameter("PLAN_CODE", sampleLevels[i][2]);
            query.executeUpdate();
        }         
    }
    
    public void insertDefaultStandardDeviation(Session session, String businessUnit) throws SQLException{
        StringBuilder sb = new StringBuilder(2000);
        
        String[][] standardDeviation= 
        {
            {"A", "1916-I", "1.21", ".370"}, {"B", "1916-I", "1.33", ".333"},
            {"C", "1916-I", "1.45", ".301"}, {"D", "1916-I", "1.56", ".283"},
            {"E", "1916-I", "1.64", ".271"}, {"A", "1916-II", "1.64", ".271"},
            {"B", "1916-II", "1.77", ".253"}, {"C", "1916-II", "1.86", ".242"},
            {"D", "1916-II", "1.93", ".233"}, {"E", "1916-II", "2.05", ".222"},
            {"A", "1916-III", "2.05", ".222"}, {"B", "1916-III", "2.14", ".214"},
            {"C", "1916-III", "2.21", ".208"}, {"D", "1916-III", "2.32", ".199"},
            {"E", "1916-III", "2.40", ".193"}, {"A", "1916-IV", "2.40", ".193"},
            {"B", "1916-IV", "2.46",  ".188"}, {"C", "1916-IV", "2.56", ".182"},
            {"D", "1916-IV", "2.63", ".177"}, {"E", "1916-IV", "2.69",".174"},
            {"A", "1916-V", "2.69", ".174"}, {"B", "1916-V", "2.79", ".168"},
            {"C", "1916-V", "2.86", ".165"}, {"D", "1916-V", "2.91", ".162"},
            {"E", "1916-V", "3.00", ".157"}, {"A", "1916-VI", "3.00", ".157"}, 
            {"B", "1916-VI", "3.07", ".154"}, {"C", "1916-VI", "3.12", ".152"},
            {"D", "1916-VI", "3.21", ".148"}, {"E", "1916-VI", "3.27", ".145"},
            {"A", "1916-VII", "3.27", ".145"}, {"B", "1916-VII", "3.32", ".143"},
            {"C", "1916-VII", "3.40", ".140"}, {"D", "1916-VII", "3.46",".138"},
            {"E", "1916-VII", "3.51",".136"}, {"A", "1916-R", "1.20", ".707"},
            {"B", "1916-R", "1.20", ".707"}, {"C", "1916-R", "1.20", ".707"},
            {"D", "1916-R", "1.20", ".435"}, {"E", "1916-R", "1.21", ".370"},
            {"A", "1916-T", "3.51",".136"}, {"B", "1916-T", "3.58", ".134"},
            {"C", "1916-T", "3.64", ".132"}, {"D", "1916-T", "3.69", ".130"},
            {"E", "1916-T", "3.76", ".128"}        
        };
                
        sb.append("INSERT INTO G_STANDARD_DEVIATION (SAMPLE_CODE, INSPECTION_LEVEL, KVALUE, FVALUE, BUSINESS_UNIT) \n" +
                    "VALUES (:SAMPLE_CODE, :INSPECTION_LEVEL, :K_VALUE, :F_VALUE, :BUSINESS_UNIT) ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        for(int i = 0; i < standardDeviation.length; i++){
            query.setParameter("SAMPLE_CODE", standardDeviation[i][0]);
            query.setParameter("INSPECTION_LEVEL", standardDeviation[i][1]);
            query.setParameter("K_VALUE", Double.parseDouble(standardDeviation[i][2]));
            query.setParameter("F_VALUE", Double.parseDouble(standardDeviation[i][3]));
            query.setParameter("BUSINESS_UNIT", businessUnit);
            
            query.executeUpdate();
        }         
    }
    
    public void insertDefault1916AQLSample(Session session, String businessUnit) throws SQLException{
        StringBuilder sb = new StringBuilder(2000);
        
        String[][] aqlSample= 
        {
            {"A", "5", "A", "1916-I"}, {"B", "6", "A", "1916-I"}, {"C", "8", "A", "1916-I"},
            {"D", "10", "A", "1916-I"}, {"E", "12", "A", "1916-I"}, {"A", "12", "A", "1916-II"}, 
            {"B", "16", "A", "1916-II"}, {"C", "20", "A", "1916-II"}, {"D", "24", "A", "1916-II"}, 
            {"E", "32", "A", "1916-II"}, {"A", "32", "A", "1916-III"}, {"B", "40", "A", "1916-III"}, 
            {"C", "48", "A", "1916-III"}, {"D", "64", "A", "1916-III"}, {"E", "80", "A", "1916-III"},
            {"A", "80", "A", "1916-IV"}, {"B", "96", "A", "1916-IV"}, {"C", "128", "A", "1916-IV"},
            {"D", "160", "A", "1916-IV"}, {"E", "192", "A", "1916-IV"}, {"A", "192", "A", "1916-V"}, 
            {"B", "256", "A", "1916-V"}, {"C", "320", "A",  "1916-V"}, {"D", "384", "A", "1916-V"},
            {"E", "512", "A",  "1916-V"}, {"A", "512", "A", "1916-VI"}, {"B", "640", "A", "1916-VI"}, 
            {"C", "768", "A", "1916-VI"}, {"D", "1024", "A", "1916-VI"}, {"E", "1280", "A", "1916-VI"},
            {"A", "1280", "A", "1916-VII"}, {"B", "1536", "A", "1916-VII"}, {"C", "2048", "A", "1916-VII"},
            {"D", "2560", "A", "1916-VII"}, {"E", "3072", "A",  "1916-VII"}, {"A", "3072", "A", "1916-T"}, 
            {"B", "4096", "A", "1916-T"}, {"C", "5120", "A", "1916-T"}, {"D", "6144", "A", "1916-T"}, 
            {"E", "8192", "A", "1916-T"}, {"A", "3", "A", "1916-R"}, {"B", "3", "A", "1916-R"}, 
            {"C", "3", "A", "1916-R"}, {"D", "4", "A", "1916-R"}, {"E", "5", "A", "1916-R"},
            {"A", "4", "V", "1916-I"}, {"B", "5", "V", "1916-I"}, {"C", "7", "V", "1916-I"},
            {"D", "8", "V", "1916-I"}, {"E", "9", "V", "1916-I"}, {"A", "9", "V", "1916-II"}, 
            {"B", "11", "V", "1916-II"}, {"C", "13", "V", "1916-II"}, {"D", "15", "V", "1916-II"},
            {"E", "18", "V", "1916-II"}, {"A", "18", "V", "1916-III"}, {"B", "20", "V", "1916-III"}, 
            {"C", "23", "V", "1916-III"}, {"D", "26", "V", "1916-III"}, {"E", "29", "V", "1916-III"},
            {"A", "29", "V", "1916-IV"}, {"B", "32", "V", "1916-IV"}, {"C", "37", "V", "1916-IV"}, 
            {"D", "41", "V", "1916-IV"}, {"E", "44", "V", "1916-IV"}, {"A", "44", "V", "1916-V"}, 
            {"B", "49", "V", "1916-V"}, {"C", "54", "V", "1916-V"}, {"D", "58", "V", "1916-V"}, 
            {"E", "64", "V", "1916-V"}, {"A", "64", "V", "1916-VI"}, {"B", "69", "V", "1916-VI"}, 
            {"C", "74", "V", "1916-VI"}, {"D", "81", "V", "1916-VI"}, {"E", "87", "V", "1916-VI"},
            {"A", "87", "V", "1916-VII"}, {"B", "92", "V", "1916-VII"}, {"C", "100", "V", "1916-VII"},
            {"D", "107", "V", "1916-VII"}, {"E", "113", "V", "1916-VII"}, {"A", "113", "V", "1916-T" },
            {"B", "122", "V", "1916-T"}, {"C", "129", "V", "1916-T"}, {"D", "136", "V", "1916-T"},
            {"E", "145", "V", "1916-T"}, {"A", "2", "V", "1916-R"}, {"B", "2", "V", "1916-R"}, 
            {"C", "2", "V", "1916-R"}, {"D", "3", "V", "1916-R"}, {"E", "4", "V", "1916-R"}          
        };
                
        sb.append("INSERT INTO G_AQL_SAMPLE (SAMPLE_CODE, PLAN_CODE, SAMPLE_SIZE, R_STATUS, BUSINESS_UNIT, \n" +
                    "TIP_DEFAULT, SAMPLE_PLAN_TYPE, REJECT_QTY) \n" +
                    "VALUES (:SAMPLE_CODE, :PLAN_CODE, :SAMPLE_SIZE, :R_STATUS, :BUSINESS_UNIT, \n" +
                    ":TIP_DEFAULT, :SAMPLE_PLAN_TYPE, :REJECT_QTY) ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        for(int i = 0; i < aqlSample.length; i++){
            query.setParameter("SAMPLE_CODE", aqlSample[i][0]);
            query.setParameter("PLAN_CODE", aqlSample[i][3]);
            query.setParameter("SAMPLE_SIZE", Long.parseLong(aqlSample[i][1]));
            query.setParameter("R_STATUS", "A");
            query.setParameter("BUSINESS_UNIT", businessUnit);
            query.setParameter("TIP_DEFAULT", "T");
            query.setParameter("SAMPLE_PLAN_TYPE", aqlSample[i][2]);
            query.setParameter("REJECT_QTY", Long.valueOf(0));
            
            query.executeUpdate();
        }         
    }
    
    public void insertDefaultZ14AQLSample(Session session, String businessUnit) throws SQLException{
        StringBuilder sb = new StringBuilder(2000);
        
        String[][] aqlSample= 
        {
            {"Z14N", "0.01", "A", "1250", "0"}, {"Z14N", "0.01", "B", "1250", "0"}, {"Z14N", "0.01", "C", "1250", "0"}, {"Z14N", "0.01", "D", "1250", "0"},
            {"Z14N", "0.01", "E", "1250", "0"}, {"Z14N", "0.01", "F", "1250", "0"}, {"Z14N", "0.01", "G", "1250", "0"}, {"Z14N", "0.01", "H", "1250", "0"},
            {"Z14N", "0.01", "J", "1250", "0"}, {"Z14N", "0.01", "K", "1250", "0"}, {"Z14N", "0.01", "L", "1250", "0"}, {"Z14N", "0.01", "M", "1250", "0"},
            {"Z14N", "0.01", "N", "1250", "0"}, {"Z14N", "0.01", "P", "1250", "0"}, {"Z14N", "0.01", "Q", "1250", "0"}, {"Z14N", "0.01", "R", "1250", "0"},
            {"Z14N", "0.015", "A", "800", "0"}, {"Z14N", "0.015", "B", "800", "0"}, {"Z14N", "0.015", "C", "800", "0"}, {"Z14N", "0.015", "D", "800", "0"},
            {"Z14N", "0.015", "E", "800", "0"}, {"Z14N", "0.015", "F", "800", "0"}, {"Z14N", "0.015", "G", "800", "0"}, {"Z14N", "0.015", "H", "800", "0"},
            {"Z14N", "0.015", "J", "800", "0"}, {"Z14N", "0.015", "K", "800", "0"}, {"Z14N", "0.015", "L", "800", "0"}, {"Z14N", "0.015", "M", "800", "0"},
            {"Z14N", "0.015", "N", "800", "0"}, {"Z14N", "0.015", "P", "800", "0"}, {"Z14N", "0.015", "Q", "800", "0"}, {"Z14N", "0.015", "R", "800", "0"},
            {"Z14N", "0.025", "A", "500", "0"}, {"Z14N", "0.025", "B", "500", "0"}, {"Z14N", "0.025", "C", "500", "0"}, {"Z14N", "0.025", "D", "500", "0"},
            {"Z14N", "0.025", "E", "500", "0"}, {"Z14N", "0.025", "F", "500", "0"}, {"Z14N", "0.025", "G", "500", "0"}, {"Z14N", "0.025", "H", "500", "0"},
            {"Z14N", "0.025", "J", "500", "0"}, {"Z14N", "0.025", "K", "500", "0"}, {"Z14N", "0.025", "L", "500", "0"}, {"Z14N", "0.025", "M", "500", "0"},
            {"Z14N", "0.025", "N", "500", "0"}, {"Z14N", "0.025", "P", "500", "0"}, {"Z14N", "0.025", "Q", "2000", "1"}, {"Z14N", "0.025", "R", "2000", "1"},
            {"Z14N", "0.04", "A", "315", "0"}, {"Z14N", "0.04", "B", "315", "0"}, {"Z14N", "0.04", "C", "315", "0"}, {"Z14N", "0.04", "D", "315", "0"},
            {"Z14N", "0.04", "E", "315", "0"}, {"Z14N", "0.04", "F", "315", "0"}, {"Z14N", "0.04", "G", "315", "0"}, {"Z14N", "0.04", "H", "315", "0"},
            {"Z14N", "0.04", "J", "315", "0"}, {"Z14N", "0.04", "K", "315", "0"}, {"Z14N", "0.04", "L", "315", "0"}, {"Z14N", "0.04", "M", "315", "0"},
            {"Z14N", "0.04", "N", "315", "0"}, {"Z14N", "0.04", "P", "1250", "1"}, {"Z14N", "0.04", "Q", "1250", "1"}, {"Z14N", "0.04", "R", "2000", "2"},
            {"Z14N", "0.065", "A", "200", "0"}, {"Z14N", "0.065", "B", "200", "0"}, {"Z14N", "0.065", "C", "200", "0"}, {"Z14N", "0.065", "D", "200", "0"},
            {"Z14N", "0.065", "E", "200", "0"}, {"Z14N", "0.065", "F", "200", "0"}, {"Z14N", "0.065", "G", "200", "0"}, {"Z14N", "0.065", "H", "200", "0"},
            {"Z14N", "0.065", "J", "200", "0"}, {"Z14N", "0.065", "K", "200", "0"}, {"Z14N", "0.065", "L", "200", "0"}, {"Z14N", "0.065", "M", "200", "0"},
            {"Z14N", "0.065", "N", "800", "1"}, {"Z14N", "0.065", "P", "800", "1"}, {"Z14N", "0.065", "Q", "1250", "2"}, {"Z14N", "0.065", "R", "2000", "3"},
            {"Z14N", "0.1", "A", "125", "0"}, {"Z14N", "0.1", "B", "125", "0"}, {"Z14N", "0.1", "C", "125", "0"}, {"Z14N", "0.1", "D", "125", "0"},
            {"Z14N", "0.1", "E", "125", "0"}, {"Z14N", "0.1", "F", "125", "0"}, {"Z14N", "0.1", "G", "125", "0"}, {"Z14N", "0.1", "H", "125", "0"},
            {"Z14N", "0.1", "J", "125", "0"}, {"Z14N", "0.1", "K", "125", "0"}, {"Z14N", "0.1", "L", "125", "0"}, {"Z14N", "0.1", "M", "500", "1"},
            {"Z14N", "0.1", "N", "500", "1"}, {"Z14N", "0.1", "P", "800", "2"}, {"Z14N", "0.1", "Q", "1250", "3"}, {"Z14N", "0.1", "R", "2000", "5"},
            {"Z14N", "0.15", "A", "80", "0"}, {"Z14N", "0.15", "B", "80", "0"}, {"Z14N", "0.15", "C", "80", "0"}, {"Z14N", "0.15", "D", "80", "0"},
            {"Z14N", "0.15", "E", "80", "0"}, {"Z14N", "0.15", "F", "80", "0"}, {"Z14N", "0.15", "G", "80", "0"}, {"Z14N", "0.15", "H", "80", "0"},
            {"Z14N", "0.15", "J", "80", "0"}, {"Z14N", "0.15", "K", "80", "0"}, {"Z14N", "0.15", "L", "315", "1"}, {"Z14N", "0.15", "M", "315", "1"},
            {"Z14N", "0.15", "N", "500", "2"}, {"Z14N", "0.15", "P", "800", "3"}, {"Z14N", "0.15", "Q", "1250", "5"}, {"Z14N", "0.15", "R", "2000", "7"},
            {"Z14N", "0.25", "A", "50", "0"}, {"Z14N", "0.25", "B", "50", "0"}, {"Z14N", "0.25", "C", "50", "0"}, {"Z14N", "0.25", "D", "50", "0"},
            {"Z14N", "0.25", "E", "50", "0"}, {"Z14N", "0.25", "F", "50", "0"}, {"Z14N", "0.25", "G", "50", "0"}, {"Z14N", "0.25", "H", "50", "0"}, 
            {"Z14N", "0.25", "J", "50", "0"}, {"Z14N", "0.25", "K", "200", "1"}, {"Z14N", "0.25", "L", "200", "1"}, {"Z14N", "0.25", "M", "315", "2"},
            {"Z14N", "0.25", "N", "500", "3"}, {"Z14N", "0.25", "P", "800", "5"}, {"Z14N", "0.25", "Q", "1250", "7"}, {"Z14N", "0.25", "R", "2000", "10"},
            {"Z14N", "0.4", "A", "32", "0"}, {"Z14N", "0.4", "B", "32", "0"}, {"Z14N", "0.4", "C", "32", "0"}, {"Z14N", "0.4", "D", "32", "0"}, 
            {"Z14N", "0.4", "E", "32", "0"}, {"Z14N", "0.4", "F", "32", "0"}, {"Z14N", "0.4", "G", "32", "0"}, {"Z14N", "0.4", "H", "32", "0"}, 
            {"Z14N", "0.4", "J", "125", "1"}, {"Z14N", "0.4", "K", "125", "1"}, {"Z14N", "0.4", "L", "200", "2"}, {"Z14N", "0.4", "M", "315", "3"},
            {"Z14N", "0.4", "N", "500", "5"}, {"Z14N", "0.4", "P", "800", "7"}, {"Z14N", "0.4", "Q", "1250", "10"}, {"Z14N","0.4", "R", "2000", "14"},
            {"Z14N", "0.65", "A", "20", "0"}, {"Z14N", "0.65", "B", "20", "0"}, {"Z14N", "0.65", "C", "20", "0"}, {"Z14N", "0.65", "D", "20", "0"},
            {"Z14N", "0.65", "E", "20", "0"}, {"Z14N", "0.65", "F", "20", "0"}, {"Z14N", "0.65", "G", "20", "0"}, {"Z14N", "0.65", "H", "80", "1"},
            {"Z14N", "0.65", "J", "80", "1"}, {"Z14N", "0.65", "K", "125", "2"}, {"Z14N", "0.65", "L", "200", "3"}, {"Z14N", "0.65", "M", "315", "5"},
            {"Z14N", "0.65", "N", "500", "7"}, {"Z14N", "0.65", "P", "800", "10"}, {"Z14N", "0.65", "Q", "1250", "14"}, {"Z14N", "0.65", "R", "2000", "21"},
            {"Z14N", "1", "A", "13", "0"}, {"Z14N", "1", "B", "13", "0"}, {"Z14N", "1", "C", "13", "0"}, {"Z14N", "1", "D", "13", "0"},
            {"Z14N", "1", "E", "13", "0"}, {"Z14N", "1", "F", "13", "0"}, {"Z14N", "1", "G", "50", "1"}, {"Z14N", "1", "H", "50", "1"},
            {"Z14N", "1", "J", "80", "2"}, {"Z14N", "1", "K", "125", "3"}, {"Z14N", "1", "L", "200", "5"}, {"Z14N", "1", "M", "315", "7"},
            {"Z14N", "1", "N", "500", "10"}, {"Z14N", "1", "P", "800", "14"}, {"Z14N", "1", "Q", "1250", "21"}, {"Z14N", "1", "R", "1250", "21"},
            {"Z14N", "1.5", "A", "8", "0"}, {"Z14N", "1.5", "B", "8", "0"}, {"Z14N", "1.5", "C", "8", "0"}, {"Z14N", "1.5", "D", "8", "0"},
            {"Z14N", "1.5", "E", "8", "0"}, {"Z14N", "1.5", "F", "32", "1"}, {"Z14N", "1.5", "G", "32", "1"}, {"Z14N", "1.5", "H", "50", "2"},
            {"Z14N", "1.5", "J", "80", "3"}, {"Z14N", "1.5", "K", "125", "5"}, {"Z14N", "1.5", "L", "200", "7"}, {"Z14N", "1.5", "M", "315", "10"},
            {"Z14N", "1.5", "N", "500", "14"}, {"Z14N", "1.5", "P", "800", "21"}, {"Z14N", "1.5", "Q", "800", "21"}, {"Z14N", "1.5", "R", "800", "21"},
            {"Z14N", "2.5", "A", "5", "0"}, {"Z14N", "2.5", "B", "5", "0"}, {"Z14N", "2.5", "C", "5", "0"}, {"Z14N", "2.5", "D", "5", "0"},
            {"Z14N", "2.5", "E", "20", "1"}, {"Z14N", "2.5", "F", "20", "1"}, {"Z14N", "2.5", "G", "32", "2"}, {"Z14N", "2.5", "H", "50", "3"},
            {"Z14N", "2.5", "J", "80", "5"}, {"Z14N", "2.5", "K", "125", "7"}, {"Z14N", "2.5", "L", "200", "10"}, {"Z14N", "2.5", "M", "315", "14"},
            {"Z14N", "2.5", "N", "500", "21"}, {"Z14N", "2.5", "P", "500", "21"}, {"Z14N", "2.5", "Q", "500", "21"}, {"Z14N", "2.5", "R", "500", "21"},
            {"Z14N", "4", "A", "3", "0"}, {"Z14N", "4", "B", "3", "0"}, {"Z14N", "4", "C", "3", "0"}, {"Z14N", "4", "D", "13", "1"},
            {"Z14N", "4", "E", "13", "1"}, {"Z14N", "4", "F", "20", "2"}, {"Z14N", "4", "G", "32", "3"}, {"Z14N", "4", "H", "50", "5"},
            {"Z14N", "4", "J", "80", "7"}, {"Z14N", "4", "K", "125", "10"}, {"Z14N", "4", "L", "200", "14"}, {"Z14N", "4", "M", "315", "21"},
            {"Z14N", "4", "N", "315", "21"}, {"Z14N", "4", "P", "315", "21"}, {"Z14N", "4", "Q", "315", "21"}, {"Z14N", "4", "R", "315", "21"},
            {"Z14N", "6.5", "A", "2", "0"}, {"Z14N", "6.5", "B", "3", "0"}, {"Z14N", "6.5", "C", "5", "1"}, {"Z14N", "6.5", "D", "8", "1"},
            {"Z14N", "6.5", "E", "13", "2"}, {"Z14N", "6.5", "F", "20", "3"}, {"Z14N", "6.5", "G", "32", "5"}, {"Z14N", "6.5", "H", "50", "7"},
            {"Z14N", "6.5", "J", "80", "10"}, {"Z14N", "6.5", "K", "125", "14"}, {"Z14N", "6.5", "L", "200", "21"}, {"Z14N", "6.5", "M", "315", "21"},
            {"Z14N", "6.5", "N", "500", "21"}, {"Z14N", "6.5", "P", "800", "21"}, {"Z14N", "6.5", "Q", "1250", "21"}, {"Z14N", "6.5", "R", "2000", "21"},
            {"Z14N", "10", "A", "2", "1"}, {"Z14N", "10", "B", "3", "1"}, {"Z14N", "10", "C", "5", "1"}, {"Z14N", "10", "D", "8", "2"},
            {"Z14N", "10", "E", "13", "3"}, {"Z14N", "10", "F", "20", "5"}, {"Z14N", "10", "G", "32", "7"}, {"Z14N", "10", "H", "50", "10"},
            {"Z14N", "10", "J", "80", "14"}, {"Z14N", "10", "K", "125", "21"}, {"Z14N", "10", "L", "200", "21"}, {"Z14N", "10", "M", "315", "21"},
            {"Z14N", "10", "N", "500", "21"}, {"Z14N", "10", "P", "800", "21"}, {"Z14N", "10", "Q", "1250", "21"}, {"Z14N", "10", "R", "2000", "21"},
            {"Z14N", "15", "A", "2", "1"}, {"Z14N", "15", "B", "3", "1"}, {"Z14N", "15", "C", "5", "2"}, {"Z14N", "15", "D", "8", "3"},
            {"Z14N", "15", "E", "13", "5"}, {"Z14N", "15", "F", "20", "7"}, {"Z14N", "15", "G", "32", "10"}, {"Z14N", "15", "H", "50", "14"},
            {"Z14N", "15", "J", "80", "21"}, {"Z14N", "15", "K", "125", "21"}, {"Z14N", "15", "L", "200", "21"}, {"Z14N", "15", "M", "315", "21"},
            {"Z14N", "15", "N", "500", "21"}, {"Z14N", "15", "P", "800", "21"}, {"Z14N", "15", "Q", "1250", "21"}, {"Z14N", "15", "R", "2000", "21"},
            {"Z14N", "25", "A", "2", "1"}, {"Z14N", "25", "B", "3", "2"}, {"Z14N", "25", "C", "5", "3"}, {"Z14N", "25", "D", "8", "5"},
            {"Z14N", "25", "E", "13", "7"}, {"Z14N", "25", "F", "20", "10"}, {"Z14N", "25", "G", "32", "14"}, {"Z14N", "25", "H", "50", "21"},
            {"Z14N", "25", "J", "80", "21"}, {"Z14N", "25", "K", "125", "21"}, {"Z14N", "25", "L", "200", "21"}, {"Z14N", "25", "M", "315", "21"},
            {"Z14N", "25", "N", "500", "21"}, {"Z14N", "25", "P", "800", "21"}, {"Z14N", "25", "Q", "1250", "21"}, {"Z14N", "25", "R", "2000", "21"},
            {"Z14N", "40", "A", "2", "2"}, {"Z14N", "40", "B", "3", "3"}, {"Z14N", "40", "C", "5", "5"}, {"Z14N", "40", "D", "8", "7"},
            {"Z14N", "40", "E", "13", "10"}, {"Z14N", "40", "F", "20", "14"}, {"Z14N", "40", "G", "32", "21"}, {"Z14N", "40", "H", "32", "21"},
            {"Z14N", "40", "J", "32", "21"}, {"Z14N", "40", "K", "32", "21"}, {"Z14N", "40", "L", "32", "21"}, {"Z14N", "40", "M", "32", "21"},
            {"Z14N", "40", "N", "32", "21"}, {"Z14N", "40", "P", "32", "21"}, {"Z14N", "40", "Q", "32", "21"}, {"Z14N", "40", "R", "32", "21"},
            {"Z14N", "65", "A", "2", "3"}, {"Z14N", "65", "B", "3", "5"}, {"Z14N", "65", "C", "5", "7"}, {"Z14N", "65", "D", "8", "10"},
            {"Z14N", "65", "E", "13", "14"}, {"Z14N", "65", "F", "20", "21"}, {"Z14N", "65", "G", "20", "21"}, {"Z14N", "65", "H", "20", "21"},
            {"Z14N", "65", "J", "20", "21"}, {"Z14N", "65", "K", "20", "21"}, {"Z14N", "65", "L", "20", "21"}, {"Z14N", "65", "M", "20", "21"},
            {"Z14N", "65", "N", "20", "21"}, {"Z14N", "65", "P", "20", "21"}, {"Z14N", "65", "Q", "20", "21"}, {"Z14N", "65", "R", "20", "21"},
            {"Z14N", "100", "A", "2", "5"}, {"Z14N", "100", "B", "3", "7"}, {"Z14N", "100", "C", "5", "10"}, {"Z14N", "100", "D", "8", "14"},
            {"Z14N", "100", "E", "13", "21"}, {"Z14N", "100", "F", "13", "21"}, {"Z14N", "100", "G", "13", "21"}, {"Z14N", "100", "H", "13", "21"},
            {"Z14N", "100", "J", "13", "21"}, {"Z14N", "100", "K", "13", "21"}, {"Z14N", "100", "L", "13", "21"}, {"Z14N", "100", "M", "13", "21"},
            {"Z14N", "100", "N", "13", "21"}, {"Z14N", "100", "P", "13", "21"}, {"Z14N", "100", "Q", "13", "21"}, {"Z14N", "100", "R", "13", "21"},
            {"Z14N", "150", "A", "2", "7"}, {"Z14N", "150", "B", "3", "10"}, {"Z14N", "150", "C", "5", "14"}, {"Z14N", "150", "D", "8", "21"},
            {"Z14N", "150", "E", "13", "30"}, {"Z14N", "150", "F", "13", "30"}, {"Z14N", "150", "G", "13", "30"}, {"Z14N", "150", "H", "13", "30"},
            {"Z14N", "150", "J", "13", "30"}, {"Z14N", "150", "K", "13", "30"}, {"Z14N", "150", "L", "13", "30"}, {"Z14N", "150", "M", "13", "30"},
            {"Z14N", "150", "N", "13", "30"}, {"Z14N", "150", "P", "13", "30"}, {"Z14N", "150", "Q", "13", "30"}, {"Z14N", "150", "R", "13", "30"},
            {"Z14N", "250", "A", "2", "10"}, {"Z14N", "250", "B", "3", "14"}, {"Z14N", "250", "C", "5", "21"}, {"Z14N", "250", "D", "8", "30"},
            {"Z14N", "250", "E", "13", "44"}, {"Z14N", "250", "F", "13", "44"}, {"Z14N", "250", "G", "13", "44"}, {"Z14N", "250", "H", "13", "44"},
            {"Z14N", "250", "J", "13", "44"}, {"Z14N", "250", "K", "13", "44"}, {"Z14N", "250", "L", "13", "44"}, {"Z14N", "250", "M", "13", "44"},
            {"Z14N", "250", "N", "13", "44"}, {"Z14N", "250", "P", "13", "44"}, {"Z14N", "250", "Q", "13", "44"}, {"Z14N", "250", "R", "13", "44"},
            {"Z14N", "400", "A", "2", "14"}, {"Z14N", "400", "B", "3", "21"}, {"Z14N", "400", "C", "5", "30"}, {"Z14N", "400", "D", "8", "44"},
            {"Z14N", "400", "E", "8", "44"}, {"Z14N", "400", "F", "8", "44"}, {"Z14N", "400", "G", "8", "44"}, {"Z14N", "400", "H", "8", "44"},
            {"Z14N", "400", "J", "8", "44"}, {"Z14N", "400", "K", "8", "44"}, {"Z14N", "400", "L", "8", "44"}, {"Z14N", "400", "M", "8", "44"},
            {"Z14N", "400", "N", "8", "44"}, {"Z14N", "400", "P", "8", "44"}, {"Z14N", "400", "Q", "8", "44"}, {"Z14N", "400", "R", "8", "44"},
            {"Z14N", "650", "A", "2", "21"}, {"Z14N", "650", "B", "3", "30"}, {"Z14N", "650", "C", "5", "44"}, {"Z14N", "650", "D", "5", "44"},
            {"Z14N", "650", "E", "5", "44"}, {"Z14N", "650", "F", "5", "44"}, {"Z14N", "650", "G", "5", "44"}, {"Z14N", "650", "H", "5", "44"},
            {"Z14N", "650", "J", "5", "44"}, {"Z14N", "650", "K", "5", "44"}, {"Z14N", "650", "L", "5", "44"}, {"Z14N", "650", "M", "5", "44"},
            {"Z14N", "650", "N", "5", "44"}, {"Z14N", "650", "P", "5", "44"}, {"Z14N", "650", "Q", "5", "44"}, {"Z14N", "650", "R", "5", "44"},
            {"Z14N", "1000", "A", "2", "30"}, {"Z14N", "1000", "B", "3", "44"}, {"Z14N", "1000", "C", "3", "44"}, {"Z14N", "1000", "D", "3", "44"},
            {"Z14N", "1000", "E", "3", "44"}, {"Z14N", "1000", "F", "3", "44"}, {"Z14N", "1000", "G", "3", "44"}, {"Z14N", "1000", "H", "3", "44"},
            {"Z14N", "1000", "J", "3", "44"}, {"Z14N", "1000", "K", "3", "44"}, {"Z14N", "1000", "L", "3", "44"}, {"Z14N", "1000", "M", "3", "44"},
            {"Z14N", "1000", "N", "3", "44"}, {"Z14N", "1000", "P", "3", "44"}, {"Z14N", "1000", "Q", "3", "44"}, {"Z14N", "1000", "R", "3", "44"},
            {"Z14T", "0.01", "A", "2000", "0"}, {"Z14T", "0.01", "B", "2000", "0"}, {"Z14T", "0.01", "C", "2000", "0"}, {"Z14T", "0.01", "D", "2000", "0"},
            {"Z14T", "0.01", "E", "2000", "0"}, {"Z14T", "0.01", "F", "2000", "0"}, {"Z14T", "0.01", "G", "2000", "0"}, {"Z14T", "0.01", "H", "2000", "0"},
            {"Z14T", "0.01", "J", "2000", "0"}, {"Z14T", "0.01", "K", "2000", "0"}, {"Z14T", "0.01", "L", "2000", "0"}, {"Z14T", "0.01", "M", "2000", "0"},
            {"Z14T", "0.01", "N", "2000", "0"}, {"Z14T", "0.01", "P", "2000", "0"}, {"Z14T", "0.01", "Q", "2000", "0"}, {"Z14T", "0.01", "R", "2000", "0"},
            {"Z14T", "0.01", "S", "3150", "0"}, {"Z14T", "0.015", "A", "1250", "0"}, {"Z14T", "0.015", "B", "1250", "0"}, {"Z14T", "0.015", "C", "1250", "0"},
            {"Z14T", "0.015", "D", "1250", "0"}, {"Z14T", "0.015", "E", "1250", "0"}, {"Z14T", "0.015", "F", "1250", "0"}, {"Z14T", "0.015", "G", "1250", "0"},
            {"Z14T", "0.015", "H", "1250", "0"}, {"Z14T", "0.015", "J", "1250", "0"}, {"Z14T", "0.015", "K", "1250", "0"}, {"Z14T", "0.015", "L", "1250", "0"},
            {"Z14T", "0.015", "M", "1250", "0"}, {"Z14T", "0.015", "N", "1250", "0"}, {"Z14T", "0.015", "P", "1250", "0"}, {"Z14T", "0.015", "Q", "1250", "0"},
            {"Z14T", "0.015", "R", "3150", "0"}, {"Z14T", "0.015", "S", "3150", "0"}, {"Z14T", "0.025", "A", "800", "0"}, {"Z14T", "0.025", "B", "800", "0"},
            {"Z14T", "0.025", "C", "800", "0"}, {"Z14T", "0.025", "D", "800", "0"}, {"Z14T", "0.025", "E", "800", "0"}, {"Z14T", "0.025", "F", "800", "0"},
            {"Z14T", "0.025", "G", "800", "0"}, {"Z14T", "0.025", "H", "800", "0"}, {"Z14T", "0.025", "J", "800", "0"}, {"Z14T", "0.025", "K", "800", "0"},
            {"Z14T", "0.025", "L", "800", "0"}, {"Z14T", "0.025", "M", "800", "0"}, {"Z14T", "0.025", "N", "800", "0"}, {"Z14T", "0.025", "P", "800", "0"},
            {"Z14T", "0.025", "Q", "3150", "1"}, {"Z14T", "0.025", "R", "3150", "1"}, {"Z14T", "0.025", "S", "3150", "1"}, {"Z14T", "0.04", "A", "500", "0"},
            {"Z14T", "0.04", "B", "500", "0"}, {"Z14T", "0.04", "C", "500", "0"}, {"Z14T", "0.04", "D", "500", "0"}, {"Z14T", "0.04", "E", "500", "0"},
            {"Z14T", "0.04", "F", "500", "0"}, {"Z14T", "0.04", "G", "500", "0"}, {"Z14T", "0.04", "H", "500", "0"}, {"Z14T", "0.04", "J", "500", "0"},
            {"Z14T", "0.04", "K", "500", "0"}, {"Z14T", "0.04", "L", "500", "0"}, {"Z14T", "0.04", "M", "500", "0"}, {"Z14T", "0.04", "N", "500", "0"},
            {"Z14T", "0.04", "P", "2000", "1"}, {"Z14T", "0.04", "Q", "2000", "1"}, {"Z14T", "0.04", "R", "2000", "1"}, {"Z14T", "0.04", "S", "3150", "1"},
            {"Z14T", "0.065", "A", "315", "0"}, {"Z14T", "0.065", "B", "315", "0"}, {"Z14T", "0.065", "C", "315", "0"}, {"Z14T", "0.065", "D", "315", "0"},
            {"Z14T", "0.065", "E", "315", "0"}, {"Z14T", "0.065", "F", "315", "0"}, {"Z14T", "0.065", "G", "315", "0"}, {"Z14T", "0.065", "H", "315", "0"},
            {"Z14T", "0.065", "J", "315", "0"}, {"Z14T", "0.065", "K", "315", "0"}, {"Z14T", "0.065", "L", "315", "0"}, {"Z14T", "0.065", "M", "315", "0"},
            {"Z14T", "0.065", "N", "1250", "1"}, {"Z14T", "0.065", "P", "1250", "1"}, {"Z14T", "0.065", "Q", "1250", "1"}, {"Z14T", "0.065", "R", "2000", "2"},
            {"Z14T", "0.065", "S", "3150", "2"}, {"Z14T", "0.1", "A", "200", "0"}, {"Z14T", "0.1", "B", "200", "0"}, {"Z14T", "0.1", "C", "200", "0"},
            {"Z14T", "0.1", "D", "200", "0"}, {"Z14T", "0.1", "E", "200", "0"}, {"Z14T", "0.1", "F", "200", "0"}, {"Z14T", "0.1", "G", "200", "0"},
            {"Z14T", "0.1", "H", "200", "0"}, {"Z14T", "0.1", "J", "200", "0"}, {"Z14T", "0.1", "K", "200", "0"}, {"Z14T", "0.1", "L", "200", "0"},
            {"Z14T", "0.1", "M", "800", "1"}, {"Z14T", "0.1", "N", "800", "1"}, {"Z14T", "0.1", "P", "800", "1"}, {"Z14T", "0.1", "Q", "1250", "2"},
            {"Z14T", "0.1", "R", "2000", "3"}, {"Z14T", "0.1", "S", "3150", "3"}, {"Z14T", "0.15", "A", "125", "0"}, {"Z14T", "0.15", "B", "125", "0"},
            {"Z14T", "0.15", "C", "125", "0"}, {"Z14T", "0.15", "D", "125", "0"}, {"Z14T", "0.15", "E", "125", "0"}, {"Z14T", "0.15", "F", "125", "0"},
            {"Z14T", "0.15", "G", "125", "0"}, {"Z14T", "0.15", "H", "125", "0"}, {"Z14T", "0.15", "J", "125", "0"}, {"Z14T", "0.15", "K", "125", "0"},
            {"Z14T", "0.15", "L", "500", "1"}, {"Z14T", "0.15", "M", "500", "1"}, {"Z14T", "0.15", "N", "500", "1"}, {"Z14T", "0.15", "P", "800", "2"},
            {"Z14T", "0.15", "Q", "1250", "3"}, {"Z14T", "0.15", "R", "2000", "5"}, {"Z14T", "0.15", "S", "3150", "5"}, {"Z14T", "40", "A", "2", "1"},
            {"Z14T", "0.25", "A", "80", "0"}, {"Z14T", "0.25", "B", "80", "0"}, {"Z14T", "0.25", "C", "80", "0"},
            {"Z14T", "0.25", "D", "80", "0"}, {"Z14T", "0.25", "E", "80", "0"}, {"Z14T", "0.25", "F", "80", "0"},
            {"Z14T", "0.25", "G", "80", "0"}, {"Z14T", "0.25", "H", "80", "0"}, {"Z14T", "0.25", "J", "80", "0"},
            {"Z14T", "0.25", "K", "315", "1"}, {"Z14T", "0.25", "L", "315", "1"}, {"Z14T", "0.25", "M", "315", "1"},
            {"Z14T", "0.25", "N", "500", "2"}, {"Z14T", "0.25", "P", "800", "3"}, {"Z14T", "0.25", "Q", "1250", "5"},
            {"Z14T", "0.25", "R", "2000", "8"}, {"Z14T", "0.25", "S", "3150", "8"},
            {"Z14T", "0.4", "A", "50", "0"}, {"Z14T", "0.4", "B", "50", "0"}, {"Z14T", "0.4", "C", "50", "0"}, {"Z14T", "0.4", "D", "50", "0"},
            {"Z14T", "0.4", "E", "50", "0"}, {"Z14T", "0.4", "F", "50", "0"}, {"Z14T", "0.4", "G", "50", "0"}, {"Z14T", "0.4", "H", "50", "0"},
            {"Z14T", "0.4", "J", "200", "1"}, {"Z14T", "0.4", "K", "200", "1"}, {"Z14T", "0.4", "L", "200", "1"}, {"Z14T", "0.4", "M", "315", "2"},
            {"Z14T", "0.4", "N", "500", "3"}, {"Z14T", "0.4", "P", "800", "5"}, {"Z14T", "0.4", "Q", "1250", "8"}, {"Z14T", "0.4", "R", "2000", "12"},
            {"Z14T", "0.4", "S", "2000", "12"}, {"Z14T", "0.65", "A", "32", "0"}, {"Z14T", "0.65", "B", "32", "0"}, {"Z14T", "0.65", "C", "32", "0"},
            {"Z14T", "0.65", "D", "32", "0"}, {"Z14T", "0.65", "E", "32", "0"}, {"Z14T", "0.65", "F", "32", "0"}, {"Z14T", "0.65", "G", "32", "0"},
            {"Z14T", "0.65", "H", "125", "1"}, {"Z14T", "0.65", "J", "125", "1"}, {"Z14T", "0.65", "K", "125", "1"}, {"Z14T", "0.65", "L", "200", "2"},
            {"Z14T", "0.65", "M", "315", "3"}, {"Z14T", "0.65", "N", "500", "5"}, {"Z14T", "0.65", "P", "800", "8"}, {"Z14T", "0.65", "Q", "1250", "12"},
            {"Z14T", "0.65", "R", "2000", "18"}, {"Z14T", "0.65", "S", "2000", "18"}, {"Z14T", "1", "A", "20", "0"}, {"Z14T", "1", "B", "20", "0"},
            {"Z14T", "1", "C", "20", "0"}, {"Z14T", "1", "D", "20", "0"}, {"Z14T", "1", "E", "20", "0"}, {"Z14T", "1", "F", "20", "0"},
            {"Z14T", "1", "G", "80", "1"}, {"Z14T", "1", "H", "80", "1"}, {"Z14T", "1", "J", "80", "1"}, {"Z14T", "1", "K", "125", "2"},
            {"Z14T", "1", "L", "200", "3"}, {"Z14T", "1", "M", "315", "5"}, {"Z14T", "1", "N", "500", "8"}, {"Z14T", "1", "P", "800", "12"},
            {"Z14T", "1", "Q", "1250", "18"}, {"Z14T", "1", "R", "1250", "18"}, {"Z14T", "1", "S", "1250", "18"}, {"Z14T", "1.5", "A", "13", "0"},
            {"Z14T", "1.5", "B", "13", "0"}, {"Z14T", "1.5", "C", "13", "0"}, {"Z14T", "1.5", "D", "13", "0"}, {"Z14T", "1.5", "E", "13", "0"},
            {"Z14T", "1.5", "F", "50", "1"}, {"Z14T", "1.5", "G", "50", "1"}, {"Z14T", "1.5", "H", "50", "1"}, {"Z14T", "1.5", "J", "80", "2"},
            {"Z14T", "1.5", "K", "125", "3"}, {"Z14T", "1.5", "L", "200", "5"}, {"Z14T", "1.5", "M", "315", "8"}, {"Z14T", "1.5", "N", "500", "12"},
            {"Z14T", "1.5", "P", "800", "18"}, {"Z14T", "1.5", "Q", "800", "18"}, {"Z14T", "1.5", "R", "800", "18"}, {"Z14T", "1.5", "S", "800", "18"},
            {"Z14T", "2.5", "A", "8", "0"}, {"Z14T", "2.5", "B", "8", "0"}, {"Z14T", "2.5", "C", "8", "0"}, {"Z14T", "2.5", "D", "8", "0"},
            {"Z14T", "2.5", "E", "32", "1"}, {"Z14T", "2.5", "F", "32", "1"}, {"Z14T", "2.5", "G", "32", "1"}, {"Z14T", "2.5", "H", "50", "2"},
            {"Z14T", "2.5", "J", "80", "3"}, {"Z14T", "2.5", "K", "125", "5"}, {"Z14T", "2.5", "L", "200", "8"}, {"Z14T", "2.5", "M", "315", "12"},
            {"Z14T", "2.5", "N", "500", "18"}, {"Z14T", "2.5", "P", "500", "18"}, {"Z14T", "2.5", "Q", "500", "18"}, {"Z14T", "2.5", "R", "500", "18"},
            {"Z14T", "2.5", "S", "500", "18"}, {"Z14T", "4", "A", "5", "0"}, {"Z14T", "4", "B", "5", "0"}, {"Z14T", "4", "C", "5", "0"},
            {"Z14T", "4", "D", "20", "1"}, {"Z14T", "4", "E", "20", "1"}, {"Z14T", "4", "F", "20", "1"}, {"Z14T", "4", "G", "32", "2"},
            {"Z14T", "4", "H", "50", "3"}, {"Z14T", "4", "J", "80", "5"}, {"Z14T", "4", "K", "125", "8"}, {"Z14T", "4", "L", "200", "12"},
            {"Z14T", "4", "M", "315", "18"}, {"Z14T", "4", "N", "315", "18"}, {"Z14T", "4", "P", "315", "18"}, {"Z14T", "4", "Q", "315", "18"},
            {"Z14T", "4", "R", "315", "18"}, {"Z14T", "4", "S", "315", "18"},
            {"Z14T", "6.5", "A", "2", "0"}, {"Z14T", "6.5", "B", "3", "0"}, {"Z14T", "6.5", "C", "5", "1"}, {"Z14T", "6.5", "D", "8", "1"},
            {"Z14T", "6.5", "E", "13", "1"}, {"Z14T", "6.5", "F", "20", "2"}, {"Z14T", "6.5", "G", "32", "3"}, {"Z14T", "6.5", "H", "50", "5"},
            {"Z14T", "6.5", "J", "80", "8"}, {"Z14T", "6.5", "K", "125", "12"}, {"Z14T", "6.5", "L", "200", "18"}, {"Z14T", "6.5", "M", "315", "18"},
            {"Z14T", "6.5", "N", "500", "18"}, {"Z14T", "6.5", "P", "800", "18"}, {"Z14T", "6.5", "Q", "1250", "18"}, {"Z14T", "6.5", "R", "2000", "18"},
            {"Z14T", "6.5", "S", "3150", "18"}, {"Z14T", "10", "A", "2", "1"}, {"Z14T", "10", "B", "3", "1"}, {"Z14T", "10", "C", "5", "1"},
            {"Z14T", "10", "D", "8", "1"}, {"Z14T", "10", "E", "13", "2"}, {"Z14T", "10", "F", "20", "3"}, {"Z14T", "10", "G", "32", "5"},
            {"Z14T", "10", "H", "50", "8"}, {"Z14T", "10", "J", "80", "12"}, {"Z14T", "10", "K", "125", "18"}, {"Z14T", "10", "L", "200", "18"},
            {"Z14T", "10", "M", "315", "18"}, {"Z14T", "10", "N", "500", "18"}, {"Z14T", "10", "P", "800", "18"}, {"Z14T", "10", "Q", "1250", "18"},
            {"Z14T", "10", "R", "2000", "18"}, {"Z14T", "10", "S", "3150", "18"}, {"Z14T", "15", "A", "2", "1"}, {"Z14T", "15", "B", "3", "1"},
            {"Z14T", "15", "C", "5", "1"}, {"Z14T", "15", "D", "8", "2"}, {"Z14T", "15", "E", "13", "3"}, {"Z14T", "15", "F", "20", "5"},
            {"Z14T", "15", "G", "32", "8"}, {"Z14T", "15", "H", "50", "12"}, {"Z14T", "15", "J", "80", "18"}, {"Z14T", "15", "K", "125", "18"},
            {"Z14T", "15", "L", "200", "18"}, {"Z14T", "15", "M", "315", "18"}, {"Z14T", "15", "N", "500", "18"}, {"Z14T", "15", "P", "800", "18"},
            {"Z14T", "15", "Q", "1250", "18"}, {"Z14T", "15", "R", "2000", "18"}, {"Z14T", "15", "S", "3150", "18"}, {"Z14T", "25", "A", "2", "1"},
            {"Z14T", "25", "B", "3", "1"}, {"Z14T", "25", "C", "5", "2"}, {"Z14T", "25", "D", "8", "3"}, {"Z14T", "25", "E", "13", "5"},
            {"Z14T", "25", "F", "20", "8"}, {"Z14T", "25", "G", "32", "12"}, {"Z14T", "25", "H", "50", "18"}, {"Z14T", "25", "J", "80", "18"},
            {"Z14T", "25", "K", "125", "18"}, {"Z14T", "25", "L", "200", "18"}, {"Z14T", "25", "M", "315", "18"}, {"Z14T", "25", "N", "500", "18"},
            {"Z14T", "25", "P", "800", "18"}, {"Z14T", "25", "Q", "1250", "18"}, {"Z14T", "25", "R", "2000", "18"}, {"Z14T", "25", "S", "3150", "18"},
            {"Z14T", "40", "B", "3", "2"}, {"Z14T", "40", "C", "5", "3"}, {"Z14T", "40", "D", "8", "5"}, {"Z14T", "40", "E", "13", "8"},
            {"Z14T", "40", "F", "20", "12"}, {"Z14T", "40", "G", "32", "18"}, {"Z14T", "40", "H", "32", "18"}, {"Z14T", "40", "J", "32", "18"},
            {"Z14T", "40", "K", "32", "18"}, {"Z14T", "40", "L", "32", "18"}, {"Z14T", "40", "M", "32", "18"}, {"Z14T", "40", "N", "32", "18"},
            {"Z14T", "40", "P", "32", "18"}, {"Z14T", "40", "Q", "32", "18"}, {"Z14T", "40", "R", "32", "18"}, {"Z14T", "40", "S", "32", "18"},
            {"Z14T", "65", "A", "2", "2"}, {"Z14T", "65", "B", "3", "3"}, {"Z14T", "65", "C", "5", "5"}, {"Z14T", "65", "D", "8", "8"},
            {"Z14T", "65", "E", "13", "12"}, {"Z14T", "65", "F", "20", "18"}, {"Z14T", "65", "G", "20", "18"}, {"Z14T", "65", "H", "20", "18"},
            {"Z14T", "65", "J", "20", "18"}, {"Z14T", "65", "K", "20", "18"}, {"Z14T", "65", "L", "20", "18"}, {"Z14T", "65", "M", "20", "18"},
            {"Z14T", "65", "N", "20", "18"}, {"Z14T", "65", "P", "20", "18"}, {"Z14T", "65", "Q", "20", "18"}, {"Z14T", "65", "R", "20", "18"},
            {"Z14T", "65", "S", "20", "18"}, {"Z14T", "100", "A", "2", "3"}, {"Z14T", "100", "B", "3", "5"}, {"Z14T", "100", "C", "5", "8"},
            {"Z14T", "100", "D", "8", "12"}, {"Z14T", "100", "E", "13", "18"}, {"Z14T", "100", "F", "13", "18"}, {"Z14T", "100", "G", "13", "18"},
            {"Z14T", "100", "H", "13", "18"}, {"Z14T", "100", "J", "13", "18"}, {"Z14T", "100", "K", "13", "18"}, {"Z14T", "100", "L", "13", "18"},
            {"Z14T", "100", "M", "13", "18"}, {"Z14T", "100", "N", "13", "18"}, {"Z14T", "100", "P", "13", "18"}, {"Z14T", "100", "Q", "13", "18"},
            {"Z14T", "100", "R", "13", "18"}, {"Z14T", "100", "S", "13", "18"}, {"Z14T", "150", "A", "2", "5"}, {"Z14T", "150", "B", "3", "8"},
            {"Z14T", "150", "C", "5", "12"}, {"Z14T", "150", "D", "8", "18"}, {"Z14T", "150", "E", "13", "27"}, {"Z14T", "150", "F", "13", "27"},
            {"Z14T", "150", "G", "13", "27"}, {"Z14T", "150", "H", "13", "27"}, {"Z14T", "150", "J", "13", "27"}, {"Z14T", "150", "K", "13", "27"},
            {"Z14T", "150", "L", "13", "27"}, {"Z14T", "150", "M", "13", "27"}, {"Z14T", "150", "N", "13", "27"}, {"Z14T", "150", "P", "13", "27"},
            {"Z14T", "150", "Q", "13", "27"}, {"Z14T", "150", "R", "13", "27"}, {"Z14T", "150", "S", "13", "27"}, {"Z14T", "250", "A", "2", "8"},
            {"Z14T", "250", "B", "3", "12"}, {"Z14T", "250", "C", "5", "18"}, {"Z14T", "250", "D", "8", "27"}, {"Z14T", "250", "E", "13", "41"},
            {"Z14T", "250", "F", "13", "41"}, {"Z14T", "250", "G", "13", "41"}, {"Z14T", "250", "H", "13", "41"}, {"Z14T", "250", "J", "13", "41"},
            {"Z14T", "250", "K", "13", "41"}, {"Z14T", "250", "L", "13", "41"}, {"Z14T", "250", "M", "13", "41"}, {"Z14T", "250", "N", "13", "41"},
            {"Z14T", "250", "P", "13", "41"}, {"Z14T", "250", "Q", "13", "41"}, {"Z14T", "250", "R", "13", "41"}, {"Z14T", "250", "S", "13", "41"},
            {"Z14T", "400", "A", "2", "12"}, {"Z14T", "400", "B", "3", "18"}, {"Z14T", "400", "C", "5", "27"}, {"Z14T", "400", "D", "8", "41"},
            {"Z14T", "400", "E", "8", "41"}, {"Z14T", "400", "F", "8", "41"}, {"Z14T", "400", "G", "8", "41"}, {"Z14T", "400", "H", "8", "41"},
            {"Z14T", "400", "J", "8", "41"}, {"Z14T", "400", "K", "8", "41"}, {"Z14T", "400", "L", "8", "41"}, {"Z14T", "400", "M", "8", "41"},
            {"Z14T", "400", "N", "8", "41"}, {"Z14T", "400", "P", "8", "41"}, {"Z14T", "400", "Q", "8", "41"}, {"Z14T", "400", "R", "8", "41"},
            {"Z14T", "400", "S", "8", "41"}, {"Z14T", "650", "A", "2", "18"}, {"Z14T", "650", "B", "3", "27"}, {"Z14T", "650", "C", "5", "41"},
            {"Z14T", "650", "D", "5", "41"}, {"Z14T", "650", "E", "5", "41"}, {"Z14T", "650", "F", "5", "41"}, {"Z14T", "650", "G", "5", "41"},
            {"Z14T", "650", "H", "5", "41"}, {"Z14T", "650", "J", "5", "41"}, {"Z14T", "650", "K", "5", "41"}, {"Z14T", "650", "L", "5", "41"},
            {"Z14T", "650", "M", "5", "41"}, {"Z14T", "650", "N", "5", "41"}, {"Z14T", "650", "P", "5", "41"}, {"Z14T", "650", "Q", "5", "41"},
            {"Z14T", "650", "R", "5", "41"}, {"Z14T", "650", "S", "5", "41"}, {"Z14T", "1000", "A", "2", "27"}, {"Z14T", "1000", "B", "3", "41"},
            {"Z14T", "1000", "C", "3", "41"}, {"Z14T", "1000", "D", "3", "41"}, {"Z14T", "1000", "E", "3", "41"}, {"Z14T", "1000", "F", "3", "41"},
            {"Z14T", "1000", "G", "3", "41"}, {"Z14T", "1000", "H", "3", "41"}, {"Z14T", "1000", "J", "3", "41"}, {"Z14T", "1000", "K", "3", "41"},
            {"Z14T", "1000", "L", "3", "41"}, {"Z14T", "1000", "M", "3", "41"}, {"Z14T", "1000", "N", "3", "41"}, {"Z14T", "1000", "P", "3", "41"},
            {"Z14T", "1000", "Q", "3", "41"}, {"Z14T", "1000", "R", "3", "41"}, {"Z14T", "1000", "S", "3", "41"},
            {"Z14R", "0.01", "A", "500", "0"}, {"Z14R", "0.01", "B", "500", "0"}, {"Z14R", "0.01", "C", "500", "0"}, {"Z14R", "0.01", "D", "500", "0"},
            {"Z14R", "0.01", "E", "500", "0"}, {"Z14R", "0.01", "F", "500", "0"}, {"Z14R", "0.01", "G", "500", "0"}, {"Z14R", "0.01", "H", "500", "0"},
            {"Z14R", "0.01", "J", "500", "0"}, {"Z14R", "0.01", "K", "500", "0"}, {"Z14R", "0.01", "L", "500", "0"}, {"Z14R", "0.01", "M", "500", "0"},
            {"Z14R", "0.01", "N", "500", "0"}, {"Z14R", "0.01", "P", "500", "0"}, {"Z14R", "0.01", "Q", "500", "0"}, {"Z14R", "0.01", "R", "500", "0"},
            {"Z14R", "0.015", "A", "315", "0"}, {"Z14R", "0.015", "B", "315", "0"}, {"Z14R", "0.015", "C", "315", "0"}, {"Z14R", "0.015", "D", "315", "0"},
            {"Z14R", "0.015", "E", "315", "0"}, {"Z14R", "0.015", "F", "315", "0"}, {"Z14R", "0.015", "G", "315", "0"}, {"Z14R", "0.015", "H", "315", "0"},
            {"Z14R", "0.015", "J", "315", "0"}, {"Z14R", "0.015", "K", "315", "0"}, {"Z14R", "0.015", "L", "315", "0"}, {"Z14R", "0.015", "M", "315", "0"},
            {"Z14R", "0.015", "N", "315", "0"}, {"Z14R", "0.015", "P", "315", "0"}, {"Z14R", "0.015", "Q", "315", "0"}, {"Z14R", "0.015", "R", "315", "0"},
            {"Z14R", "0.025", "A", "200", "0"}, {"Z14R", "0.025", "B", "200", "0"}, {"Z14R", "0.025", "C", "200", "0"}, {"Z14R", "0.025", "D", "200", "0"},
            {"Z14R", "0.025", "E", "200", "0"}, {"Z14R", "0.025", "F", "200", "0"}, {"Z14R", "0.025", "G", "200", "0"}, {"Z14R", "0.025", "H", "200", "0"},
            {"Z14R", "0.025", "J", "200", "0"}, {"Z14R", "0.025", "K", "200", "0"}, {"Z14R", "0.025", "L", "200", "0"}, {"Z14R", "0.025", "M", "200", "0"},
            {"Z14R", "0.025", "N", "200", "0"}, {"Z14R", "0.025", "P", "200", "0"}, {"Z14R", "0.025", "Q", "800", "0"}, {"Z14R", "0.025", "R", "800", "0"},
            {"Z14R", "0.04", "A", "125", "0"}, {"Z14R", "0.04", "B", "125", "0"}, {"Z14R", "0.04", "C", "125", "0"}, {"Z14R", "0.04", "D", "125", "0"},
            {"Z14R", "0.04", "E", "125", "0"}, {"Z14R", "0.04", "F", "125", "0"}, {"Z14R", "0.04", "G", "125", "0"}, {"Z14R", "0.04", "H", "125", "0"},
            {"Z14R", "0.04", "J", "125", "0"}, {"Z14R", "0.04", "K", "125", "0"}, {"Z14R", "0.04", "L", "125", "0"}, {"Z14R", "0.04", "M", "125", "0"},
            {"Z14R", "0.04", "N", "125", "0"}, {"Z14R", "0.04", "P", "500", "0"}, {"Z14R", "0.04", "Q", "500", "0"}, {"Z14R", "0.04", "R", "800", "1"},
            {"Z14R", "0.065", "A", "80", "0"}, {"Z14R", "0.065", "B", "80", "0"}, {"Z14R", "0.065", "C", "80", "0"}, {"Z14R", "0.065", "D", "80", "0"},
            {"Z14R", "0.065", "E", "80", "0"}, {"Z14R", "0.065", "F", "80", "0"}, {"Z14R", "0.065", "G", "80", "0"}, {"Z14R", "0.065", "H", "80", "0"},
            {"Z14R", "0.065", "J", "80", "0"}, {"Z14R", "0.065", "K", "80", "0"}, {"Z14R", "0.065", "L", "80", "0"}, {"Z14R", "0.065", "M", "80", "0"},
            {"Z14R", "0.065", "N", "315", "0"}, {"Z14R", "0.065", "P", "315", "0"}, {"Z14R", "0.065", "Q", "500", "1"}, {"Z14R", "0.065", "R", "800", "2"},
            {"Z14R", "0.1", "A", "50", "0"}, {"Z14R", "0.1", "B", "50", "0"}, {"Z14R", "0.1", "C", "50", "0"}, {"Z14R", "0.1", "D", "50", "0"},
            {"Z14R", "0.1", "E", "50", "0"}, {"Z14R", "0.1", "F", "50", "0"}, {"Z14R", "0.1", "G", "50", "0"}, {"Z14R", "0.1", "H", "50", "0"},
            {"Z14R", "0.1", "J", "50", "0"}, {"Z14R", "0.1", "K", "50", "0"}, {"Z14R", "0.1", "L", "50", "0"}, {"Z14R", "0.1", "M", "200", "0"},
            {"Z14R", "0.1", "N", "200", "0"}, {"Z14R", "0.1", "P", "315", "1"}, {"Z14R", "0.1", "Q", "500", "1"}, {"Z14R", "0.1", "R", "800", "2"},
            {"Z14R", "0.15", "A", "32", "0"}, {"Z14R", "0.15", "B", "32", "0"}, {"Z14R", "0.15", "C", "32", "0"}, {"Z14R", "0.15", "D", "32", "0"},
            {"Z14R", "0.15", "E", "32", "0"}, {"Z14R", "0.15", "F", "32", "0"}, {"Z14R", "0.15", "G", "32", "0"}, {"Z14R", "0.15", "H", "32", "0"},
            {"Z14R", "0.15", "J", "32", "0"}, {"Z14R", "0.15", "K", "32", "0"}, {"Z14R", "0.15", "L", "125", "0"}, {"Z14R", "0.15", "M", "125", "0"},
            {"Z14R", "0.15", "N", "200", "1"}, {"Z14R", "0.15", "P", "315", "1"}, {"Z14R", "0.15", "Q", "500", "2"}, {"Z14R", "0.15", "R", "800", "3"},
            {"Z14R", "0.25", "A", "20", "0"}, {"Z14R", "0.25", "B", "20", "0"}, {"Z14R", "0.25", "C", "20", "0"},
            {"Z14R", "0.25", "D", "20", "0"}, {"Z14R", "0.25", "E", "20", "0"}, {"Z14R", "0.25", "F", "20", "0"},
            {"Z14R", "0.25", "G", "20", "0"}, {"Z14R", "0.25", "H", "20", "0"}, {"Z14R", "0.25", "J", "20", "0"},
            {"Z14R", "0.25", "K", "80", "0"}, {"Z14R", "0.25", "L", "80", "0"}, {"Z14R", "0.25", "M", "125", "1"},
            {"Z14R", "0.25", "N", "200", "1"}, {"Z14R", "0.25", "P", "315", "2"}, {"Z14R", "0.25", "Q", "500", "3"},
            {"Z14R", "0.25", "R", "800", "5"},
            {"Z14R", "0.4", "A", "13", "0"}, {"Z14R", "0.4", "B", "13", "0"}, {"Z14R", "0.4", "C", "13", "0"}, {"Z14R", "0.4", "D", "13", "0"},
            {"Z14R", "0.4", "E", "13", "0"}, {"Z14R", "0.4", "F", "13", "0"}, {"Z14R", "0.4", "G", "13", "0"}, {"Z14R", "0.4", "H", "13", "0"},
            {"Z14R", "0.4", "J", "50", "0"}, {"Z14R", "0.4", "K", "50", "0"}, {"Z14R", "0.4", "L", "80", "1"}, {"Z14R", "0.4", "M", "125", "1"},
            {"Z14R", "0.4", "N", "200", "2"}, {"Z14R", "0.4", "P", "315", "3"}, {"Z14R", "0.4", "Q", "500", "5"}, {"Z14R", "0.4", "R", "800", "7"},
            {"Z14R", "0.65", "A", "8", "0"}, {"Z14R", "0.65", "B", "8", "0"}, {"Z14R", "0.65", "C", "8", "0"}, {"Z14R", "0.65", "D", "8", "0"},
            {"Z14R", "0.65", "E", "8", "0"}, {"Z14R", "0.65", "F", "8", "0"}, {"Z14R", "0.65", "G", "8", "0"}, {"Z14R", "0.65", "H", "32", "0"},
            {"Z14R", "0.65", "J", "32", "0"}, {"Z14R", "0.65", "K", "50", "1"}, {"Z14R", "0.65", "L", "80", "1"},
            {"Z14R", "0.65", "M", "125", "2"},
            {"Z14R", "0.65", "N", "200", "3"}, {"Z14R", "0.65", "P", "315", "5"}, {"Z14R", "0.65", "Q", "500", "7"},
            {"Z14R", "0.65", "R", "800", "10"},
            {"Z14R", "1", "A", "5", "0"}, {"Z14R", "1", "B", "5", "0"}, {"Z14R", "1", "C", "5", "0"}, {"Z14R", "1", "D", "5", "0"},
            {"Z14R", "1", "E", "5", "0"}, {"Z14R", "1", "F", "5", "0"}, {"Z14R", "1", "G", "20", "0"}, {"Z14R", "1", "H", "20", "0"},
            {"Z14R", "1", "J", "32", "1"}, {"Z14R", "1", "K", "50", "1"}, {"Z14R", "1", "L", "80", "2"}, {"Z14R", "1", "M", "125", "3"},
            {"Z14R", "1", "N", "200", "5"}, {"Z14R", "1", "P", "315", "7"}, {"Z14R", "1", "Q", "500", "10"}, {"Z14R", "1", "R", "500", "10"},
            {"Z14R", "1.5", "A", "3", "0"}, {"Z14R", "1.5", "B", "3", "0"}, {"Z14R", "1.5", "C", "3", "0"}, {"Z14R", "1.5", "D", "3", "0"},
            {"Z14R", "1.5", "E", "3", "0"}, {"Z14R", "1.5", "F", "13", "0"}, {"Z14R", "1.5", "G", "13", "0"}, {"Z14R", "1.5", "H", "20", "1"},
            {"Z14R", "1.5", "J", "32", "1"}, {"Z14R", "1.5", "K", "50", "2"}, {"Z14R", "1.5", "L", "80", "3"}, {"Z14R", "1.5", "M", "125", "5"},
            {"Z14R", "1.5", "N", "200", "7"}, {"Z14R", "1.5", "P", "315", "10"}, {"Z14R", "1.5", "Q", "315", "10"},
            {"Z14R", "1.5", "R", "315", "10"},
            {"Z14R", "2.5", "A", "2", "0"}, {"Z14R", "2.5", "B", "2", "0"}, {"Z14R", "2.5", "C", "2", "0"}, {"Z14R", "2.5", "D", "2", "0"},
            {"Z14R", "2.5", "E", "8", "0"}, {"Z14R", "2.5", "F", "8", "0"}, {"Z14R", "2.5", "G", "13", "1"}, {"Z14R", "2.5", "H", "20", "1"},
            {"Z14R", "2.5", "J", "32", "2"}, {"Z14R", "2.5", "K", "50", "3"}, {"Z14R", "2.5", "L", "80", "5"}, {"Z14R", "2.5", "M", "125", "7"},
            {"Z14R", "2.5", "N", "200", "10"}, {"Z14R", "2.5", "P", "200", "10"}, {"Z14R", "2.5", "Q", "200", "10"},
            {"Z14R", "2.5", "R", "200", "10"},
            {"Z14R", "4", "A", "2", "0"}, {"Z14R", "4", "B", "2", "0"}, {"Z14R", "4", "C", "2", "0"}, {"Z14R", "4", "D", "5", "0"},
            {"Z14R", "4", "E", "5", "0"}, {"Z14R", "4", "F", "8", "1"}, {"Z14R", "4", "G", "13", "1"}, {"Z14R", "4", "H", "20", "2"},
            {"Z14R", "4", "J", "32", "3"}, {"Z14R", "4", "K", "50", "5"}, {"Z14R", "4", "L", "80", "7"}, {"Z14R", "4", "M", "125", "10"},
            {"Z14R", "4", "N", "125", "10"}, {"Z14R", "4", "P", "125", "10"}, {"Z14R", "4", "Q", "125", "10"}, {"Z14R", "4", "R", "125", "10"},
            {"Z14R", "6.5", "A", "2", "0"}, {"Z14R", "6.5", "B", "2", "0"}, {"Z14R", "6.5", "C", "2", "0"}, {"Z14R", "6.5", "D", "3", "0"},
            {"Z14R", "6.5", "E", "5", "1"}, {"Z14R", "6.5", "F", "8", "1"}, {"Z14R", "6.5", "G", "13", "2"}, {"Z14R", "6.5", "H", "20", "3"},
            {"Z14R", "6.5", "J", "32", "5"}, {"Z14R", "6.5", "K", "50", "7"}, {"Z14R", "6.5", "L", "80", "10"}, {"Z14R", "6.5", "M", "125", "10"},
            {"Z14R", "6.5", "N", "200", "10"}, {"Z14R", "6.5", "P", "315", "10"}, {"Z14R", "6.5", "Q", "500", "10"}, {"Z14R", "6.5", "R", "800", "10"},
            {"Z14R", "10", "A", "2", "0"}, {"Z14R", "10", "B", "2", "0"}, {"Z14R", "10", "C", "2", "0"}, {"Z14R", "10", "D", "3", "1"},
            {"Z14R", "10", "E", "5", "1"}, {"Z14R", "10", "F", "8", "2"}, {"Z14R", "10", "G", "13", "3"}, {"Z14R", "10", "H", "20", "5"},
            {"Z14R", "10", "J", "32", "7"}, {"Z14R", "10", "K", "50", "10"}, {"Z14R", "10", "L", "80", "10"}, {"Z14R", "10", "M", "125", "10"},
            {"Z14R", "10", "N", "200", "10"}, {"Z14R", "10", "P", "315", "10"}, {"Z14R", "10", "Q", "500", "10"}, {"Z14R", "10", "R", "800", "10"},
            {"Z14R", "15", "A", "2", "0"}, {"Z14R", "15", "B", "2", "0"}, {"Z14R", "15", "C", "2", "1"}, {"Z14R", "15", "D", "3", "1"},
            {"Z14R", "15", "E", "5", "2"}, {"Z14R", "15", "F", "8", "3"}, {"Z14R", "15", "G", "13", "5"}, {"Z14R", "15", "H", "20", "7"},
            {"Z14R", "15", "J", "32", "10"}, {"Z14R", "15", "K", "50", "10"}, {"Z14R", "15", "L", "80", "10"}, {"Z14R", "15", "M", "125", "10"},
            {"Z14R", "15", "N", "200", "10"}, {"Z14R", "15", "P", "315", "10"}, {"Z14R", "15", "Q", "500", "10"}, {"Z14R", "15", "R", "800", "10"},
            {"Z14R", "25", "A", "2", "1"}, {"Z14R", "25", "B", "2", "1"}, {"Z14R", "25", "C", "2", "1"}, {"Z14R", "25", "D", "3", "2"},
            {"Z14R", "25", "E", "5", "3"}, {"Z14R", "25", "F", "8", "5"}, {"Z14R", "25", "G", "13", "7"}, {"Z14R", "25", "H", "20", "10"},
            {"Z14R", "25", "J", "32", "10"}, {"Z14R", "25", "K", "50", "10"}, {"Z14R", "25", "L", "80", "10"}, {"Z14R", "25", "M", "125", "10"},
            {"Z14R", "25", "N", "200", "10"}, {"Z14R", "25", "P", "315", "10"}, {"Z14R", "25", "Q", "500", "10"}, {"Z14R", "25", "R", "800", "10"},
            {"Z14R", "40", "A", "2", "2"}, {"Z14R", "40", "B", "2", "2"}, {"Z14R", "40", "C", "2", "2"}, {"Z14R", "40", "D", "3", "3"},
            {"Z14R", "40", "E", "5", "5"}, {"Z14R", "40", "F", "8", "7"}, {"Z14R", "40", "G", "13", "10"}, {"Z14R", "40", "H", "13", "10"},
            {"Z14R", "40", "J", "13", "10"}, {"Z14R", "40", "K", "13", "10"}, {"Z14R", "40", "L", "13", "10"}, {"Z14R", "40", "M", "13", "10"},
            {"Z14R", "40", "N", "13", "10"}, {"Z14R", "40", "P", "13", "10"}, {"Z14R", "40", "Q", "13", "10"}, {"Z14R", "40", "R", "13", "10"},
            {"Z14R", "65", "A", "2", "3"}, {"Z14R", "65", "B", "2", "3"}, {"Z14R", "65", "C", "2", "3"}, {"Z14R", "65", "D", "3", "5"},
            {"Z14R", "65", "E", "5", "7"}, {"Z14R", "65", "F", "8", "10"}, {"Z14R", "65", "G", "8", "10"}, {"Z14R", "65", "H", "8", "10"},
            {"Z14R", "65", "J", "8", "10"}, {"Z14R", "65", "K", "8", "10"}, {"Z14R", "65", "L", "8", "10"}, {"Z14R", "65", "M", "8", "10"},
            {"Z14R", "65", "N", "8", "10"}, {"Z14R", "65", "P", "8", "10"}, {"Z14R", "65", "Q", "8", "10"}, {"Z14R", "65", "R", "8", "10"},
            {"Z14R", "100", "A", "2", "5"}, {"Z14R", "100", "B", "2", "5"}, {"Z14R", "100", "C", "2", "5"}, {"Z14R", "100", "D", "3", "7"},
            {"Z14R", "100", "E", "5", "10"}, {"Z14R", "100", "F", "5", "10"}, {"Z14R", "100", "G", "5", "10"}, {"Z14R", "100", "H", "5", "10"},
            {"Z14R", "100", "J", "5", "10"}, {"Z14R", "100", "K", "5", "10"}, {"Z14R", "100", "L", "5", "10"}, {"Z14R", "100", "M", "5", "10"},
            {"Z14R", "100", "N", "5", "10"}, {"Z14R", "100", "P", "5", "10"}, {"Z14R", "100", "Q", "5", "10"}, {"Z14R", "100", "R", "5", "10"},
            {"Z14R", "150", "A", "2", "7"}, {"Z14R", "150", "B", "2", "7"}, {"Z14R", "150", "C", "2", "7"}, {"Z14R", "150", "D", "3", "10"},
            {"Z14R", "150", "E", "5", "14"}, {"Z14R", "150", "F", "5", "14"}, {"Z14R", "150", "G", "5", "14"}, {"Z14R", "150", "H", "5", "14"},
            {"Z14R", "150", "J", "5", "14"}, {"Z14R", "150", "K", "5", "14"}, {"Z14R", "150", "L", "5", "14"}, {"Z14R", "150", "M", "5", "14"},
            {"Z14R", "150", "N", "5", "14"}, {"Z14R", "150", "P", "5", "14"}, {"Z14R", "150", "Q", "5", "14"}, {"Z14R", "150", "R", "5", "14"},
            {"Z14R", "250", "A", "2", "10"}, {"Z14R", "250", "B", "2", "10"}, {"Z14R", "250", "C", "2", "10"}, {"Z14R", "250", "D", "3", "14"},
            {"Z14R", "250", "E", "5", "21"}, {"Z14R", "250", "F", "5", "21"}, {"Z14R", "250", "G", "5", "21"}, {"Z14R", "250", "H", "5", "21"},
            {"Z14R", "250", "J", "5", "21"}, {"Z14R", "250", "K", "5", "21"}, {"Z14R", "250", "L", "5", "21"}, {"Z14R", "250", "M", "5", "21"},
            {"Z14R", "250", "N", "5", "21"}, {"Z14R", "250", "P", "5", "21"}, {"Z14R", "250", "Q", "5", "21"}, {"Z14R", "250", "R", "5", "21"},
            {"Z14R", "400", "A", "2", "14"}, {"Z14R", "400", "B", "2", "14"}, {"Z14R", "400", "C", "2", "14"}, {"Z14R", "400", "D", "3", "21"},
            {"Z14R", "400", "E", "3", "21"}, {"Z14R", "400", "F", "3", "21"}, {"Z14R", "400", "G", "3", "21"}, {"Z14R", "400", "H", "3", "21"},
            {"Z14R", "400", "J", "3", "21"}, {"Z14R", "400", "K", "3", "21"}, {"Z14R", "400", "L", "3", "21"}, {"Z14R", "400", "M", "3", "21"},
            {"Z14R", "400", "N", "3", "21"}, {"Z14R", "400", "P", "3", "21"}, {"Z14R", "400", "Q", "3", "21"}, {"Z14R", "400", "R", "3", "21"},
            {"Z14R", "650", "A", "2", "21"}, {"Z14R", "650", "B", "2", "21"}, {"Z14R", "650", "C", "2", "21"}, {"Z14R", "650", "D", "2", "21"},
            {"Z14R", "650", "E", "2", "21"}, {"Z14R", "650", "F", "2", "21"}, {"Z14R", "650", "G", "2", "21"}, {"Z14R", "650", "H", "2", "21"},
            {"Z14R", "650", "J", "2", "21"}, {"Z14R", "650", "K", "2", "21"}, {"Z14R", "650", "L", "2", "21"}, {"Z14R", "650", "M", "2", "21"},
            {"Z14R", "650", "N", "2", "21"}, {"Z14R", "650", "P", "2", "21"}, {"Z14R", "650", "Q", "2", "21"}, {"Z14R", "650", "R", "2", "21"},
            {"Z14R", "1000", "A", "2", "30"}, {"Z14R", "1000", "B", "2", "30"}, {"Z14R", "1000", "C", "2", "30"}, {"Z14R", "1000", "D", "2", "30"},
            {"Z14R", "1000", "E", "2", "30"}, {"Z14R", "1000", "F", "2", "30"}, {"Z14R", "1000", "G", "2", "30"}, {"Z14R", "1000", "H", "2", "30"},
            {"Z14R", "1000", "J", "2", "30"}, {"Z14R", "1000", "K", "2", "30"}, {"Z14R", "1000", "L", "2", "30"}, {"Z14R", "1000", "M", "2", "30"},
            {"Z14R", "1000", "N", "2", "30"}, {"Z14R", "1000", "P", "2", "30"}, {"Z14R", "1000", "Q", "2", "30"}, {"Z14R", "1000", "R", "2", "30"}
        };
                
        sb.append("INSERT INTO G_AQL_SAMPLE (AQL, SAMPLE_CODE, PLAN_CODE, SAMPLE_SIZE, R_STATUS, \n" +
                    "BUSINESS_UNIT, TIP_DEFAULT, REJECT_QTY) \n" +
                    "VALUES (:AQL, :SAMPLE_CODE, :PLAN_CODE, :SAMPLE_SIZE, :R_STATUS, :BUSINESS_UNIT, \n" +
                    ":TIP_DEFAULT, :REJECT_QTY) ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        for(int i = 0; i < aqlSample.length; i++){
            query.setParameter("AQL", Double.parseDouble(aqlSample[i][1]));
            query.setParameter("SAMPLE_CODE", aqlSample[i][2]);
            query.setParameter("PLAN_CODE", aqlSample[i][0]);
            query.setParameter("SAMPLE_SIZE", Long.parseLong(aqlSample[i][3]));
            query.setParameter("R_STATUS", "A");
            query.setParameter("BUSINESS_UNIT", businessUnit);
            query.setParameter("TIP_DEFAULT", "T");
            query.setParameter("REJECT_QTY", Long.parseLong(aqlSample[i][4]));
            
            query.executeUpdate();
        }         
    }
    
    public void insertDefaultSampleLetters(Session session, String businessUnit) throws SQLException{
        StringBuilder sb = new StringBuilder(2000);
        
        String[][] sampleLetter= 
        {
            {"1916-I", "2", "A"}, {"1916-I", "170", "A"}, {"1916-I", "171", "B"}, 
            {"1916-I", "288", "B"}, {"1916-I", "289", "C"}, {"1916-I", "544", "C"},
            {"1916-I", "545", "D"}, {"1916-I", "960", "D"}, {"1916-I", "961", "E"}, 
            {"1916-I", "1632", "E"}, {"1916-I", "1633", "E"}, {"1916-I", "3072", "E"},
            {"1916-I", "3073", "E"}, {"1916-I", "5440", "E"}, {"1916-I", "5441", "E"},
            {"1916-I", "9216", "E"}, {"1916-I", "9217", "E"}, {"1916-I", "17408", "E"},
            {"1916-I", "17409", "E"}, {"1916-I", "30720", "E"}, {"1916-I", "30721", "E"},
            {"1916-II", "2", "A"}, {"1916-II", "170", "A"}, {"1916-II", "171", "A"}, 
            {"1916-II", "288", "A"}, {"1916-II", "289", "B"}, {"1916-II", "544", "B"},
            {"1916-II", "545", "C"}, {"1916-II", "960", "C"}, {"1916-II", "961", "D"}, 
            {"1916-II", "1632", "D"}, {"1916-II", "1633", "E"}, {"1916-II", "3072", "E"},
            {"1916-II", "3073", "E"}, {"1916-II", "5440", "E"}, {"1916-II", "5441", "E"}, 
            {"1916-II", "9216", "E"}, {"1916-II", "9217", "E"}, {"1916-II", "17408", "E"},
            {"1916-II", "17409", "E"}, {"1916-II", "30720", "E"}, {"1916-II", "30721", "E"},
            {"1916-III", "2", "A"}, {"1916-III", "170", "A"}, {"1916-III", "171", "A"},
            {"1916-III", "288", "A"}, {"1916-III", "289", "A"}, {"1916-III", "544", "A"},
            {"1916-III", "545", "B"}, {"1916-III", "960", "B"}, {"1916-III", "961", "C"},
            {"1916-III", "1632", "C"}, {"1916-III", "1633", "D"}, {"1916-III", "3072", "D"},
            {"1916-III", "3073", "E"}, {"1916-III", "5440", "E"}, {"1916-III", "5441", "E"}, 
            {"1916-III", "9216", "E"}, {"1916-III", "9217", "E"}, {"1916-III", "17408", "E"},
            {"1916-III", "17409", "E"}, {"1916-III", "30720", "E"}, {"1916-III", "30721", "E"},
            {"1916-IV", "2", "A"}, {"1916-IV", "170", "A"}, {"1916-IV", "171", "A"},
            {"1916-IV", "288", "A"}, {"1916-IV", "289", "A"}, {"1916-IV", "544", "A"},
            {"1916-IV", "545", "A"}, {"1916-IV", "960", "A"},{"1916-IV", "961", "B"},
            {"1916-IV", "1632", "B"}, {"1916-IV", "1633", "C"}, {"1916-IV", "3072", "C"},
            {"1916-IV", "3073", "D"}, {"1916-IV", "5440", "D"}, {"1916-IV", "5441", "E"},
            {"1916-IV", "9216", "E"}, {"1916-IV", "9217", "E"}, {"1916-IV", "17408", "E"},
            {"1916-IV", "17409", "E"}, {"1916-IV", "30720", "E"}, {"1916-IV", "30721", "E"},
            {"1916-V", "2", "A"}, {"1916-V", "170", "A"}, {"1916-V", "171", "A"}, 
            {"1916-V", "288", "A"}, {"1916-V", "289", "A"}, {"1916-V", "544", "A"},
            {"1916-V", "545", "A"}, {"1916-V", "960", "A"}, {"1916-V", "961", "A"}, 
            {"1916-V", "1632", "A"}, {"1916-V", "1633", "B"}, {"1916-V", "3072", "B"},
            {"1916-V", "3073", "C"}, {"1916-V", "5440", "C"}, {"1916-V", "5441", "D"},
            {"1916-V", "9216", "D"}, {"1916-V", "9217", "E"}, {"1916-V", "17408", "E"},
            {"1916-V", "17409", "E"}, {"1916-V", "30720", "E"}, {"1916-V", "30721", "E"},
            {"1916-VI", "2", "A"}, {"1916-VI", "170", "A"}, {"1916-VI", "171", "A"}, 
            {"1916-VI", "288", "A"}, {"1916-VI", "289", "A"}, {"1916-VI", "544", "A"},
            {"1916-VI", "545", "A"}, {"1916-VI", "960", "A"}, {"1916-VI", "961", "A"}, 
            {"1916-VI", "1632", "A"}, {"1916-VI", "1633", "A"}, {"1916-VI", "3072", "A"},
            {"1916-VI", "3073", "B"}, {"1916-VI", "5440", "B"}, {"1916-VI", "5441", "C"},
            {"1916-VI", "9216", "C"}, {"1916-VI", "9217", "D"}, {"1916-VI", "17408", "D"},
            {"1916-VI", "17409", "E"}, {"1916-VI", "30720", "E"}, {"1916-VI", "30721", "E"},
            {"1916-VII", "2", "A"}, {"1916-VII", "170", "A"}, {"1916-VII", "171", "A"},
            {"1916-VII", "288", "A"}, {"1916-VII", "289", "A"}, {"1916-VII", "544", "A"},
            {"1916-VII", "545", "A"}, {"1916-VII", "960", "A"}, {"1916-VII", "961", "A"},
            {"1916-VII", "1632", "A"}, {"1916-VII", "1633", "A"}, {"1916-VII", "3072", "A"},
            {"1916-VII", "3073", "A"}, {"1916-VII", "5440", "A"}, {"1916-VII", "5441", "B"},
            {"1916-VII", "9216", "B"}, {"1916-VII", "9217", "C"}, {"1916-VII", "17408", "C"},
            {"1916-VII", "17409", "D"}, {"1916-VII", "30720", "D"}, {"1916-VII", "30721", "E"},
            {"Z14S1", "8", "A"}, {"Z14S1", "15", "A"}, {"Z14S1", "25", "A"}, {"Z14S1", "50", "A"},
            {"Z14S1", "90", "B"}, {"Z14S1", "150", "B"}, {"Z14S1", "280", "B"}, {"Z14S1", "500", "B"},
            {"Z14S1", "1200", "C"}, {"Z14S1", "3200", "C"}, {"Z14S1", "10000", "C"}, {"Z14S1", "35000", "C"},
            {"Z14S1", "150000", "D"}, {"Z14S1", "500000", "D"}, {"Z14S1", "5000000", "D"},
            {"Z14S2", "8", "A"}, {"Z14S2", "15", "A"}, {"Z14S2", "25", "A"}, {"Z14S2", "50", "B"}, 
            {"Z14S2", "90", "B"}, {"Z14S2", "150", "B"}, {"Z14S2", "280", "C"}, {"Z14S2", "500", "C"}, 
            {"Z14S2", "1200", "C"}, {"Z14S2", "3200", "D"}, {"Z14S2", "10000", "D"}, {"Z14S2", "35000", "D"}, 
            {"Z14S2", "150000", "E"}, {"Z14S2", "500000", "E"}, {"Z14S2", "5000000", "E"}, 
            {"Z14S3", "8", "A"}, {"Z14S3", "15", "A"}, {"Z14S3", "25", "B"}, {"Z14S3", "50", "B"},
            {"Z14S3", "90", "C"}, {"Z14S3", "150", "C"}, {"Z14S3", "280", "D"}, {"Z14S3", "500", "D"},
            {"Z14S3", "1200", "E"}, {"Z14S3", "3200", "E"}, {"Z14S3", "10000", "F"}, {"Z14S3", "35000", "F"},
            {"Z14S3", "150000", "G"}, {"Z14S3", "500000", "G"}, {"Z14S3", "5000000", "H"}, 
            {"Z14S4", "8", "A"}, {"Z14S4", "15", "A"}, {"Z14S4", "25", "B"}, {"Z14S4", "50", "C"}, 
            {"Z14S4", "90", "C"}, {"Z14S4", "150", "D"}, {"Z14S4", "280", "E"}, {"Z14S4", "500", "E"}, 
            {"Z14S4", "1200", "F"}, {"Z14S4", "3200", "G"}, {"Z14S4", "10000", "G"}, {"Z14S4", "35000", "H"}, 
            {"Z14S4", "150000", "J"}, {"Z14S4", "500000", "J"}, {"Z14S4", "5000000", "K"}, 
            {"Z14_I", "8", "A"}, {"Z14_I", "15", "A"}, {"Z14_I", "25", "B"}, {"Z14_I", "50", "C"}, 
            {"Z14_I", "90", "C"}, {"Z14_I", "150", "D"}, {"Z14_I", "280", "E"}, {"Z14_I", "500", "F"},
            {"Z14_I", "1200", "G"}, {"Z14_I", "3200", "H"}, {"Z14_I", "10000", "J"}, {"Z14_I", "35000", "K"}, 
            {"Z14_I", "150000", "L"}, {"Z14_I", "500000", "M"}, {"Z14_I", "5000000", "N"}, 
            {"Z14_II", "8", "A"}, {"Z14_II", "15", "B"}, {"Z14_II", "25", "C"}, {"Z14_II", "50", "D"}, 
            {"Z14_II", "90", "E"}, {"Z14_II", "150", "F"}, {"Z14_II", "280", "G"}, {"Z14_II", "500", "H"},
            {"Z14_II", "1200", "J"}, {"Z14_II", "3200", "K"}, {"Z14_II", "10000", "L"}, {"Z14_II", "35000", "M"}, 
            {"Z14_II", "150000", "N"}, {"Z14_II", "500000", "P"}, {"Z14_II", "5000000", "Q"}, 
            {"Z14_III", "8", "B"}, {"Z14_III", "15", "C"}, {"Z14_III", "25", "D"}, {"Z14_III", "50", "E"}, 
            {"Z14_III", "90", "F"}, {"Z14_III", "150", "G"}, {"Z14_III", "280", "H"}, {"Z14_III", "500", "J"},
            {"Z14_III", "1200", "K"}, {"Z14_III", "3200", "L"}, {"Z14_III", "10000", "M"}, {"Z14_III", "35000", "N"}, 
            {"Z14_III", "150000", "P"}, {"Z14_III", "500000", "Q"}, {"Z14_III", "5000000", "R"}
        };
                
        sb.append("INSERT INTO G_SAMPLE_LETTERS (INSPECTION_LEVEL, CODE_LETTER, LOT_SIZE, R_STATUS, BUSINESS_UNIT, TIP_DEFAULT) \n" +
                    "VALUES (:INSPECTION_LEVEL, :CODE_LETTER, :LOT_SIZE, :R_STATUS, :BUSINESS_UNIT, :TIP_DEFAULT) ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        for(int i = 0; i < sampleLetter.length; i++){
            query.setParameter("INSPECTION_LEVEL", sampleLetter[i][0]);
            query.setParameter("CODE_LETTER", sampleLetter[i][2]);
            query.setParameter("LOT_SIZE", Long.parseLong(sampleLetter[i][1]));
            query.setParameter("R_STATUS", "A");
            query.setParameter("BUSINESS_UNIT", businessUnit);
            query.setParameter("TIP_DEFAULT", "T");
            
            query.executeUpdate();
        }         
    }
    
    public void insertDefaultSampleAutoLevels(Session session, String businessUnit) throws SQLException{
        StringBuilder sb = new StringBuilder(2000);
        
        String[][] autoLevels = 
        {
            {"1916-T", "MIL-STD-1916 Tightened Sampling Plan", "1", "1916-T", "1916"}, 
            {"1916-VII", "MIL-STD-1916-VII Sampling Plan", "2", "1916-VII", "1916"},
            {"1916-VI", "MIL-STD-1916-VI Sampling Plan", "3", "1916-VI", "1916"},
            {"1916-V", "MIL-STD-1916-V Sampling Plan", "4", "1916-V", "1916"},
            {"1916-IV", "MIL-STD-1916-IV Sampling Plan", "5", "1916-IV", "1916"},
            {"1916-III", "MIL-STD-1916-III Sampling Plan", "6", "1916-III", "1916"},
            {"1916-II", "MIL-STD-1916-II Sampling Plan", "7", "1916-II", "1916"},
            {"1916-I", "MIL-STD-1916-I Sampling Plan", "8", "1916-I", "1916"},
            {"1916-R", "MIL-STD-1916 Reduced Sampling Plan", "9", "1916-R", "1916"},
            {"Z14R", "ANSI/ASQC Z1.4 Reduced Sample Plan", "3", "Z14R", "Z1.4"},
            {"Z14N", "ANSI/ASQC Z1.4 Normal Sample Plan", "2", "Z14N", "Z1.4"},
            {"Z14T", "ANSI/ASQC Z1.4 Tightened Sample Plan", "1", "Z14T", "Z1.4"}
        };
                
        sb.append("INSERT INTO G_AUTO_LEVEL (AUTO_LEVEL, AUTO_LEVEL_DESC, AUTO_LEVEL_ORDER, PLAN_CODE, \n" +
                    "BUSINESS_UNIT, TIP_DEFAULT, SAMPLE_TYPE) \n" +
                    "VALUES (:AUTO_LEVEL, :AUTO_LEVEL_DESC, :AUTO_LEVEL_ORDER, :PLAN_CODE, :BUSINESS_UNIT, :TIP_DEFAULT, :SAMPLE_TYPE) ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        for(int i = 0; i < autoLevels.length; i++){
            query.setParameter("AUTO_LEVEL", autoLevels[i][0]);
            query.setParameter("AUTO_LEVEL_DESC", autoLevels[i][1]);
            query.setParameter("AUTO_LEVEL_ORDER", Long.parseLong(autoLevels[i][2]));
            query.setParameter("PLAN_CODE", autoLevels[i][3]);
            query.setParameter("BUSINESS_UNIT", businessUnit);
            query.setParameter("TIP_DEFAULT", "T");
            query.setParameter("SAMPLE_TYPE", autoLevels[i][4]);
            
            query.executeUpdate();
        }         
    }
    
    public void insertDefaultCronAgents(Session session, String businessUnit, Long agentServerPk, Connection conn, java.sql.Timestamp creationDate) throws SQLException{
        StringBuilder sb = new StringBuilder(2000);
        
        String[] agentType= 
        {"SNPROC", "EMAIL", "DPM", "AUTOSAMP", "GTCAL", "ESCALATION", "SRMNTHRSLT", "PODETAIL", "DASHBOARD", "RIROUTINGS", "APARCHIVE", "APPURGE", "SRLETTERDIST", "LaborDataSync"};
        
        sb.append("INSERT INTO G_AGENTS (BUSINESS_UNIT, SERVICE_TYPE, INTERFACE_TYPE, AGENT_TYPE) \n" +
                    "VALUES (:BUSINESS_UNIT, :SERVICE_TYPE, :INTERFACE_TYPE, :AGENT_TYPE) ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        for(int i = 0; i < agentType.length; i++){
            GAgents agentSettings = this.getAgentSettings(session, businessUnit, "CRONS", "CRONS", agentType[i]);
            if(!isNull(agentSettings)){
                continue;
            }
            query.setParameter("BUSINESS_UNIT", businessUnit);
            query.setParameter("SERVICE_TYPE", "CRONS");
            query.setParameter("INTERFACE_TYPE", "CRONS");
            query.setParameter("AGENT_TYPE", agentType[i]);

            query.executeUpdate();

            long gAgentsPk = 0L;
            long agentOptionsPk = 0L;

            agentSettings = this.getAgentSettings(session, businessUnit, "CRONS", "CRONS", agentType[i]);
            if(!isNull(agentSettings)){
                gAgentsPk = agentSettings.getAgentPk();
            }

            agentOptionsPk = this.insertAgentOptions(session, agentType[i], conn, creationDate);

            this.insertAgentStatus(session, agentServerPk, gAgentsPk, null, agentOptionsPk);
        }
    }
    
    public void insertDefaultReportAgents(Session session, String businessUnit, Long agentServerPk, Connection conn, java.sql.Timestamp creationDate) throws SQLException{
        StringBuilder sb = new StringBuilder(2000);
        
        String[] agentType= 
        {"SKIPLOT", "SRRATING", "RIWARNING"};
        
        sb.append("INSERT INTO G_AGENTS (BUSINESS_UNIT, SERVICE_TYPE, INTERFACE_TYPE, AGENT_TYPE) \n" +
                    "VALUES (:BUSINESS_UNIT, :SERVICE_TYPE, :INTERFACE_TYPE, :AGENT_TYPE) ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        for(int i = 0; i < agentType.length; i++){
            GAgents agentSettings = this.getAgentSettings(session, businessUnit, "REPORTS", "REPORTS", agentType[i]);
            if(!isNull(agentSettings)){
                continue;
            }

            query.setParameter("BUSINESS_UNIT", businessUnit);
            query.setParameter("SERVICE_TYPE", "REPORTS");
            query.setParameter("INTERFACE_TYPE", "REPORTS");
            query.setParameter("AGENT_TYPE", agentType[i]);

            query.executeUpdate();

            long gAgentsPk = 0L;
            long agentOptionsPk = 0L;

            agentSettings = this.getAgentSettings(session, businessUnit, "REPORTS", "REPORTS", agentType[i]);
            if(!isNull(agentSettings)){
                gAgentsPk = agentSettings.getAgentPk();
            }

            agentOptionsPk = this.insertAgentOptions(session, agentType[i], conn, creationDate);

            this.insertAgentStatus(session, agentServerPk, gAgentsPk, null, agentOptionsPk);
        }
        
    }
    
    public void insertDefaultDeltekInboundAgents(Session session, String businessUnit, Long agentServerPk, Connection conn, java.sql.Timestamp creationDate) throws SQLException{
        StringBuilder sb = new StringBuilder(2000);
        
        long interfaceOptionsPk = this.insertAgentOptions(session, EnumTypes.INTERFACE_TYPE.DELTEKTOQA.getValue(), conn, creationDate);
        
        String[] agentType= 
        {"Contract", "ItemMaster", "Commodity", "Department", "WorkCenter", "Vendor", "WorkOrder", "SNAssign", "POLine",
            "Receiver", "BOM", "Operation", "Routing", "Customer", "Personnel", "ASL", "POClause", "Inventory"};
        
        sb.append("INSERT INTO G_AGENTS (BUSINESS_UNIT, SERVICE_TYPE, INTERFACE_TYPE, AGENT_TYPE) \n" +
                    "VALUES (:BUSINESS_UNIT, :SERVICE_TYPE, :INTERFACE_TYPE, :AGENT_TYPE) ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        for(int i = 0; i < agentType.length; i++){
            GAgents agentSettings = this.getAgentSettings(session, businessUnit, "DELTEK", "DELTEKTOQA", agentType[i]);
            if(!isNull(agentSettings)){
                continue;
            }

            query.setParameter("BUSINESS_UNIT", businessUnit);
            query.setParameter("SERVICE_TYPE", "DELTEK");
            query.setParameter("INTERFACE_TYPE", "DELTEKTOQA");
            query.setParameter("AGENT_TYPE", agentType[i]);

            query.executeUpdate();

            long gAgentsPk = 0L;
            long agentOptionsPk = 0L;

            agentSettings = this.getAgentSettings(session, businessUnit, "DELTEK", "DELTEKTOQA", agentType[i]);
            if (!isNull(agentSettings)) {
                gAgentsPk = agentSettings.getAgentPk();
            }

            agentOptionsPk = this.insertAgentOptions(session, agentType[i], conn, creationDate);

            this.insertAgentStatus(session, agentServerPk, gAgentsPk, interfaceOptionsPk, agentOptionsPk);

        }
        
    }
    
    public void insertDefaultDeltekOutboundAgents(Session session, String businessUnit, Long agentServerPk, Connection conn, java.sql.Timestamp creationDate) throws SQLException{
        StringBuilder sb = new StringBuilder(2000);
        
        long interfaceOptionsPk = this.insertAgentOptions(session, EnumTypes.INTERFACE_TYPE.QATODELTEK.getValue(), conn, creationDate);
        
        String[] agentType= 
        {"Operation", "VendorApproval", "ReceiverOut", "ASLOut", "SNAssignOut", "MaterialTransactions"};
        
        sb.append("INSERT INTO G_AGENTS (BUSINESS_UNIT, SERVICE_TYPE, INTERFACE_TYPE, AGENT_TYPE) \n" +
                    "VALUES (:BUSINESS_UNIT, :SERVICE_TYPE, :INTERFACE_TYPE, :AGENT_TYPE) ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        for(int i = 0; i < agentType.length; i++){
            GAgents agentSettings = this.getAgentSettings(session, businessUnit, "DELTEK", "QATODELTEK", agentType[i]);
            if(!isNull(agentSettings)) {
                continue;
            }
            query.setParameter("BUSINESS_UNIT", businessUnit);
            query.setParameter("SERVICE_TYPE", "DELTEK");
            query.setParameter("INTERFACE_TYPE", "QATODELTEK");
            query.setParameter("AGENT_TYPE", agentType[i]);

            query.executeUpdate();

            long gAgentsPk = 0L;
            long agentOptionsPk = 0L;

            agentSettings = this.getAgentSettings(session, businessUnit, "DELTEK", "QATODELTEK", agentType[i]);
            if (!isNull(agentSettings)) {
                gAgentsPk = agentSettings.getAgentPk();
            }

            agentOptionsPk = this.insertAgentOptions(session, agentType[i], conn, creationDate);

            this.insertAgentStatus(session, agentServerPk, gAgentsPk, interfaceOptionsPk, agentOptionsPk);
        }  
      
    }
    
    public void insertDefaultInforInboundAgents(Session session, String businessUnit, Long agentServerPk, Connection conn, java.sql.Timestamp creationDate) throws SQLException{
        StringBuilder sb = new StringBuilder(2000);
        
        long interfaceOptionsPk = this.insertAgentOptions(session, EnumTypes.INTERFACE_TYPE.INFORTOQA.getValue(), conn, creationDate);
        
        String[] agentType= 
        {"ItemMaster", "Commodity", "Vendor", "WorkOrder", "POQualityClause", "POLine",
            "Receiver", "Project", "BOM", "Customer"};
        
        sb.append("INSERT INTO G_AGENTS (BUSINESS_UNIT, SERVICE_TYPE, INTERFACE_TYPE, AGENT_TYPE) \n" +
                    "VALUES (:BUSINESS_UNIT, :SERVICE_TYPE, :INTERFACE_TYPE, :AGENT_TYPE) ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        for(int i = 0; i < agentType.length; i++){
            GAgents agentSettings = this.getAgentSettings(session, businessUnit, "INFOR", "INFORTOQA", agentType[i]);
            if(!isNull(agentSettings)){
                continue;
            }

            query.setParameter("BUSINESS_UNIT", businessUnit);
            query.setParameter("SERVICE_TYPE", "INFOR");
            query.setParameter("INTERFACE_TYPE", "INFORTOQA");
            query.setParameter("AGENT_TYPE", agentType[i]);

            query.executeUpdate();

            long gAgentsPk = 0L;
            long agentOptionsPk = 0L;

            agentSettings = this.getAgentSettings(session, businessUnit, "INFOR", "INFORTOQA", agentType[i]);
            if(!isNull(agentSettings)){
                gAgentsPk = agentSettings.getAgentPk();
            }

            agentOptionsPk = this.insertAgentOptions(session, agentType[i], conn, creationDate);

            this.insertAgentStatus(session, agentServerPk, gAgentsPk, interfaceOptionsPk, agentOptionsPk);
        }
    }
    
    public void insertDefaultInforOutboundAgents(Session session, String businessUnit, Long agentServerPk, Connection conn, java.sql.Timestamp creationDate) throws SQLException{
        StringBuilder sb = new StringBuilder(2000);
        
        long interfaceOptionsPk = this.insertAgentOptions(session, EnumTypes.INTERFACE_TYPE.QATOINFOR.getValue(), conn, creationDate);
        
        String[] agentType= 
        {"ReceiverOut", "In-Process", "Purchase", "Certifications"};
        
        sb.append("INSERT INTO G_AGENTS (BUSINESS_UNIT, SERVICE_TYPE, INTERFACE_TYPE, AGENT_TYPE) \n" +
                    "VALUES (:BUSINESS_UNIT, :SERVICE_TYPE, :INTERFACE_TYPE, :AGENT_TYPE) ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        for(int i = 0; i < agentType.length; i++){
            GAgents agentSettings = this.getAgentSettings(session, businessUnit, "INFOR", "QATOINFOR", agentType[i]);
            if(!isNull(agentSettings)){
                continue;
            }

            query.setParameter("BUSINESS_UNIT", businessUnit);
            query.setParameter("SERVICE_TYPE", "INFOR");
            query.setParameter("INTERFACE_TYPE", "QATOINFOR");
            query.setParameter("AGENT_TYPE", agentType[i]);

            query.executeUpdate();

            long gAgentsPk = 0L;
            long agentOptionsPk = 0L;

            agentSettings = this.getAgentSettings(session, businessUnit, "INFOR", "QATOINFOR", agentType[i]);
            if(!isNull(agentSettings)){
                gAgentsPk = agentSettings.getAgentPk();
            }

            agentOptionsPk = this.insertAgentOptions(session, agentType[i], conn, creationDate);

            this.insertAgentStatus(session, agentServerPk, gAgentsPk, interfaceOptionsPk, agentOptionsPk);

        }
        
    }
    
    public void insertDefaultManugisticsValidationAgents(Session session, String businessUnit, Long agentServerPk, Connection conn, java.sql.Timestamp creationDate) throws SQLException{
        StringBuilder sb = new StringBuilder(2000);
        
        long interfaceOptionsPk = this.insertAgentOptions(session, EnumTypes.INTERFACE_TYPE.QAVALIDATION.getValue(), conn, creationDate);
        
        String[] agentType= 
        {"ItemMaster", "Vendor", "WorkOrder", "Receiver", "Project"};
        
        sb.append("INSERT INTO G_AGENTS (BUSINESS_UNIT, SERVICE_TYPE, INTERFACE_TYPE, AGENT_TYPE) \n" +
                    "VALUES (:BUSINESS_UNIT, :SERVICE_TYPE, :INTERFACE_TYPE, :AGENT_TYPE) ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        for(int i = 0; i < agentType.length; i++){
            GAgents agentSettings = this.getAgentSettings(session, businessUnit, "MANUGISTICS", "QAVALIDATION", agentType[i]);
            if(!isNull(agentSettings)){
                continue;
            }

            query.setParameter("BUSINESS_UNIT", businessUnit);
            query.setParameter("SERVICE_TYPE", "MANUGISTICS");
            query.setParameter("INTERFACE_TYPE", "QAVALIDATION");
            query.setParameter("AGENT_TYPE", agentType[i]);

            query.executeUpdate();

            long gAgentsPk = 0L;
            long agentOptionsPk = 0L;

            agentSettings = this.getAgentSettings(session, businessUnit, "MANUGISTICS", "QAVALIDATION", agentType[i]);
            if(!isNull(agentSettings)){
                gAgentsPk = agentSettings.getAgentPk();
            }

            agentOptionsPk = this.insertAgentOptions(session, agentType[i], conn, creationDate);

            this.insertAgentStatus(session, agentServerPk, gAgentsPk, interfaceOptionsPk, agentOptionsPk);
        }
        
    }
    
    public void insertDefaultManugisticsAgents(Session session, String businessUnit, Long agentServerPk, Connection conn, java.sql.Timestamp creationDate) throws SQLException{
        StringBuilder sb = new StringBuilder(2000);
        
        String[] agentType= 
        {"QAACKNOWLEDGE", "QATRANSACTION", "SRTOMANU"};
        
        sb.append("INSERT INTO G_AGENTS (BUSINESS_UNIT, SERVICE_TYPE, INTERFACE_TYPE, AGENT_TYPE) \n" +
                    "VALUES (:BUSINESS_UNIT, :SERVICE_TYPE, :INTERFACE_TYPE, :AGENT_TYPE) ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        for(int i = 0; i < agentType.length; i++){
            GAgents agentSettings = this.getAgentSettings(session, businessUnit, "MANUGISTICS", "MANUGISTICS", agentType[i]);
            if(!isNull(agentSettings)){
                continue;
            }

            query.setParameter("BUSINESS_UNIT", businessUnit);
            query.setParameter("SERVICE_TYPE", "MANUGISTICS");
            query.setParameter("INTERFACE_TYPE", "MANUGISTICS");
            query.setParameter("AGENT_TYPE", agentType[i]);

            query.executeUpdate();

            long gAgentsPk = 0L;
            long agentOptionsPk = 0L;

            agentSettings = this.getAgentSettings(session, businessUnit, "MANUGISTICS", "MANUGISTICS", agentType[i]);
            if(!isNull(agentSettings)){
                gAgentsPk = agentSettings.getAgentPk();
            }

            agentOptionsPk = this.insertAgentOptions(session, agentType[i], conn, creationDate);

            this.insertAgentStatus(session, agentServerPk, gAgentsPk, null, agentOptionsPk);
        }
        
    }
    
    public void insertDefaultMsDaxInboundAgents(Session session, String businessUnit, Long agentServerPk, Connection conn, java.sql.Timestamp creationDate) throws SQLException{
        StringBuilder sb = new StringBuilder(2000);
        
        long interfaceOptionsPk = this.insertAgentOptions(session, EnumTypes.INTERFACE_TYPE.MSDAXTOQA.getValue(), conn, creationDate);
        
        String[] agentType= 
        {"Contract", "ItemMaster", "Commodity", "Department", "Vendor", "WorkOrder", "WorkOrderPickList", "SNAssign", "POLine",
            "Receiver", "BOM", "Routing", "Customer", "Personnel", "ASL"};
        
        sb.append("INSERT INTO G_AGENTS (BUSINESS_UNIT, SERVICE_TYPE, INTERFACE_TYPE, AGENT_TYPE) \n" +
                    "VALUES (:BUSINESS_UNIT, :SERVICE_TYPE, :INTERFACE_TYPE, :AGENT_TYPE) ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        for(int i = 0; i < agentType.length; i++){
            GAgents agentSettings = this.getAgentSettings(session, businessUnit, "MSDAX", "MSDAXTOQA", agentType[i]);
            if(!isNull(agentSettings)){
                continue;
            }

            query.setParameter("BUSINESS_UNIT", businessUnit);
            query.setParameter("SERVICE_TYPE", "MSDAX");
            query.setParameter("INTERFACE_TYPE", "MSDAXTOQA");
            query.setParameter("AGENT_TYPE", agentType[i]);

            query.executeUpdate();

            long gAgentsPk = 0L;
            long agentOptionsPk = 0L;

            agentSettings = this.getAgentSettings(session, businessUnit, "MSDAX", "MSDAXTOQA", agentType[i]);
            if(!isNull(agentSettings)){
                gAgentsPk = agentSettings.getAgentPk();
            }

            agentOptionsPk = this.insertAgentOptions(session, agentType[i], conn, creationDate);

            this.insertAgentStatus(session, agentServerPk, gAgentsPk, interfaceOptionsPk, agentOptionsPk);
        }
        
    }
    
    public void insertDefaultMsDaxOutboundAgents(Session session, String businessUnit, Long agentServerPk, Connection conn, java.sql.Timestamp creationDate) throws SQLException{
        StringBuilder sb = new StringBuilder(2000);
        
        long interfaceOptionsPk = this.insertAgentOptions(session, EnumTypes.INTERFACE_TYPE.QATOMSDAX.getValue(), conn, creationDate);
        
        String[] agentType= 
        {"VendorApproval", "ReceiverOut", "ASLOut"};
        
        sb.append("INSERT INTO G_AGENTS (BUSINESS_UNIT, SERVICE_TYPE, INTERFACE_TYPE, AGENT_TYPE) \n" +
                    "VALUES (:BUSINESS_UNIT, :SERVICE_TYPE, :INTERFACE_TYPE, :AGENT_TYPE) ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        for(int i = 0; i < agentType.length; i++){
            GAgents agentSettings = this.getAgentSettings(session, businessUnit, "MSDAX", "QATOMSDAX", agentType[i]);
            if(!isNull(agentSettings)){
                continue;
            }

            query.setParameter("BUSINESS_UNIT", businessUnit);
            query.setParameter("SERVICE_TYPE", "MSDAX");
            query.setParameter("INTERFACE_TYPE", "QATOMSDAX");
            query.setParameter("AGENT_TYPE", agentType[i]);

            query.executeUpdate();

            long gAgentsPk = 0L;
            long agentOptionsPk = 0L;

            agentSettings = this.getAgentSettings(session, businessUnit, "MSDAX", "QATOMSDAX", agentType[i]);
            if(!isNull(agentSettings)){
                gAgentsPk = agentSettings.getAgentPk();
            }

            agentOptionsPk = this.insertAgentOptions(session, agentType[i], conn, creationDate);

            this.insertAgentStatus(session, agentServerPk, gAgentsPk, interfaceOptionsPk, agentOptionsPk);
        }
    }
    
    public boolean checkDefaultOracleInboundAgents(String agentType, String interfaceType)
    {
        String[] agentTypeList = 
        {"Contract", "ItemMaster", "Commodity", "Vendor", "WorkOrder", "POLine",
            "Receiver", "BOM", "Routing", "Customer", "ASL", "RepairOrder", "Inventory", "POClause"};
        
        for (String agentType1 : agentTypeList) {
            if (agentType1.equals(agentType)) {
                return true;
            }
        }
        return false;
    }
    
    public void insertDefaultOracleInboundAgents(Session session, String businessUnit, Long agentServerPk, Connection conn, java.sql.Timestamp creationDate) throws SQLException{
        StringBuilder sb = new StringBuilder(2000);
        
        long interfaceOptionsPk = this.insertAgentOptions(session, EnumTypes.INTERFACE_TYPE.ORACLETOQA.getValue(), conn, creationDate);
        
        String[] agentType= 
        {"Contract", "ItemMaster", "Commodity", "Vendor", "WorkOrder", "POLine",
            "Receiver", "BOM", "Routing", "Customer", "ASL", "RepairOrder", "Inventory", "POClause"};
        
        sb.append("INSERT INTO G_AGENTS (BUSINESS_UNIT, SERVICE_TYPE, INTERFACE_TYPE, AGENT_TYPE) \n" +
                    "VALUES (:BUSINESS_UNIT, :SERVICE_TYPE, :INTERFACE_TYPE, :AGENT_TYPE) ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        for(int i = 0; i < agentType.length; i++){
            GAgents agentSettings = this.getAgentSettings(session, businessUnit, "ORACLE", "ORACLETOQA", agentType[i]);
            if(!isNull(agentSettings)){
                continue;
            }

            query.setParameter("BUSINESS_UNIT", businessUnit);
            query.setParameter("SERVICE_TYPE", "ORACLE");
            query.setParameter("INTERFACE_TYPE", "ORACLETOQA");
            query.setParameter("AGENT_TYPE", agentType[i]);

            query.executeUpdate();

            long gAgentsPk = 0L;
            long agentOptionsPk = 0L;

            agentSettings = this.getAgentSettings(session, businessUnit, "ORACLE", "ORACLETOQA", agentType[i]);
            if(!isNull(agentSettings)){
                gAgentsPk = agentSettings.getAgentPk();
            }

            agentOptionsPk = this.insertAgentOptions(session, agentType[i], conn, creationDate);

            this.insertAgentStatus(session, agentServerPk, gAgentsPk, interfaceOptionsPk, agentOptionsPk);
        }

    }
    
    public void insertDefaultOracleOutboundAgents(Session session, String businessUnit, Long agentServerPk, Connection conn, java.sql.Timestamp creationDate) throws SQLException{
        StringBuilder sb = new StringBuilder(2000);
        
        long interfaceOptionsPk = this.insertAgentOptions(session, EnumTypes.INTERFACE_TYPE.QATOORACLE.getValue(), conn, creationDate);
        
        String[] agentType = 
        {"ReceiverOut", "ASLOut" , "MaterialTransactions", "Operation"};
        
        sb.append("INSERT INTO G_AGENTS (BUSINESS_UNIT, SERVICE_TYPE, INTERFACE_TYPE, AGENT_TYPE) \n" +
                    "VALUES (:BUSINESS_UNIT, :SERVICE_TYPE, :INTERFACE_TYPE, :AGENT_TYPE) ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        for(int i = 0; i < agentType.length; i++){
            GAgents agentSettings = this.getAgentSettings(session, businessUnit, "ORACLE", "QATOORACLE", agentType[i]);
            if(!isNull(agentSettings)){
                continue;
            }

            query.setParameter("BUSINESS_UNIT", businessUnit);
            query.setParameter("SERVICE_TYPE", "ORACLE");
            query.setParameter("INTERFACE_TYPE", "QATOORACLE");
            query.setParameter("AGENT_TYPE", agentType[i]);

            query.executeUpdate();

            long gAgentsPk = 0L;
            long agentOptionsPk = 0L;

            agentSettings = this.getAgentSettings(session, businessUnit, "ORACLE", "QATOORACLE", agentType[i]);
            if(!isNull(agentSettings)){
                gAgentsPk = agentSettings.getAgentPk();
            }

            agentOptionsPk = this.insertAgentOptions(session, agentType[i], conn, creationDate);

            this.insertAgentStatus(session, agentServerPk, gAgentsPk, interfaceOptionsPk, agentOptionsPk);
        }
        
    }

    public void insertDefaultSapInboundAgents(Session session, String businessUnit, Long agentServerPk, Connection conn, java.sql.Timestamp creationDate ) throws SQLException {
        StringBuilder sb = new StringBuilder(2000);
        long interfaceOptionsPk = this.insertAgentOptions(session, EnumTypes.INTERFACE_TYPE.SAPTOQA.getValue(), conn, creationDate);

        String[] agentType= {"Commodity", "ItemMaster", "Customer", "Vendor", "WorkOrder", "POLine",
                "Receiver", "BOM", "Routing", "RepairOrder", "Inventory", "Contract", "WorkCenter", "Personnel" };
        sb.append("INSERT INTO G_AGENTS (BUSINESS_UNIT, SERVICE_TYPE, INTERFACE_TYPE, AGENT_TYPE) \n" +
                "VALUES (:BUSINESS_UNIT, :SERVICE_TYPE, :INTERFACE_TYPE, :AGENT_TYPE) ");
        NativeQuery query = session.createNativeQuery(sb.toString());
        for(int i = 0; i < agentType.length; i++){
            GAgents agentSettings = this.getAgentSettings(session, businessUnit, "SAP", "SAPTOQA", agentType[i]);
            if(!isNull(agentSettings)){
                continue;
            }

            query.setParameter("BUSINESS_UNIT", businessUnit);
            query.setParameter("SERVICE_TYPE", "SAP");
            query.setParameter("INTERFACE_TYPE", "SAPTOQA");
            query.setParameter("AGENT_TYPE", agentType[i]);
            query.executeUpdate();
            long gAgentsPk = 0L;
            long agentOptionsPk = 0L;

            agentSettings = this.getAgentSettings(session, businessUnit, "SAP", "SAPTOQA", agentType[i]);
            if(!isNull(agentSettings)){
                gAgentsPk = agentSettings.getAgentPk();
            }

            agentOptionsPk = this.insertAgentOptions(session, agentType[i], conn, creationDate);

            this.insertAgentStatus(session, agentServerPk, gAgentsPk, interfaceOptionsPk, agentOptionsPk);
        }

    }

    public void insertDefaultSapOutboundAgents(Session session, String businessUnit, Long agentServerPk, Connection conn, java.sql.Timestamp creationDate) throws SQLException{
        StringBuilder sb = new StringBuilder(2000);

        long interfaceOptionsPk = this.insertAgentOptions(session, EnumTypes.INTERFACE_TYPE.QATOSAP.getValue(), conn, creationDate);

        String[] agentType= 
        {"ReceiverOut" , "MaterialTransactions", "Operation"};
        
        sb.append("INSERT INTO G_AGENTS (BUSINESS_UNIT, SERVICE_TYPE, INTERFACE_TYPE, AGENT_TYPE) \n" +
                    "VALUES (:BUSINESS_UNIT, :SERVICE_TYPE, :INTERFACE_TYPE, :AGENT_TYPE) ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        for(int i = 0; i < agentType.length; i++){
            GAgents agentSettings = this.getAgentSettings(session, businessUnit, "SAP", "QATOSAP", agentType[i]);
            if(!isNull(agentSettings)){
                continue;
            }

            query.setParameter("BUSINESS_UNIT", businessUnit);
            query.setParameter("SERVICE_TYPE", "SAP");
            query.setParameter("INTERFACE_TYPE", "QATOSAP");
            query.setParameter("AGENT_TYPE", agentType[i]);

            query.executeUpdate();

            long gAgentsPk = 0L;
            long agentOptionsPk = 0L;

            agentSettings = this.getAgentSettings(session, businessUnit, "SAP", "QATOSAP", agentType[i]);
            if(!isNull(agentSettings)){
                gAgentsPk = agentSettings.getAgentPk();
            }

            agentOptionsPk = this.insertAgentOptions(session, agentType[i], conn, creationDate);

            this.insertAgentStatus(session, agentServerPk, gAgentsPk, interfaceOptionsPk, agentOptionsPk);
        }
        
    }

    public void insertDefaultD365InboundAgents(Session session, String businessUnit, Long agentServerPk, Connection conn, java.sql.Timestamp creationDate ) throws SQLException {
        StringBuilder sb = new StringBuilder(2000);
        long interfaceOptionsPk = this.insertAgentOptions(session, EnumTypes.INTERFACE_TYPE.D365TOQA.getValue(), conn, creationDate);

        String[] agentType= {"ItemMaster", "Vendor", "WorkOrder", "POLine",
                "Receiver", "ReceiverStock", "BOM", "Routing", "RepairOrder", "Contract", "WorkCenter", "Personnel", "Operation" };
        sb.append("INSERT INTO G_AGENTS (BUSINESS_UNIT, SERVICE_TYPE, INTERFACE_TYPE, AGENT_TYPE) \n" +
                "VALUES (:BUSINESS_UNIT, :SERVICE_TYPE, :INTERFACE_TYPE, :AGENT_TYPE) ");
        NativeQuery query = session.createNativeQuery(sb.toString());
        for(int i = 0; i < agentType.length; i++){
            GAgents agentSettings = this.getAgentSettings(session, businessUnit, "D365", "D365TOQA", agentType[i]);
            if(!isNull(agentSettings)){
                continue;
            }

            query.setParameter("BUSINESS_UNIT", businessUnit);
            query.setParameter("SERVICE_TYPE", "D365");
            query.setParameter("INTERFACE_TYPE", "D365TOQA");
            query.setParameter("AGENT_TYPE", agentType[i]);
            query.executeUpdate();
            long gAgentsPk = 0L;
            long agentOptionsPk = 0L;

            agentSettings = this.getAgentSettings(session, businessUnit, "D365", "D365TOQA", agentType[i]);
            if(!isNull(agentSettings)){
                gAgentsPk = agentSettings.getAgentPk();
            }

            agentOptionsPk = this.insertAgentOptions(session, agentType[i], conn, creationDate);

            this.insertAgentStatus(session, agentServerPk, gAgentsPk, interfaceOptionsPk, agentOptionsPk);
        }

    }

    public void insertDefaultD365OutboundAgents(Session session, String businessUnit, Long agentServerPk, Connection conn, java.sql.Timestamp creationDate) throws SQLException{
        StringBuilder sb = new StringBuilder(2000);

        long interfaceOptionsPk = this.insertAgentOptions(session, EnumTypes.INTERFACE_TYPE.QATOD365.getValue(), conn, creationDate);

        String[] agentType=
                {"ReceiverOut", "Operation"};

        sb.append("INSERT INTO G_AGENTS (BUSINESS_UNIT, SERVICE_TYPE, INTERFACE_TYPE, AGENT_TYPE) \n" +
                "VALUES (:BUSINESS_UNIT, :SERVICE_TYPE, :INTERFACE_TYPE, :AGENT_TYPE) ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        for(int i = 0; i < agentType.length; i++){
            GAgents agentSettings = this.getAgentSettings(session, businessUnit, "D365", "QATOD365", agentType[i]);
            if(!isNull(agentSettings)){
                continue;
            }

            query.setParameter("BUSINESS_UNIT", businessUnit);
            query.setParameter("SERVICE_TYPE", "D365");
            query.setParameter("INTERFACE_TYPE", "QATOD365");
            query.setParameter("AGENT_TYPE", agentType[i]);

            query.executeUpdate();

            long gAgentsPk = 0L;
            long agentOptionsPk = 0L;

            agentSettings = this.getAgentSettings(session, businessUnit, "D365", "QATOD365", agentType[i]);
            if(!isNull(agentSettings)){
                gAgentsPk = agentSettings.getAgentPk();
            }

            agentOptionsPk = this.insertAgentOptions(session, agentType[i], conn, creationDate);

            this.insertAgentStatus(session, agentServerPk, gAgentsPk, interfaceOptionsPk, agentOptionsPk);
        }

    }

    public void insertDefaultTipQaInboundAgents(Session session, String businessUnit, Long agentServerPk, Connection conn, java.sql.Timestamp creationDate) throws SQLException{
        StringBuilder sb = new StringBuilder(2000);
        
        long interfaceOptionsPk = this.insertAgentOptions(session, EnumTypes.INTERFACE_TYPE.HOSTTOQA.getValue(), conn, creationDate);
        
        String[] agentType= 
        {"Contract", "ItemMaster", "Commodity", "Department", "Vendor", "WorkOrder", "POLine",
            "Receiver", "ReceiverStock", "SNConfig", "Routing", "Customer", "NC", "Gage",
            "GtCalibration", "Personnel", "SpecificCriteria", "POClause", "BOM", "Inventory", "WorkCenter", "ASL"};
        
        sb.append("INSERT INTO G_AGENTS (BUSINESS_UNIT, SERVICE_TYPE, INTERFACE_TYPE, AGENT_TYPE) \n" +
                    "VALUES (:BUSINESS_UNIT, :SERVICE_TYPE, :INTERFACE_TYPE, :AGENT_TYPE) ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        for(int i = 0; i < agentType.length; i++){
            GAgents agentSettings = this.getAgentSettings(session, businessUnit, "TIPQA", "HOSTTOQA", agentType[i]);
            if(!isNull(agentSettings)){
                continue;
            }

            query.setParameter("BUSINESS_UNIT", businessUnit);
            query.setParameter("SERVICE_TYPE", "TIPQA");
            query.setParameter("INTERFACE_TYPE", "HOSTTOQA");
            query.setParameter("AGENT_TYPE", agentType[i]);

            query.executeUpdate();

            long gAgentsPk = 0L;
            long agentOptionsPk = 0L;

            agentSettings = this.getAgentSettings(session, businessUnit, "TIPQA", "HOSTTOQA", agentType[i]);
            if(!isNull(agentSettings)){
                gAgentsPk = agentSettings.getAgentPk();
            }

            agentOptionsPk = this.insertAgentOptions(session, agentType[i], conn, creationDate);

            this.insertAgentStatus(session, agentServerPk, gAgentsPk, interfaceOptionsPk, agentOptionsPk);
        }
        
    }
    
    private GAgents getAgentSettings(Session session, String businessUnit, String serviceType, String interfaceType, String agentType){
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT G_AGENTS.* FROM G_AGENTS WHERE BUSINESS_UNIT = :businessUnit AND SERVICE_TYPE = :serviceType \n" +
                    "AND INTERFACE_TYPE = :interfaceType and AGENT_TYPE = :agentType");          
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("serviceType", serviceType);
        query.setParameter("interfaceType", interfaceType);
        query.setParameter("agentType", agentType);
        query.addEntity(GAgents.class);
        GAgents result = (GAgents) query.uniqueResult();
        return result;
    }
    
    private GAgentServers getAgentServer(Session session, String serverName){
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT G_AGENT_SERVERS.* FROM G_AGENT_SERVERS WHERE AGENT_SERVER = :serverName ");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("serverName", serverName);
        query.addEntity(GAgentServers.class);
        GAgentServers result = (GAgentServers) query.uniqueResult();
        return result;
    }
    
    public long insertAgentServer(Session session, String serverName) throws SQLException{
        StringBuilder sb = new StringBuilder(2000);
        
        String fromClause = "";
        
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            fromClause = "from dual";
        }
        
        sb.append(" INSERT INTO G_AGENT_SERVERS (AGENT_SERVER) Select :serverName \n " + fromClause +
                    " WHERE NOT EXISTS (SELECT AGENT_SERVER FROM G_AGENT_SERVERS WHERE AGENT_SERVER = :serverName) ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("serverName", serverName);
        query.executeUpdate();
        
        GAgentServers gAgentServer = this.getAgentServer(session,serverName);
        if(!isNull(gAgentServer)){
            return gAgentServer.getAgentServersPk();
        }
        else{
            return 0;
        }
    }
    
    public void insertAgentStatus(Session session, Long agentServerPk, Long agentPk, Long interfaceOptionsPk, Long agentOptionsPk) throws SQLException{
        StringBuilder sb = new StringBuilder(2000);
        
        if(isNull(interfaceOptionsPk) || interfaceOptionsPk.longValue() == 0){
            sb.append("INSERT INTO G_AGENT_STATUS (AGENT_PK, AGENT_STATUS, AGENT_OPTIONS_PK) \n" +
                        " VALUES (:AGENT_PK, :AGENT_STATUS, :AGENT_OPTIONS_PK)");
        } else {
            sb.append("INSERT INTO G_AGENT_STATUS (AGENT_PK, AGENT_STATUS, INTERFACE_OPTIONS_PK, AGENT_OPTIONS_PK) \n" +
                        " VALUES (:AGENT_PK, :AGENT_STATUS, :INTERFACE_OPTIONS_PK, :AGENT_OPTIONS_PK)");
        }

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("AGENT_PK", agentPk);
        query.setParameter("AGENT_STATUS", EnumTypes.BACKGROUND_AGENT_STATUS.STOPPED.getValue());
        if(!isNull(interfaceOptionsPk) && interfaceOptionsPk.longValue() != 0){
            query.setParameter("INTERFACE_OPTIONS_PK", interfaceOptionsPk);
        }
        query.setParameter("AGENT_OPTIONS_PK", agentOptionsPk);
        query.executeUpdate();        
    }

    public static String getAgentOptions(String agentName){

        String agentOptions = "";
        switch (agentName.toLowerCase()){
            case "aparchive":
                agentOptions = "{\"TAPArchiveOptions.Data\":{\"ArchiveProfileName\":\"\",\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"\",\"ErrorLoggingName\":\"\"}}";
                break;
            case "appurge":
                agentOptions = "{\"TAPArchivePurgeOptions.Data\":{\"ArchiveProfileName\":\"\",\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"\",\"ErrorLoggingName\":\"\"}}";
                break;
            case "autosamp":
                agentOptions = "{\"TAutoSampOptions.Data\":{\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"\",\"ErrorLoggingName\":\"\"}}";
                break;
            case "dashboard":
                agentOptions = "{\"TDashboardOptions.Data\":{\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"\",\"ErrorLoggingName\":\"\"}}";
                break;
            case "dpm":
                agentOptions = "{\"TDPMOptions.Data\":{\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"\",\"ErrorLoggingName\":\"\"}}";
                break;
            case "email":
                agentOptions = "{\"TEmailOptions.Data\":{\"SMTPServer\":\"\",\"SMTPPort\":0,\"SMTPUserName\":\"\",\"SMTPPwd\":\"\",\"SMTPUserAuth\":false,\"SMTPUseTLS\":false,\"SMTPEmailPurgeDays\":0,\"SMTPEmailAttachUnZip\":false,\"SMTPIncludeHttpEmailLink\":false,\"SMTPHttpEmailOverrideServer\":\"\",\"AC\":{\"SMTPFrom\":\"\",\"SMTPReplyTo\":\"\",\"SMTPSubject\":\"\",\"SMTPCarbonCopy\":\"\",\"SMTPHeaderMsg\":\"\",\"SMTPFooterMsg\":\"\"},\"AM\":{\"SMTPFrom\":\"\",\"SMTPReplyTo\":\"\",\"SMTPSubject\":\"\",\"SMTPCarbonCopy\":\"\",\"SMTPHeaderMsg\":\"\",\"SMTPFooterMsg\":\"\"},\"CA\":{\"SMTPFrom\":\"\",\"SMTPReplyTo\":\"\",\"SMTPSubject\":\"\",\"SMTPCarbonCopy\":\"\",\"SMTPHeaderMsg\":\"\",\"SMTPFooterMsg\":\"\"},\"CH\":{\"SMTPFrom\":\"\",\"SMTPReplyTo\":\"\",\"SMTPSubject\":\"\",\"SMTPCarbonCopy\":\"\",\"SMTPHeaderMsg\":\"\",\"SMTPFooterMsg\":\"\"},\"DM\":{\"SMTPFrom\":\"\",\"SMTPReplyTo\":\"\",\"SMTPSubject\":\"\",\"SMTPCarbonCopy\":\"\",\"SMTPHeaderMsg\":\"\",\"SMTPFooterMsg\":\"\"},\"GT\":{\"SMTPFrom\":\"\",\"SMTPReplyTo\":\"\",\"SMTPSubject\":\"\",\"SMTPCarbonCopy\":\"\",\"SMTPHeaderMsg\":\"\",\"SMTPFooterMsg\":\"\"},\"IP\":{\"SMTPFrom\":\"\",\"SMTPReplyTo\":\"\",\"SMTPSubject\":\"\",\"SMTPCarbonCopy\":\"\",\"SMTPHeaderMsg\":\"\",\"SMTPFooterMsg\":\"\"},\"NC\":{\"SMTPFrom\":\"\",\"SMTPReplyTo\":\"\",\"SMTPSubject\":\"\",\"SMTPCarbonCopy\":\"\",\"SMTPHeaderMsg\":\"\",\"SMTPFooterMsg\":\"\"},\"RI\":{\"SMTPFrom\":\"\",\"SMTPReplyTo\":\"\",\"SMTPSubject\":\"\",\"SMTPCarbonCopy\":\"\",\"SMTPHeaderMsg\":\"\",\"SMTPFooterMsg\":\"\"},\"RIWarn\":{\"SMTPFrom\":\"\",\"SMTPReplyTo\":\"\",\"SMTPSubject\":\"\",\"SMTPCarbonCopy\":\"\",\"SMTPHeaderMsg\":\"\",\"SMTPFooterMsg\":\"\"},\"SN\":{\"SMTPFrom\":\"\",\"SMTPReplyTo\":\"\",\"SMTPSubject\":\"\",\"SMTPCarbonCopy\":\"\",\"SMTPHeaderMsg\":\"\",\"SMTPFooterMsg\":\"\"},\"SPR\":{\"SMTPFrom\":\"\",\"SMTPReplyTo\":\"\",\"SMTPSubject\":\"\",\"SMTPCarbonCopy\":\"\",\"SMTPHeaderMsg\":\"\",\"SMTPFooterMsg\":\"\"},\"SR\":{\"SMTPFrom\":\"\",\"SMTPReplyTo\":\"\",\"SMTPSubject\":\"\",\"SMTPCarbonCopy\":\"\",\"SMTPHeaderMsg\":\"\",\"SMTPFooterMsg\":\"\"},\"SRWarn\":{\"SMTPFrom\":\"\",\"SMTPReplyTo\":\"\",\"SMTPSubject\":\"\",\"SMTPCarbonCopy\":\"\",\"SMTPHeaderMsg\":\"\",\"SMTPFooterMsg\":\"\"},\"TM\":{\"SMTPFrom\":\"\",\"SMTPReplyTo\":\"\",\"SMTPSubject\":\"\",\"SMTPCarbonCopy\":\"\",\"SMTPHeaderMsg\":\"\",\"SMTPFooterMsg\":\"\"},\"DASHBOARD\":{\"SMTPFrom\":\"\",\"SMTPReplyTo\":\"\",\"SMTPSubject\":\"\",\"SMTPCarbonCopy\":\"\",\"SMTPHeaderMsg\":\"\",\"SMTPFooterMsg\":\"\"},\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"\",\"ErrorLoggingName\":\"\"}}";
                break;
            case "escalation":
                agentOptions = "{\"TEscalationOptions.Data\":{\"SendCC\":false,\"IncludeAutoAssignee\":false,\"IncludeAutoCCList\":false,\"IncludeAntiFool\":false,\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"\",\"ErrorLoggingName\":\"\"}}";
                break;
            case "gtcal":
                agentOptions = "{\"TGTCalOptions.Data\":{\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"\",\"ErrorLoggingName\":\"\"}}";
                break;
            case "podetail":
                agentOptions = "{\"TPODetailOptions.Data\":{\"ReprocessRouteCode\":false,\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"\",\"ErrorLoggingName\":\"\"}}";
                break;
            case "riroutings":
                agentOptions = "{\"TRIRoutingsOptions.Data\":{\"HostProfileName\":\"\",\"TableName\":\"\",\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"\",\"ErrorLoggingName\":\"\"}}";
                break;
            case "snproc":
                agentOptions = "{\"TSNProcOptions.Data\":{\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"\",\"ErrorLoggingName\":\"\"}}";
                break;
            case "riwarning":
                agentOptions = "{\"TRIWarningOptions.Data\":{\"EmailRecipient\":\"\",\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"\",\"ErrorLoggingName\":\"\"}}";
                break;
            case "srletterdist":
                agentOptions = "{\"TSRLetterDistOptions.Data\":{\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"\",\"ErrorLoggingName\":\"\",\"NoOfDaysToPurgeLog\":\"\",\"NoOfDaysToPurgeSuccRec\":\"\",\"EnableAutomateEmail\":\"\"}}";
                break;
            case "srmnthrslt":
                agentOptions = "{\"TSRMnthRsltOptions.Data\":{\"CalcTypeSet\":\"[]\",\"SupplierNum\":\"\",\"PartNum\":\"\",\"CommCode\":\"\",\"PrintGrp\":\"\",\"MM\":\"\",\"YYYY\":\"\",\"EndMM\":\"\",\"EndYYYY\":\"\",\"RatingType\":\"ALL\",\"DateGreater\":\"1899-12-30\",\"DateLess\":\"1899-12-30\",\"MonthBtns\":\"trbPrevious\",\"WhatIf\":false,\"SRCategory\":\"\",\"SRCategory_Partnbr\":\"\",\"SRCategory_CommRef\":\"\",\"SiteLevelRating\":false,\"SiteCode\":\"\",\"IncludeChildSuppliers\":false,\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"\",\"ErrorLoggingName\":\"\"}}";
                break;
            case "srrating":
                agentOptions = "{\"TSRRatingOptions.Data\":{\"MonthBtns\":\"trbPrevious\",\"PrevMM\":\"\",\"MM\":\"\",\"PrevYYYY\":\"\",\"YYYY\":\"\",\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"\",\"ErrorLoggingName\":\"\"}}";
                break;
            case "qaacknowledge":
                agentOptions = "{\"TQAAcknowledgeOptions.Data\":{\"ProcessName\":\"\",\"TableName\":\"\",\"OverwriteSettings\":[],\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"\",\"ErrorLoggingName\":\"\"}}";
                break;
            case "qavalidation":
                agentOptions = "{\"TQAValidationOptions.Data\":{\"ProcessName\":\"\",\"TableName\":\"\",\"OverwriteSettings\":[],\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"\",\"ErrorLoggingName\":\"\"}}";
                break;
            case "qatransaction":
                agentOptions = "{\"TQATransactionOptions.Data\":{\"ProcessName\":\"\",\"TableName\":\"\",\"OverwriteSettings\":[],\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"\",\"ErrorLoggingName\":\"\"}}";
                break;
            case "infortoqa":
                agentOptions = "{\"TInforToQAOptions.Data\":{\"HostProfileName\":\"\",\"CompanyID\":\"\",\"DbLinkName\":\"\",\"SubsitutePartNumber\":\"\",\"ActivateWorkOrderSNAssign\":false,\"OverwriteSettings\":[],\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"\",\"ErrorLoggingName\":\"\"}}";
                break;
            case "qatoinfor":
                agentOptions = "{\"TQAToInforOptions.Data\":{\"HostProfileName\":\"\",\"CompanyID\":\"\",\"DbLinkName\":\"\",\"SubsitutePartNumber\":\"\",\"ActivateWorkOrderSNAssign\":false,\"OverwriteSettings\":[],\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"\",\"ErrorLoggingName\":\"\"}}";
                break;
            case "deltektoqa":
                agentOptions = "{\"TDeltekToQAOptions.Data\":{\"AllowOrgIdFilteringProject\":true,\"AllowOrgIdFilteringWorkCenter\":true,\"StartDate\":\"\",\"RevisionControl\":false,\"UnitOfMeasureControl\":false,\"SiteCodeUFR\":\"\",\"SubstitutePartNumber\":\"\",\"POLineTypes\":\"\",\"ActivateWorkOrderSNAssign\":false,\"ActivateWOCustomer\":false,\"ActivateWORouting\":false,\"ActivateWOBOM\":false,\"ActivateWorkOrderPickList\":false,\"ActivateWOClsCmpUpdate\":false,\"Organizations\":[],\"NLCharsForOrgFilter\":0,\"Warehouses\":[],\"ActivateLoginCP\":false,\"ActivateCPADMIN\":false,\"ActivateSecurityGroup\":false,\"LoginIDLength\":0,\"HostProfileName\":\"\",\"CompanyID\":\"\",\"OverwriteSettings\":[],\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"\",\"ErrorLoggingName\":\"\"}}";
                break;
            case "qatodeltek":
                agentOptions = "{\"TQAToDeltekOptions.Data\":{\"WebServiceURL\":\"\",\"WSTokenUsername\":\"\",\"WSTokenPassword\":\"\",\"WSTokenType\":\"\",\"DeltekSystem\":\"\",\"OrderPmtDispCode\":\"\",\"DefaultPIDForAutoRI\":\"\",\"HostProfileName\":\"\",\"CompanyID\":\"\",\"OverwriteSettings\":[],\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"\",\"ErrorLoggingName\":\"\"}}";
                break;
            case "msdaxtoqa":
                agentOptions = "{\"TMSDAXToQAOptions.Data\":{\"StartDate\":\"\",\"PurgeIntTables\":false,\"NoOfDaysToPurge\":0,\"HostProfileName\":\"\",\"CompanyID\":\"\",\"OverwriteSettings\":[],\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"\",\"ErrorLoggingName\":\"\"}}";
                break;
            case "qatomsdax":
                agentOptions = "{\"TQAToMSDAXOptions.Data\":{\"HostProfileName\":\"\",\"CompanyID\":\"\",\"OverwriteSettings\":[],\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"\",\"ErrorLoggingName\":\"\"}}";
                break;
            case "oracletoqa":
                agentOptions = "{\"TOracleToQAOptions.Data\":{\"Project\":\"\",\"ParentBU\":\"\",\"StartDate\":\"\",\"ProjTblName\":\"\",\"CustSitePhoneType\":\"\",\"CustSiteFaxType\":\"\",\"CustSiteContactPhoneType\":\"\",\"CustSiteContactFaxType\":\"\",\"PrefixReceiver\":false,\"AttachmentCategories\":\"\",\"AttachmentTitleFilter\":\"\",\"SubstitutePartNumber\":\"\",\"RepairTypes\":\"\",\"RepairOrderStartDate\":\"\",\"ExplodeBOM\":false,\"SNAssignFrom\":0,\"SNAssignTransTypeList\":[],\"ActivateWorkOrderPickList\":false,\"ActivateWOBOM\":false,\"ActivateWORouting\":false,\"ActivateAttachments\":false,\"AttachmentUsageType\":\"\",\"AttachmentOrganization\":\"\",\"ActivateReceiverDistributions\":false,\"ActivateRISerials\":false,\"ActivateReceiverInternal\":false,\"EmbeddedSNAssign\":false,\"ActivateWOCustomer\":false,\"MasterItemOrganization\":\"\",\"HostProfileName\":\"\",\"CommCode\":\"\",\"OrganizationID\":\"\",\"CombineReceivers\":false,\"OverwriteSettings\":[],\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"\",\"ErrorLoggingName\":\"\"}}";
                break;
            case "qatooracle":
                agentOptions = "{\"TQAToOracleOptions.Data\":{ \"TransactionOwner\":null,\"TransactionOption\":0,\"HostProfileName\":\"\",\"CommCode\":\"\",\"OrganizationID\":\"\",\"CombineReceivers\":false,\"OverwriteSettings\":[],\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"\",\"ErrorLoggingName\":\"\"}}";
                break;
            case "saptoqa":
            case "qatosap":
                agentOptions = "{\"TSAPOptions.Data\": {}}";
                break;
            case "d365toqa":
                agentOptions = "{\"TD365ToQAOptions.Data\" :{\"OverwriteSettings\":[],\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"\",\"ErrorLoggingName\":\"\"}}";
                break;
            case "qatod365":
                agentOptions = "{\"TQAToD365Options.Data\" :{\"OverwriteSettings\":[],\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"\",\"ErrorLoggingName\":\"\"}}";
                break;
            case "skiplot":
                agentOptions = "{\"TSkipLotOptions.Data\":{\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"\",\"ErrorLoggingName\":\"\"}}";
                break;
            case "srtomanu":
                agentOptions = "{\"TSRToManuOptions.Data\":{\"FTPSettings\":{\"PerformFTP\":false,\"FileName\":\"\",\"LocalPath\":\"\",\"FTPServer\":\"\",\"ServerDirectory\":\"\",\"FTPUserName\":\"\",\"FTPPwd\":\"\"},\"ProcessName\":\"\",\"TableName\":\"\",\"OverwriteSettings\":[],\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"\",\"ErrorLoggingName\":\"\"}}";
                break;
            case "hosttoqa":
                agentOptions = "{\"THostToQAOptions.Data\":{\"CreateMatchingOperation\":false,\"ActivateWorkOrderSNAssign\":false,\"NoOfDaysToPurge\":0,\"ActivateWOPickList\":false,\"ActivateWOBOM\":false,\"ActivateWORouting\":false,\"OverwriteSettings\":[],\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"\",\"ErrorLoggingName\":\"\"}}";
                break;
            case "crons":
            case "reports":
                agentOptions = null;
                break;
            case "labordatasync":
                agentOptions = "{\"TLaborDataSyncOptions.Data\":{\"Username\":\"\",\"Password\":\"\",\"ApiUrl\":\"\",\"ApiKey\":\"\",\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"\",\"ErrorLoggingName\":\"\", \"autoCleanupThreshold\": \"24\"}}";
                break;
            default:
                agentOptions = "{\"TInterfaceAgentOptions.Data\":{\"OverwriteSettings\":[],\"ScheduleInterval\":\"\",\"ScheduleType\":\"\",\"LogFileSize\":1,\"AdminLoginId\":\"\",\"ErrorLoggingName\":\"\"}}";
                break;
        }

        return agentOptions;
    }
    
    public long insertAgentOptions(Session session, String agentName, Connection conn, java.sql.Timestamp creationDate) throws SQLException{
        StringBuilder sb = new StringBuilder(2000);
        
        String agentOptions = getAgentOptions(agentName);

        long agentOptionsPk = 0L;
        
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            sb.append("BEGIN INSERT INTO G_AGENT_OPTIONS (AGENT_OPTIONS, REVISED_BY, DATE_REVISED) \n" +
                        "VALUES (:AGENT_OPTIONS, :REVISED_BY, :DATE_REVISED) returning AGENT_OPTIONS_PK into :AGENT_OPTIONS_PK; END;");
            CallableStatement cs = conn.prepareCall(sb.toString());
            cs.setString("AGENT_OPTIONS", agentOptions);
            cs.setString("REVISED_BY", "system");
            cs.setTimestamp("DATE_REVISED", creationDate);
            cs.registerOutParameter("AGENT_OPTIONS_PK", 2); // OracleTypes.NUMBER
            cs.execute();
            agentOptionsPk = cs.getLong("AGENT_OPTIONS_PK");
        } else {
            sb.append("INSERT INTO G_AGENT_OPTIONS (AGENT_OPTIONS, REVISED_BY, DATE_REVISED) VALUES (?, ?, ?) \n");
            PreparedStatement ps = conn.prepareStatement(sb.toString(), Statement.RETURN_GENERATED_KEYS);
            ps.setString(1, agentOptions);
            ps.setString(2, "system");
            ps.setTimestamp(3, creationDate);
                
            ps.executeUpdate();
                
            ResultSet generatedKeys = ps.getGeneratedKeys();
            if (generatedKeys.next()){
                agentOptionsPk = generatedKeys.getLong(1);
            }
        }
                      
        return agentOptionsPk;
    }
    
    public void insertDefaultTmSetup(Session session, String businessUnit, String loginId) throws SQLException{
        StringBuilder sb = new StringBuilder(2000);
        sb.append("  INSERT INTO TM_SETUP (TMSETUP_SN,   \n" +
                "    BUSINESS_UNIT, REQUIRE_TEST_SCORE, REQUIRE_DATE_TESTED, REQUIRE_TEST_RESULT,       \n" +
                "    ESC_SENT_TO, REVISION_DATE, REVISED_BY, ATTACHMENT_GRP,       \n" +
                "    DEPT_VALIDATE, WORK_CENTER_VALIDATE, JOB_CODE_VALIDATE,        \n" +
                "    LOCATION_VALIDATE, SUPERVISOR_VALIDATE, PERSONNEL_TYPE_VALIDATE,        \n" +
                "    PERSONNEL_CLASS_VALIDATE, TRAINING_TYPE_VALIDATE, WORK_SHIFT_VALIDATE,       \n" +
                "    TRAINING_METHOD_VALIDATE, ROOM_SETUP_VALIDATE, SURVEY_FREQ_VALIDATE,       \n" +
                "    ABSENCE_NOTIFICATION_TO, SKILL_CLASS_VALIDATE)  \n" +
                "    values ( :TMSETUP_SN,        \n" +
                "    :BUSINESS_UNIT, :REQUIRE_TEST_SCORE, :REQUIRE_DATE_TESTED, :REQUIRE_TEST_RESULT,       \n" +
                "    :ESC_SENT_TO, :REVISION_DATE, :REVISED_BY, :ATTACHMENT_GRP,       \n" +
                "    :DEPT_VALIDATE, :WORK_CENTER_VALIDATE, :JOB_CODE_VALIDATE,      \n" +
                "    :LOCATION_VALIDATE, :SUPERVISOR_VALIDATE, :PERSONNEL_TYPE_VALIDATE,       \n" +
                "    :PERSONNEL_CLASS_VALIDATE, :TRAINING_TYPE_VALIDATE, :WORK_SHIFT_VALIDATE,       \n" +
                "    :TRAINING_METHOD_VALIDATE, :ROOM_SETUP_VALIDATE, :SURVEY_FREQ_VALIDATE,      \n" +
                "    :ABSENCE_NOTIFICATION_TO, :SKILL_CLASS_VALIDATE ) ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("TMSETUP_SN", 1L);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("REQUIRE_TEST_SCORE", "N");
        query.setParameter("REQUIRE_DATE_TESTED", "N");
        query.setParameter("REQUIRE_TEST_RESULT", "N");
        query.setParameter("ESC_SENT_TO", "B");
        query.setParameter("REVISION_DATE", dateUtils.getCurrentUTCDate());
        query.setParameter("REVISED_BY", loginId);
        query.setParameter("ATTACHMENT_GRP", 0L);
        query.setParameter("DEPT_VALIDATE", "O");
        query.setParameter("WORK_CENTER_VALIDATE", "O");
        query.setParameter("JOB_CODE_VALIDATE", "O");
        query.setParameter("LOCATION_VALIDATE", "O");
        query.setParameter("SUPERVISOR_VALIDATE", "O");
        query.setParameter("PERSONNEL_TYPE_VALIDATE", "O");
        query.setParameter("PERSONNEL_CLASS_VALIDATE", "O");
        query.setParameter("TRAINING_TYPE_VALIDATE", "O");
        query.setParameter("WORK_SHIFT_VALIDATE", "O");
        query.setParameter("TRAINING_METHOD_VALIDATE", "O");
        query.setParameter("ROOM_SETUP_VALIDATE", "O");
        query.setParameter("SURVEY_FREQ_VALIDATE", "O");
        query.setParameter("ABSENCE_NOTIFICATION_TO", "B");
        query.setParameter("SKILL_CLASS_VALIDATE", "O");
        query.executeUpdate();
    }

    public void insertLegacyPopupData(Session session, String fromBusinessUnit, String toBusinessUnit) throws SQLException{
        StringBuilder sb = new StringBuilder(2000);
        /** G DLL CODE TYPES */
        sb.append(" INSERT INTO G_DLL_CODETYPES  (CODETYPE_SN, CODE_NAME, CODE_LENGTH, DESC_LENGTH, BUSINESS_UNIT) \n" +
                " SELECT CODETYPE_SN, CODE_NAME, CODE_LENGTH, DESC_LENGTH,  :TO_BU \n" +
                "FROM G_DLL_CODETYPES WHERE BUSINESS_UNIT = :FROM_BU \n");

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("TO_BU", toBusinessUnit);
        query.setParameter("FROM_BU", fromBusinessUnit);
        query.executeUpdate();

        /** G_DLL_FORMCODE_REL */
        sb = new StringBuilder(" INSERT INTO G_DLL_FORMCODE_REL (DLL_FORM_SN, CODETYPE_SN, BUSINESS_UNIT) SELECT DLL_FORM_SN, CODETYPE_SN, :TO_BU \n" +
                "FROM G_DLL_FORMCODE_REL WHERE BUSINESS_UNIT = :FROM_BU ");
        query = session.createNativeQuery(sb.toString());
        query.setParameter("TO_BU", toBusinessUnit);
        query.setParameter("FROM_BU", fromBusinessUnit);
        query.executeUpdate();

        /** G_DLL_FORMS */
        sb = new StringBuilder("INSERT INTO G_DLL_FORMS ( DLL_FORM_SN, DLL_TYPE, DLL_NAME, MODULE, FORM_TYPE, FORM_ID, FORM_DESC, R_STATUS, WHO_MODIFIED, \n" +
                "DATE_MODIFIED, APPLIES_TO_IDN, APPLIES_TO_DIS, APPLIES_TO_WCA, APPLIES_TO_WPD, APPLIES_TO_WD, APPLIES_TO_WCL, \n" +
                "APPLIES_TO_PUR, APPLIES_TO_FLW, BUSINESS_UNIT, APPLIES_TO_EVAL, APPLIES_TO_COMP, ALLOW_NESTED_CODES ) \n" +
                "SELECT DLL_FORM_SN, DLL_TYPE, DLL_NAME, MODULE, FORM_TYPE, FORM_ID, FORM_DESC, R_STATUS, WHO_MODIFIED, \n" +
                ":DATE_MODIFIED, APPLIES_TO_IDN, APPLIES_TO_DIS, APPLIES_TO_WCA, APPLIES_TO_WPD, APPLIES_TO_WD, APPLIES_TO_WCL, \n" +
                "APPLIES_TO_PUR, APPLIES_TO_FLW, :TO_BU, APPLIES_TO_EVAL, APPLIES_TO_COMP, ALLOW_NESTED_CODES FROM G_DLL_FORMS \n" +
                "WHERE BUSINESS_UNIT = :FROM_BU");

        query = session.createNativeQuery(sb.toString());
        query.setParameter("TO_BU", toBusinessUnit);
        query.setParameter("FROM_BU", fromBusinessUnit);
        query.setParameter("DATE_MODIFIED", dateUtils.getCurrentUTCDate());
        query.executeUpdate();
    }

    public void insertDefaultOperationCodes(Session session, String businessUnit){
        List<GOperation> defaultOperationCodes = new ArrayList<>();
        defaultOperationCodes.add(new GOperation("ASBLT", "As-Built Configuration", 1L, "", "T", "F", "F", "F", null, "F", "F", 0L, "No Pop Up", "T", "F", "F", "F", businessUnit, "N", "F", "F", "T", "F", "F", "T", "A"));
        defaultOperationCodes.add(new GOperation("ASDLVD", "As-Delivered Configuration", 1L, "", "T", "F", "F", "F", null, "F", "F", 0L, "No Pop Up", "T", "F", "F", "F", businessUnit, "N", "F", "F", "T", "F", "F", "T", "A"));
        defaultOperationCodes.add(new GOperation("ASMAINT", "As-Maintained Configuration", 1L, "", "T", "F", "F", "F", null, "F", "F", 0L, "No Pop Up", "T", "F", "F", "F", businessUnit, "N", "F", "F", "T", "F", "F", "T", "A"));
        defaultOperationCodes.add(new GOperation("ASRETURN", "As-Returned Configuration", 1L, "", "T", "F", "F", "F", null, "F", "F", 0L, "No Pop Up", "T", "F", "F", "F", businessUnit, "N", "F", "F", "T", "F", "F", "T", "A"));
        defaultOperationCodes.add(new GOperation("ASSIGN", "Serial Assignment", 1L, "", "T", "F", "F", "F", null, "F", "F", 0L, "No Pop Up", "T", "F", "F", "F", businessUnit, "N", "F", "F", "T", "F", "F", "T", "A"));
        defaultOperationCodes.add(new GOperation("ESS", "Environmental Stress Screening", 1L, "", "T", "T", "T", "T", null, "F", "F", 0L, "No Pop Up", "T", "F", "F", "F", businessUnit, "N", "F", "F", "T", "F", "F", "T", "A"));
        defaultOperationCodes.add(new GOperation("REASSIGN", "Serial Re-Assignment", 1L, "", "T", "F", "F", "F", null, "F", "F", 0L, "No Pop Up", "T", "F", "F", "F", businessUnit, "N", "F", "F", "T", "F", "F", "T", "A"));
        defaultOperationCodes.add(new GOperation("SCRAP", "Scrap", 1L, "", "T", "F", "F", "F", null, "F", "F", 0L, "No Pop Up", "T", "F", "F", "F", businessUnit, "N", "F", "F", "T", "F", "F", "T", "A"));
        defaultOperationCodes.add(new GOperation("STOCK", "Stock Transaction", 1L, "", "T", "F", "F", "F", null, "F", "F", 0L, "No Pop Up", "T", "F", "F", "F", businessUnit, "N", "F", "F", "T", "F", "F", "T", "A"));
        defaultOperationCodes.add(new GOperation("UNASSIGN", "Serial Un-Assignment", 1L, "", "T", "F", "F", "F", null, "F", "F", 0L, "No Pop Up", "T", "F", "F", "F", businessUnit, "N", "F", "F", "T", "F", "F", "T", "A"));
        defaultOperationCodes.add(new GOperation("WAVE", "Wave Solder", 1L, "", "T", "T", "T", "T", null, "F", "F", 0L, "No Pop Up", "T", "F", "F", "F", businessUnit, "N", "F", "F", "T", "F", "F", "T", "A"));

        for (GOperation defaultOperationCode : defaultOperationCodes) {
            Long gOperationPk = insertOperation(defaultOperationCode, session);
            insertOperationExt(defaultOperationCode.getOperationCode(), gOperationPk, businessUnit, session);
        }
    }

    public void insertOperationExt(String operationCode, long gOperationPk, String businessUnit, Session session){
        StringBuilder sb = new StringBuilder(2000);
        sb.append("INSERT INTO G_OPERATION_EXT ( " +
                "OPERATION_CODE, " +
                "BUSINESS_UNIT, " +
                "REVISION, " +
                "REQ_SFE_WITNESS, " +
                "PLAN_NUMBER, " +
                "PLAN_REVISION, " +
                "APPLIES_TO_TC, " +
                "APPLIES_TO_MFG, " +
                "CLONE_ASSOCIATED_SPEC_INST, " +
                "ALLOW_EDIT_PIECE_LEVEL_DATA, " +
                "WITNESS_EMAIL_TEMPLT, " +
                "ACTION_ITEM_EMAIL_TEMPLT, " +
                "ALW_PROC_OPEN_ACTION_ITEM, " +
                "G_OPERATION_PK " +
                ") VALUES ( " +
                ":OPERATION_CODE, " +
                ":BUSINESS_UNIT, " +
                ":REVISION, " +
                ":REQ_SFE_WITNESS, " +
                ":PLAN_NUMBER, " +
                ":PLAN_REVISION, " +
                ":APPLIES_TO_TC, " +
                ":APPLIES_TO_MFG, " +
                ":CLONE_ASSOCIATED_SPEC_INST, " +
                ":ALLOW_EDIT_PIECE_LEVEL_DATA, " +
                ":WITNESS_EMAIL_TEMPLT, " +
                ":ACTION_ITEM_EMAIL_TEMPLT, " +
                ":ALW_PROC_OPEN_ACTION_ITEM, " +
                ":G_OPERATION_PK " +
                ") ; ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("OPERATION_CODE", operationCode);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("REVISION", 1L);
        query.setParameter("REQ_SFE_WITNESS", "N");
        query.setParameter("PLAN_NUMBER", 0L);
        query.setParameter("PLAN_REVISION", 0L);
        query.setParameter("APPLIES_TO_TC", "F");
        query.setParameter("APPLIES_TO_MFG", "T");
        query.setParameter("CLONE_ASSOCIATED_SPEC_INST", "T");
        query.setParameter("ALLOW_EDIT_PIECE_LEVEL_DATA", "F");
        query.setParameter("WITNESS_EMAIL_TEMPLT", "Shop Floor Witness Notification");
        query.setParameter("ACTION_ITEM_EMAIL_TEMPLT", "Shop Floor Inspection Notification");
        query.setParameter("ALW_PROC_OPEN_ACTION_ITEM", "N");
        query.setParameter("G_OPERATION_PK", gOperationPk);

        query.executeUpdate();
    }

    public GOperation insertOperation1(GOperation operation, Session session, boolean isHistory) {
        String tableName = isHistory ? "G_OPERATION_HIST" : "G_OPERATION";

        StringBuilder sb = new StringBuilder(2000);
        sb.append("INSERT INTO ").append(tableName).append(" ( " +
                "OPERATION_CODE, " +
                "OPERATION_DESC, " +
                "REVISION, " +
                "ROUTE_CODE, " +
                "APPLIES_TO_ROUTING, " +
                "PASS_FAIL, " +
                "WARN_OF_OPEN_NC, " +
                "ALLOW_PRO_W_OPENNC, " +
                "OPERATION_ORDER, " +
                "LIMIT_CONFIG_ACCESS, " +
                "REQ_TOOL_USAGE, " +
                "MIN_TOOLS_REQUIRED, " +
                "SN_POPUP_TYPE, " +
                "APPLIES_TO_IP, " +
                "USE_AS_DEVHIST_REC, " +
                "APPLIES_TO_NC, " +
                "APPLIES_TO_SPC, " +
                "BUSINESS_UNIT, " +
                "LAUNCH_EXTERNAL_TYPE, " +
                "OP_CONTROL_FROM_HOST, " +
                "OP_CONTROL_INSPECTION, " +
                "OP_CONTROL_MANUFACTURING, " +
                "OP_CONTROL_OSP, " +
                "REWORK_STEP, " +
                "USE_FOR_FAI_PROCESSING, " +
                "R_STATUS, " +
                "DEFECT_POPUP_SN, " +
                "PREVENT_IF_PRIOR_INCOMPLETE, "+
                "ATTACHMENT_GRP_TEMPLATE, "+
                "PLAN_NUMBER, "+
                "PLAN_REVISION "+
                ") VALUES ( " +
                ":OPERATION_CODE, " +
                ":OPERATION_DESC, " +
                ":REVISION, " +
                ":ROUTE_CODE, " +
                ":APPLIES_TO_ROUTING, " +
                ":PASS_FAIL, " +
                ":WARN_OF_OPEN_NC, " +
                ":ALLOW_PRO_W_OPENNC, " +
                ":OPERATION_ORDER, " +
                ":LIMIT_CONFIG_ACCESS, " +
                ":REQ_TOOL_USAGE, " +
                ":MIN_TOOLS_REQUIRED, " +
                ":SN_POPUP_TYPE, " +
                ":APPLIES_TO_IP, " +
                ":USE_AS_DEVHIST_REC, " +
                ":APPLIES_TO_NC, " +
                ":APPLIES_TO_SPC, " +
                ":BUSINESS_UNIT, " +
                ":LAUNCH_EXTERNAL_TYPE, " +
                ":OP_CONTROL_FROM_HOST, " +
                ":OP_CONTROL_INSPECTION, " +
                ":OP_CONTROL_MANUFACTURING, " +
                ":OP_CONTROL_OSP, " +
                ":REWORK_STEP, " +
                ":USE_FOR_FAI_PROCESSING, " +
                ":R_STATUS, " +
                ":DEFECT_POPUP_SN, " +
                ":PREVENT_IF_PRIOR_INCOMPLETE, " +
                ":ATTACHMENT_GRP_TEMPLATE, "+
                ":PLAN_NUMBER, "+
                ":PLAN_REVISION "+
                ") ;");

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("OPERATION_CODE", operation.getOperationCode());
        query.setParameter("OPERATION_DESC", operation.getOperationDesc());
        query.setParameter("REVISION", operation.getRevision());
        query.setParameter("ROUTE_CODE", operation.getRouteCode());
        query.setParameter("APPLIES_TO_ROUTING", operation.getAppliesToRouting());
        query.setParameter("PASS_FAIL", operation.getPassFail());
        query.setParameter("WARN_OF_OPEN_NC", operation.getWarnOfOpenNc());
        query.setParameter("ALLOW_PRO_W_OPENNC", operation.getAllowProWOpennc());
        query.setParameter("OPERATION_ORDER", operation.getOperationOrder());
        query.setParameter("LIMIT_CONFIG_ACCESS", operation.getLimitConfigAccess());
        query.setParameter("REQ_TOOL_USAGE", operation.getReqToolUsage());
        query.setParameter("MIN_TOOLS_REQUIRED", operation.getMinToolsRequired());
        query.setParameter("SN_POPUP_TYPE", operation.getSnPopupType());
        query.setParameter("APPLIES_TO_IP", operation.getAppliesToIp());
        query.setParameter("USE_AS_DEVHIST_REC", operation.getUseAsDevhistRec());
        query.setParameter("APPLIES_TO_NC", operation.getAppliesToNc());
        query.setParameter("APPLIES_TO_SPC", operation.getAppliesToSpc());
        query.setParameter("BUSINESS_UNIT", operation.getBusinessUnit());
        query.setParameter("LAUNCH_EXTERNAL_TYPE", operation.getLaunchExternalType());
        query.setParameter("OP_CONTROL_FROM_HOST", operation.getOpControlFromHost());
        query.setParameter("OP_CONTROL_INSPECTION", operation.getOpControlInspection());
        query.setParameter("OP_CONTROL_MANUFACTURING", operation.getOpControlManufacturing());
        query.setParameter("OP_CONTROL_OSP", operation.getOpControlOsp());
        query.setParameter("REWORK_STEP", operation.getReworkStep());
        query.setParameter("USE_FOR_FAI_PROCESSING", operation.getUseForFaiProcessing());

        query.setParameter("R_STATUS", operation.getRStatus());
        query.setParameter("DEFECT_POPUP_SN", 0L);
        query.setParameter("PREVENT_IF_PRIOR_INCOMPLETE", "F");
        query.setParameter("ATTACHMENT_GRP_TEMPLATE", 0L);
        query.setParameter("PLAN_NUMBER", 0L);
        query.setParameter("PLAN_REVISION", 0L);

        if(isHistory){
            query.executeUpdate();
            return null;
        }
        else {
           query.addEntity(GOperation.class);
           return (GOperation) query.uniqueResult();
        }
    }

    public Long insertOperation(GOperation operation, Session session){
        operation.setDefectPopupSn(0L);
        operation.setPreventIfPriorIncomplete("F");
        operation.setAttachGrpAppr(0L);
        operation.setPlanNumber(0L);
        operation.setPlanRevision(0L);


        Long gOperationPk = (Long) session.save(operation);

        GOperationHist gOperationHist = new GOperationHist();
        BeanUtils.copyProperties(operation, gOperationHist);
        session.save(gOperationHist);
        return gOperationPk;
    }


    public void insertDefaultDefectCode(Session session, String businessUnit){
        StringBuilder sb = new StringBuilder(2000);
        sb.append(" INSERT INTO G_DEFECT_CODES (DEFECT_CODE," +
                "         DEF_LONG_DESC,R_STATUS,EXCLUDE_FROM_DPM,BUSINESS_UNIT,  \n" +
                "         APPLIES_TO_FRACAS,APPLIES_TO_NC,APPLIES_TO_SN,FORCE_FAIL_CHAIN, \n" +
                "         COMPONENT_DEFECT,ASSEMBLY,OPER_ERROR_DEFECT,FORCE_NC_CREATION,  \n" +
                "         APPLIES_TO_SPR,USE_FOR_EXCESSIVE_REWORK,USE_FOR_EXCESSIVE_DELIDDING,    \n" +
                "         APPLIES_TO_IP,FORCE_COMP_DETAILS,APPLIES_TO_CH, REVISED_BY, DATE_REVISED)  \n" +
                "         values (:DEFECT_CODE,   \n" +
                "        :DEF_LONG_DESC, :R_STATUS, :EXCLUDE_FROM_DPM, :BUSINESS_UNIT,   \n" +
                "        :APPLIES_TO_FRACAS,:APPLIES_TO_NC,:APPLIES_TO_SN,:FORCE_FAIL_CHAIN,   \n" +
                "        :COMPONENT_DEFECT,:ASSEMBLY,:OPER_ERROR_DEFECT,:FORCE_NC_CREATION,   \n" +
                "        :APPLIES_TO_SPR,:USE_FOR_EXCESSIVE_REWORK,:USE_FOR_EXCESSIVE_DELIDDING,   \n" +
                "        :APPLIES_TO_IP, :FORCE_COMP_DETAILS,:APPLIES_TO_CH, :REVISED_BY, :DATE_REVISED)  \n" );

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("DEFECT_CODE", "0");
        query.setParameter("DEF_LONG_DESC", "NO DEFECT");
        query.setParameter("R_STATUS", "A");
        query.setParameter("EXCLUDE_FROM_DPM", "F");
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("APPLIES_TO_FRACAS", "F");
        query.setParameter("APPLIES_TO_NC", "F");
        query.setParameter("APPLIES_TO_SN", "T");
        query.setParameter("FORCE_FAIL_CHAIN", "F");
        query.setParameter("COMPONENT_DEFECT", "F");
        query.setParameter("ASSEMBLY", "F");
        query.setParameter("OPER_ERROR_DEFECT", "F");
        query.setParameter("FORCE_NC_CREATION", "F");
        query.setParameter("APPLIES_TO_SPR", "F");
        query.setParameter("USE_FOR_EXCESSIVE_REWORK", "F");
        query.setParameter("USE_FOR_EXCESSIVE_DELIDDING", "F");
        query.setParameter("APPLIES_TO_IP", "F");
        query.setParameter("FORCE_COMP_DETAILS", "F");
        query.setParameter("APPLIES_TO_CH", "F");
        query.setParameter("REVISED_BY", "system");
        query.setParameter("DATE_REVISED", dateUtils.getCurrentUTCDate());
        query.executeUpdate();
    }
    
}
