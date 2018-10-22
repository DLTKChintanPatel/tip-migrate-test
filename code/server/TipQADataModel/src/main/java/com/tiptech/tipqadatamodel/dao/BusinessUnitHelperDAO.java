// LINT_TAG 860CACF4AF4370D889EF117B5E9513294F327CCEB60BAFADD2AD77FA1BE26A98
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcIdSecgrpRel;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.AcIdsBumAudit;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.util.DateUtils;
import java.math.BigDecimal;
import java.sql.SQLException;
import static java.util.Objects.isNull;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "BusinessUnitHelperDAO")
public class BusinessUnitHelperDAO {
    
    @Autowired
    DateUtils dateUtils;
    
    @Autowired
    BusinessUnitDAO businessUnitDAO;
    
    @Autowired
    SecurityDAO securityDAO;
    
    public void createBusinessUnit(GBusinessUnit businessUnitObj, Session session) throws Exception {
        try{

           session.save(businessUnitObj);
         
           AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBumByBusinessUnitAndLoginId(businessUnitObj.getBusinessUnit(), businessUnitObj.getAdministrator(), businessUnitObj.getRevisedBy());
           AcIdsBumAudit acIdsBumAudit = new AcIdsBumAudit();
           if(acIdsBum.getRevision() == 1){
               session.save(acIdsBum);
           }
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
    
    public void insertDeafultNcProcessReport(Session session, String businessUnit){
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

        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("NC_RPT_TYPE", "DEFUALT");
        query.setParameter("NC_RPT_TYPE_ORDER", 1);
        query.setParameter("SHOW_CREATE_PRE", "T");
        query.setParameter("SHOW_CAUSE_CA", "T");
        query.setParameter("SHOW_DISPOSITION", "T");
        query.setParameter("SHOW_APPROVALS", "T");
        query.setParameter("SHOW_CLOSURE", "T");
        query.setParameter("SHOW_ACTION_HIST", "T");
        query.setParameter("SHOW_PART_COST", "F");
        query.setParameter("DFLT_LINES_HEADER", new Long(7));
        query.setParameter("DFLT_LINES_BODY", new Long(7));
        query.setParameter("DFLT_LINES_FOOTER", new Long(7));
        query.setParameter("REPORT_STYLE", "N");
        query.setParameter("SHOW_ATTENTION", "F");
        query.setParameter("NC_RPT_INT_EXT", "I");
        query.setParameter("SHOW_REPORT_TITLE", "F");
        query.setParameter("INTRO_MTSN", new Long(0));
        query.setParameter("SHOW_INTRO_MTSN", new Long(0));
        query.setParameter("SHOW_CLOSE_MTSN", new Long(0));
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
    
    public void insertDeafultRiCriteria(Session session, String businessUnit, String loginId) throws SQLException{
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

        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("CRIT_SN", 1);
        query.setParameter("CRIT_CODE", "DFLT");
        query.setParameter("CRIT_DESC", "Default");
        query.setParameter("CRIT_REV", 1);
        query.setParameter("MEASUREMENT_REQ", "F");
        query.setParameter("PLAN_CODE", "%");
        query.setParameter("PERIOD_TYPE", "N");
        query.setParameter("CRIT_DATE", dateUtils.getCurrentDBDate());
        query.setParameter("WHO_MODIFIED", loginId);
        query.setParameter("FIRSTARTICLE", "T");
        query.setParameter("ENGINEERING", "T");
        query.setParameter("LOT_BY_LOT", "T");
        query.setParameter("PERIODIC_INSP", "T");
        query.setParameter("INST_MTSN", new Long(0));
        query.setParameter("PERCENT_QTY", new Long(100));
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
        query.setParameter("MINIMUM_NUMBER_TOOLS_REQUIRED", new Long(0));
        query.setParameter("ALLOW_ATTRIBUTE_SPECS", "F");
        query.executeUpdate();
    }
    
    public void insertDeafultRiSetup(Session session, String businessUnit, String loginId) throws SQLException{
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
        "      APPLIES_TO_SI_CONTRACT  \n" +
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
        "      :APPLIES_TO_SI_CONTRACT) ");

        SQLQuery query = session.createSQLQuery(sb.toString());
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
        query.setParameter("REVISION_DATE", dateUtils.getCurrentDBDate());
        query.setParameter("REVISED_BY", "system");
        query.setParameter("PGRP_GRP_ORD", new Long(1));
        query.setParameter("COMM_GRP_ORD", new Long(1));
        query.setParameter("SPEC_GRP_ORD", new Long(1));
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
        query.setParameter("COMMENTS_MTSN", new Long(0));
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
        query.setParameter("CLAUSE_GRP_ORD", new Long(1));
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
        query.setParameter("PAGE_HEADER_MTSN", new Long(0));
        query.setParameter("PAGE_FOOTER_MTSN", new Long(0));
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
        query.executeUpdate();
    }
    
    
    
    
    public void insertDeafultSnSetup(Session session, String businessUnit, String loginId) throws SQLException{
        Criteria cr = session.createCriteria(SnSetup.class);
        cr.add(Restrictions.eq("snsetupSn", 1));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        SnSetup record = (SnSetup)cr.uniqueResult();
        if(isNull(record)){
            StringBuilder sb = new StringBuilder(2000);
            sb.append(" INSERT INTO SN_SETUP (SNSETUP_SN, REVISION_DATE,  \n" +
                "      REVISED_BY, SN_VALIDATE, PN_VALIDATE, WO_VALIDATE,  \n" +
                "      DEFECT_VALIDATE, CNFG_U_SN_VALIDATE, CNFG_L_SN_VALIDATE,  \n" +
                "      R_NMBR_VALIDATE, COMPONENT_VALIDATE, SUPPLIER_VALIDATE,  \n" +
                "      CUST_SN_VALIDATE, SN_UNIQUE_OR_SN_PN,  \n" +
                "      CSN_UNIQ_OR_SN_PN, DFLT_WAVE_OP_CODE, DFLT_LABEL_OP_CODE,  \n" +
                "      DFLT_STOCK_OP_CODE, DFLT_SCRAP_OP_CODE, DFLT_RE_ASGN_OPCDE,  \n" +
                "      SKIP_DEFECT_NO_P_F, USING_NC_TRACE, UPDT_NXT_RTED_OPCD,  \n" +
                "      UPDT_QUE_TIME_HRS, UPDT_WO_STATUS, REQ_CNFM_DFCT_INFO,  \n" +
                "      SN_GTR_THAN_WO_QTY, EMPLOYEE_VALIDATE,  \n" +
                "      OPERATION_VALIDATE, ALLOW_DUP_LL,  \n" +
                "      SET_RETST_REINSPCT, ALW_RETST_REINSPCT, DFLT_ESS_OP_CODE,  \n" +
                "      CHECK_PART_REV, DFLT_UN_ASGN_OPCDE, USE_SN_FROM_RI,  \n" +
                "      LOCK_PART_REV, REV_FROM_BOM_RECV, BUSINESS_UNIT,  \n" +
                "      LOCK_UL_CONFG_CMNT, SUBST_PART_REV, USING_SPEC_INSTRUCTIONS,  \n" +
                "      INVOKE_TRACE_CONTROL, INVOKE_TRACE_CONTROL_DEVICE,  \n" +
                "      CLEAR_ALL_TI_FIELDS, COMMENTS_MTSN, ATTACHMENT_GRP,  \n" +
                "      RECEIVER_VALIDATE, DATE_CODE_VALIDATE, LOT_CODE_VALIDATE,  \n" +
                "      SUBST_PART_NUMBER, USE_OPERATION_TO_DEFECT_REL,  \n" +
                "      WORK_CENTER_VALIDATE, ALLOW_DATE_CODE_ENTRY,  \n" +
                "      DISABLE_COMP_DETAILS, SUPPRESS_NON_TRACE_ITEMS,  \n" +
                "      INCREMENT_BOM_REVISION_TRACE, UPDATE_BOM_FROM_ITEM_MASTER,  \n" +
                "      VALIDATE_CONFIG_AFTER_CHANGE, ALLOW_COMMENT_WITH_ZERO_DEFECT,  \n" +
                "      PROMPT_TEST_INSP_PRINT, HEAT_CODE_VALIDATE,  \n" +
                "      TRACE_CODE_VALIDATE, ACTIVATE_TRACE_ITEM_CONFIG,  \n" +
                "      ALLOW_MULTIPLE_TI_ENTRY, ENABLE_CONFIG_UPDATE,  \n" +
                "      USE_EFF_DATE_TO_CREATE_CONFIG,  \n" +
                "      USE_REFDESIG_COMP_FROM_BOM, LOWER_WORK_ORDER_VALIDATE,  \n" +
                "      DEFAULT_ALLOW_REV_DIFF_VALUE, SUBST_WORK_ORDER,  \n" +
                "      MOVE_OPCODE_AFTER_PART, UPDATE_OPCODE_IN_CONFIG_CHAIN,  \n" +
                "      FILTER_OPCODE_FIND_FORM, UPDATE_CONFIG_FROM_BOM,  \n" +
                "      AUTO_CREATE_CONFIGURATION, ALLOW_PHANTOM_SN_ASSIGN,  \n" +
                "      DEFAULT_OPCODE_CONFIG, ACTIVATE_REV_DIFF_CHECK,  \n" +
                "      IGNORE_TRACE_BY_UID, VALIDATE_LOWER_LEVEL_COMPLETE,  \n" +
                "      ENABLE_LOWER_QA_CONFIRM, USE_ALL_REVS_WHEN_USING_BOM,  \n" +
                "      USE_DEV_HIST_RECS_ONLY, GAGE_VALIDATE, TOOL_NUMBERS_ENTERED,  \n" +
                "      REQUIRE_GOTO_USES_SNPN, REMOVE_FAIL_CHAIN_CHILD_RECS,  \n" +
                "      LOCK_OPCODE_ON_FAIL_CHAIN, WARN_IF_RETEST_INSP,  \n" +
                "      LOWER_REV_FROM_BOM_RECV, FORCE_COMP_DETAILS_BY_DEFECT,  \n" +
                "      COMPONENT_SN_VALIDATE, COMPONENT_HEAT_VALIDATE,  \n" +
                "      COMPONENT_DATE_VALIDATE, COMPONENT_LOT_VALIDATE,  \n" +
                "      COMPONENT_TRACE_VALIDATE, COMPONENT_REF_DESIG_VALIDATE,  \n" +
                "      VALIDATE_PHANTOM_NEXT_ASSEMBLY,  \n" +
                "      SHOW_ALL_NC_VIEW_CONFIG, ALLOW_DEV_APPR_OPEN_NC,  \n" +
                "      ALLOW_SUPPRESS_EXT_PARTS, SHOW_ITEM_MASTER_PART_REV,  \n" +
                "      SHOW_INSPECTION_PART_REV, SHOW_WO_INFO_ON_INSPECTION,  \n" +
                "      USE_ALT_OP_DEVICE_APPROVAL, CONTRACT_VALIDATE,  \n" +
                "      LOCK_CONTRACT_FLD, PROJECT_VALIDATE, LOCK_PROJECT_FLD,  \n" +
                "      REQUIRE_STEP_ORDER, REQUIRE_STEP_ORDER_SUB,  \n" +
                "      TURN_OFF_PART_REV_SPEC_INST, SUBST_PART_REV_SPEC_INST  \n" +
                "      ) values (  \n" +
                "      :SNSETUP_SN, :REVISION_DATE, :REVISED_BY, :SN_VALIDATE,  \n" +
                "      :PN_VALIDATE, :WO_VALIDATE, :DEFECT_VALIDATE,  \n" +
                "      :CNFG_U_SN_VALIDATE, :CNFG_L_SN_VALIDATE,  \n" +
                "      :R_NMBR_VALIDATE, :COMPONENT_VALIDATE, :SUPPLIER_VALIDATE,  \n" +
                "      :CUST_SN_VALIDATE, :SN_UNIQUE_OR_SN_PN,  \n" +
                "      :CSN_UNIQ_OR_SN_PN, :DFLT_WAVE_OP_CODE, :DFLT_LABEL_OP_CODE,  \n" +
                "      :DFLT_STOCK_OP_CODE, :DFLT_SCRAP_OP_CODE,  \n" +
                "      :DFLT_RE_ASGN_OPCDE, :SKIP_DEFECT_NO_P_F,  \n" +
                "      :USING_NC_TRACE, :UPDT_NXT_RTED_OPCD, :UPDT_QUE_TIME_HRS,  \n" +
                "      :UPDT_WO_STATUS, :REQ_CNFM_DFCT_INFO, :SN_GTR_THAN_WO_QTY,  \n" +
                "      :EMPLOYEE_VALIDATE,  \n" +
                "      :OPERATION_VALIDATE, :ALLOW_DUP_LL,  \n" +
                "      :SET_RETST_REINSPCT, :ALW_RETST_REINSPCT,  \n" +
                "      :DFLT_ESS_OP_CODE, :CHECK_PART_REV, :DFLT_UN_ASGN_OPCDE,  \n" +
                "      :USE_SN_FROM_RI, :LOCK_PART_REV, :REV_FROM_BOM_RECV,  \n" +
                "      :BUSINESS_UNIT, :LOCK_UL_CONFG_CMNT, :SUBST_PART_REV,  \n" +
                "      :USING_SPEC_INSTRUCTIONS, :INVOKE_TRACE_CONTROL,  \n" +
                "      :INVOKE_TRACE_CONTROL_DEVICE, :CLEAR_ALL_TI_FIELDS,  \n" +
                "      :COMMENTS_MTSN, :ATTACHMENT_GRP, :RECEIVER_VALIDATE,  \n" +
                "      :DATE_CODE_VALIDATE, :LOT_CODE_VALIDATE,  \n" +
                "      :SUBST_PART_NUMBER, :USE_OPERATION_TO_DEFECT_REL,  \n" +
                "      :WORK_CENTER_VALIDATE, :ALLOW_DATE_CODE_ENTRY,  \n" +
                "      :DISABLE_COMP_DETAILS, :SUPPRESS_NON_TRACE_ITEMS,  \n" +
                "      :INCREMENT_BOM_REVISION_TRACE, :UPDATE_BOM_FROM_ITEM_MASTER,  \n" +
                "      :VALIDATE_CONFIG_AFTER_CHANGE, :ALLOW_COMMENT_WITH_ZERO_DEFECT,  \n" +
                "      :PROMPT_TEST_INSP_PRINT, :HEAT_CODE_VALIDATE,  \n" +
                "      :TRACE_CODE_VALIDATE, :ACTIVATE_TRACE_ITEM_CONFIG,  \n" +
                "      :ALLOW_MULTIPLE_TI_ENTRY, :ENABLE_CONFIG_UPDATE,  \n" +
                "      :USE_EFF_DATE_TO_CREATE_CONFIG,  \n" +
                "      :USE_REFDESIG_COMP_FROM_BOM, :LOWER_WORK_ORDER_VALIDATE,  \n" +
                "      :DEFAULT_ALLOW_REV_DIFF_VALUE, :SUBST_WORK_ORDER,  \n" +
                "      :MOVE_OPCODE_AFTER_PART, :UPDATE_OPCODE_IN_CONFIG_CHAIN,  \n" +
                "      :FILTER_OPCODE_FIND_FORM, :UPDATE_CONFIG_FROM_BOM,  \n" +
                "      :AUTO_CREATE_CONFIGURATION, :ALLOW_PHANTOM_SN_ASSIGN,  \n" +
                "      :DEFAULT_OPCODE_CONFIG, :ACTIVATE_REV_DIFF_CHECK,  \n" +
                "      :IGNORE_TRACE_BY_UID, :VALIDATE_LOWER_LEVEL_COMPLETE,  \n" +
                "      :ENABLE_LOWER_QA_CONFIRM, :USE_ALL_REVS_WHEN_USING_BOM,  \n" +
                "      :USE_DEV_HIST_RECS_ONLY, :GAGE_VALIDATE,  \n" +
                "      :TOOL_NUMBERS_ENTERED, :REQUIRE_GOTO_USES_SNPN,  \n" +
                "      :REMOVE_FAIL_CHAIN_CHILD_RECS, :LOCK_OPCODE_ON_FAIL_CHAIN,  \n" +
                "      :WARN_IF_RETEST_INSP, :LOWER_REV_FROM_BOM_RECV,  \n" +
                "      :FORCE_COMP_DETAILS_BY_DEFECT, :COMPONENT_SN_VALIDATE,  \n" +
                "      :COMPONENT_HEAT_VALIDATE, :COMPONENT_DATE_VALIDATE,  \n" +
                "      :COMPONENT_LOT_VALIDATE, :COMPONENT_TRACE_VALIDATE,  \n" +
                "      :COMPONENT_REF_DESIG_VALIDATE, :VALIDATE_PHANTOM_NEXT_ASSEMBLY,  \n" +
                "      :SHOW_ALL_NC_VIEW_CONFIG,  \n" +
                "      :ALLOW_DEV_APPR_OPEN_NC, :ALLOW_SUPPRESS_EXT_PARTS,  \n" +
                "      :SHOW_ITEM_MASTER_PART_REV, :SHOW_INSPECTION_PART_REV,  \n" +
                "      :SHOW_WO_INFO_ON_INSPECTION, :USE_ALT_OP_DEVICE_APPROVAL,  \n" +
                "      :CONTRACT_VALIDATE, :LOCK_CONTRACT_FLD, :PROJECT_VALIDATE,  \n" +
                "      :LOCK_PROJECT_FLD, :REQUIRE_STEP_ORDER, :REQUIRE_STEP_ORDER_SUB,  \n" +
                "      :TURN_OFF_PART_REV_SPEC_INST, :SUBST_PART_REV_SPEC_INST) ");

            SQLQuery query = session.createSQLQuery(sb.toString());
            query.setParameter("SNSETUP_SN",1);
            query.setParameter("REVISED_BY","system");
            query.setParameter("REVISION_DATE",dateUtils.getCurrentDBDate());
            query.setParameter("SN_VALIDATE","V");
            query.setParameter("PN_VALIDATE","O");
            query.setParameter("WO_VALIDATE","O");
            query.setParameter("DEFECT_VALIDATE","O");
            query.setParameter("CNFG_U_SN_VALIDATE","V");
            query.setParameter("CNFG_L_SN_VALIDATE","V");
            query.setParameter("R_NMBR_VALIDATE","M");
            query.setParameter("COMPONENT_VALIDATE","O");
            query.setParameter("SUPPLIER_VALIDATE","O");
            query.setParameter("CUST_SN_VALIDATE","V");
            query.setParameter("SN_UNIQUE_OR_SN_PN","P");
            query.setParameter("CSN_UNIQ_OR_SN_PN","P");
            query.setParameter("DFLT_WAVE_OP_CODE","WAVE");
            query.setParameter("DFLT_LABEL_OP_CODE","ASSIGN");
            query.setParameter("DFLT_STOCK_OP_CODE","STOCK");
            query.setParameter("DFLT_SCRAP_OP_CODE","SCRAP");
            query.setParameter("DFLT_RE_ASGN_OPCDE","REASSIGN");
            query.setParameter("SKIP_DEFECT_NO_P_F","T"); 
            query.setParameter("USING_NC_TRACE","T"); 
            query.setParameter("UPDT_NXT_RTED_OPCD","T"); 
            query.setParameter("UPDT_QUE_TIME_HRS","T"); 
            query.setParameter("UPDT_WO_STATUS","T"); 
            query.setParameter("REQ_CNFM_DFCT_INFO","T"); 
            query.setParameter("SN_GTR_THAN_WO_QTY","P");
            query.setParameter("EMPLOYEE_VALIDATE","O");
            query.setParameter("OPERATION_VALIDATE","O");
            query.setParameter("ALLOW_DUP_LL","F");
            query.setParameter("SET_RETST_REINSPCT","T");
            query.setParameter("ALW_RETST_REINSPCT","T");
            query.setParameter("DFLT_ESS_OP_CODE","ESS");
            query.setParameter("CHECK_PART_REV","F");
            query.setParameter("DFLT_UN_ASGN_OPCDE","UNASSIGN");
            query.setParameter("USE_SN_FROM_RI","T");
            query.setParameter("LOCK_PART_REV","F");
            query.setParameter("REV_FROM_BOM_RECV","R");
            query.setParameter("BUSINESS_UNIT",businessUnit);
            query.setParameter("LOCK_UL_CONFG_CMNT","F");
            query.setParameter("SUBST_PART_REV","N/A");
            query.setParameter("USING_SPEC_INSTRUCTIONS","T");
            query.setParameter("INVOKE_TRACE_CONTROL","P");
            query.setParameter("INVOKE_TRACE_CONTROL_DEVICE","T");
            query.setParameter("CLEAR_ALL_TI_FIELDS","F");
            query.setParameter("COMMENTS_MTSN", new Long(0));
            query.setParameter("ATTACHMENT_GRP", 0);
            query.setParameter("RECEIVER_VALIDATE","O");
            query.setParameter("LOT_CODE_VALIDATE","O");
            query.setParameter("DATE_CODE_VALIDATE","O");
            query.setParameter("SUBST_PART_NUMBER","N/A");
            query.setParameter("USE_OPERATION_TO_DEFECT_REL","F"); 
            query.setParameter("WORK_CENTER_VALIDATE","O");
            query.setParameter("ALLOW_DATE_CODE_ENTRY","T");
            query.setParameter("DISABLE_COMP_DETAILS","F");
            query.setParameter("SUPPRESS_NON_TRACE_ITEMS","T");
            query.setParameter("INCREMENT_BOM_REVISION_TRACE","F");
            query.setParameter("UPDATE_BOM_FROM_ITEM_MASTER","T");
            query.setParameter("VALIDATE_CONFIG_AFTER_CHANGE","F");
            query.setParameter("ALLOW_COMMENT_WITH_ZERO_DEFECT","T");
            query.setParameter("PROMPT_TEST_INSP_PRINT","F");
            query.setParameter("HEAT_CODE_VALIDATE","O");
            query.setParameter("TRACE_CODE_VALIDATE","O");
            query.setParameter("ACTIVATE_TRACE_ITEM_CONFIG","F");
            query.setParameter("ALLOW_MULTIPLE_TI_ENTRY","F");
            query.setParameter("ENABLE_CONFIG_UPDATE","T");
            query.setParameter("USE_EFF_DATE_TO_CREATE_CONFIG","F");
            query.setParameter("USE_REFDESIG_COMP_FROM_BOM","F");
            query.setParameter("LOWER_WORK_ORDER_VALIDATE","O");
            query.setParameter("DEFAULT_ALLOW_REV_DIFF_VALUE","F");
            query.setParameter("SUBST_WORK_ORDER","N/A");
            query.setParameter("MOVE_OPCODE_AFTER_PART","T");
            query.setParameter("UPDATE_OPCODE_IN_CONFIG_CHAIN","T");
            query.setParameter("FILTER_OPCODE_FIND_FORM","F");
            query.setParameter("UPDATE_CONFIG_FROM_BOM","D");
            query.setParameter("AUTO_CREATE_CONFIGURATION","T");
            query.setParameter("ALLOW_PHANTOM_SN_ASSIGN","F");
            query.setParameter("DEFAULT_OPCODE_CONFIG","ASBLT");
            query.setParameter("ACTIVATE_REV_DIFF_CHECK","T");
            query.setParameter("IGNORE_TRACE_BY_UID","T");
            query.setParameter("VALIDATE_LOWER_LEVEL_COMPLETE","P");
            query.setParameter("ENABLE_LOWER_QA_CONFIRM","F");
            query.setParameter("USE_ALL_REVS_WHEN_USING_BOM","T");
            query.setParameter("USE_DEV_HIST_RECS_ONLY","T");
            query.setParameter("GAGE_VALIDATE","O");
            query.setParameter("TOOL_NUMBERS_ENTERED","N");
            query.setParameter("REQUIRE_GOTO_USES_SNPN","F");
            query.setParameter("REMOVE_FAIL_CHAIN_CHILD_RECS","F");
            query.setParameter("LOCK_OPCODE_ON_FAIL_CHAIN","F");
            query.setParameter("WARN_IF_RETEST_INSP","T");
            query.setParameter("LOWER_REV_FROM_BOM_RECV","T");
            query.setParameter("FORCE_COMP_DETAILS_BY_DEFECT","F");
            query.setParameter("COMPONENT_SN_VALIDATE","O");
            query.setParameter("COMPONENT_HEAT_VALIDATE","O");
            query.setParameter("COMPONENT_DATE_VALIDATE","O");
            query.setParameter("COMPONENT_LOT_VALIDATE","O");
            query.setParameter("COMPONENT_TRACE_VALIDATE","O");
            query.setParameter("COMPONENT_REF_DESIG_VALIDATE","O");
            query.setParameter("VALIDATE_PHANTOM_NEXT_ASSEMBLY","O");
            query.setParameter("SHOW_ALL_NC_VIEW_CONFIG","T");
            query.setParameter("ALLOW_DEV_APPR_OPEN_NC","M");
            query.setParameter("ALLOW_SUPPRESS_EXT_PARTS","T");
            query.setParameter("SHOW_ITEM_MASTER_PART_REV","F");
            query.setParameter("SHOW_INSPECTION_PART_REV","T");
            query.setParameter("SHOW_WO_INFO_ON_INSPECTION","F");
            query.setParameter("USE_ALT_OP_DEVICE_APPROVAL","F"); 
            query.setParameter("CONTRACT_VALIDATE","O");
            query.setParameter("LOCK_CONTRACT_FLD","F");
            query.setParameter("LOCK_PROJECT_FLD","F");
            query.setParameter("PROJECT_VALIDATE","O");
            query.setParameter("REQUIRE_STEP_ORDER","F");
            query.setParameter("REQUIRE_STEP_ORDER_SUB","F");
            query.setParameter("TURN_OFF_PART_REV_SPEC_INST","T");
            query.setParameter("SUBST_PART_REV_SPEC_INST","N/A");
            query.executeUpdate();
        }
    }
    
    
    public void insertDeafultSrSetup(Session session, String businessUnit, String loginId) throws SQLException{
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
        "      RI_DATE_MRP, PO_DATE_SCHEDULED, PO_DATE_PROMISED, PO_DATE_MRP, PO_NULL_DATE_ONTIME)  \n" +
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
        "      :RI_DATE_MRP, :PO_DATE_SCHEDULED, :PO_DATE_PROMISED, :PO_DATE_MRP, :PO_NULL_DATE_ONTIME) ");

        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("SR_CATEGORY", "DEFAULT");
        query.setParameter("SR_CATEGORY_DESC", "Default Category ");
        query.setParameter("SR_CATEGORY_REV", 1);
        query.setParameter("REVISED_BY", "system");
        query.setParameter("REVISION_DATE", dateUtils.getCurrentDBDate());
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
        query.setParameter("R_RI_DEL", BigDecimal.valueOf(40));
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
        query.executeUpdate();
    }
    
    public void insertDeafultAmReports(Session session, String businessUnit, String loginId) throws SQLException{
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

        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("AM_RPT_TYPE", "DEFAULT");
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("AM_RPT_TYPE_ORDER", 1);
        query.setParameter("SHOW_SUPP_CONTACT", "T");
        query.setParameter("SHOW_INTRO_MTSN", "T");
        query.setParameter("INTRO_MTSN", new Long(0));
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
        query.setParameter("DFLT_LINES_HEADER", new Long(7));
        query.setParameter("DFLT_LINES_BODY", new Long(7));
        query.setParameter("DFLT_LINES_FOOTER", new Long(7));
        query.setParameter("AM_RPT_INT_EXT", "I");
        query.setParameter("REPORT_STYLE", "N");
        query.setParameter("SHOW_ATTENTION", "T");
        query.setParameter("SHOW_REPORT_TITLE", "T");
        query.setParameter("CLOSE_MTSN", new Long(0));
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
    
    public void insertDeafultCaReports(Session session, String businessUnit, String loginId) throws SQLException{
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

        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("CA_RPT_TYPE", "DEFAULT");
        query.setParameter("CA_RPT_TYPE_ORDER", 1);
        query.setParameter("SHOW_DISCREPANCY", "T");
        query.setParameter("SHOW_CAUSE_CA", "T");
        query.setParameter("SHOW_APPROVALS", "T");
        query.setParameter("SHOW_FOLLOWUP", "T");
        query.setParameter("SHOW_CLOSURE", "T");
        query.setParameter("SHOW_ACTION_HIST", "T");
        query.setParameter("SHOW_PART_COST", "F");
        query.setParameter("DFLT_LINES_HEADER", new Long(7));
        query.setParameter("DFLT_LINES_BODY", new Long(7));
        query.setParameter("DFLT_LINES_FOOTER", new Long(7));
        query.setParameter("REPORT_STYLE", "N");
        query.setParameter("SHOW_ATTENTION", "F");
        query.setParameter("CA_RPT_INT_EXT", "I");
        query.setParameter("SHOW_REPORT_TITLE", "F");
        query.setParameter("INTRO_MTSN", new Long(0));
        query.setParameter("SHOW_INTRO_MTSN", "F");
        query.setParameter("CLOSE_MTSN", new Long(7));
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
    
        
    public void insertDeafultCaLetters(Session session, String businessUnit, String loginId) throws SQLException{
        StringBuilder sb = new StringBuilder(2000);
        sb.append(" INSERT INTO CA_LETTER (CONFIG_NAME, INTRO_MTSN, CLOSE_MTSN, BUSINESS_UNIT)   \n" +
                    "   values (:CONFIG_NAME, :INTRO_MTSN, :CLOSE_MTSN, :BUSINESS_UNIT) ");   

        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("CONFIG_NAME", "LTRESPONSE");
        query.setParameter("INTRO_MTSN", new Long(0));
        query.setParameter("CLOSE_MTSN", new Long(0));
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();
        
        query.setParameter("CONFIG_NAME", "DEFAULT");
        query.setParameter("INTRO_MTSN", new Long(0));
        query.setParameter("CLOSE_MTSN", new Long(0));
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();
    }
    
    public void insertDeafultGHostInfo(Session session, String businessUnit) throws SQLException{
        StringBuilder sb = new StringBuilder(2000);
        sb.append(" INSERT INTO G_HOST_INFO (MRP_TYPE, MRP_VERSION,  \n" +
                    "   BUSINESS_UNIT) values (:MRP_TYPE, :MRP_VERSION,  ' + ':BUSINESS_UNIT)  ");   

        SQLQuery query = session.createSQLQuery(sb.toString());
        // {** RJW TUG 5/20/07 **}
        query.setParameter("MRP_TYPE", "INFOR");
        query.setParameter("MRP_VERSION", "INFOR_BAAN_V");  //'BAAN 7.1c';
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();
        
        //JPC 5/9/08 ATS#15378 Added ERP LN and renamed BAAN to INFOR above.
        query.setParameter("MRP_TYPE", "INFOR");
        query.setParameter("MRP_VERSION", "INFOR_ERP_LN_FP3");  //'ERP LN FP3';
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();
        
        //JPC 12/09/08 ID#Boeing Commercial Airplanes TIPQA to INFOR ERPLN Interface Enhancement, no ID#.
        query.setParameter("MRP_TYPE", "INFOR");
        query.setParameter("MRP_VERSION", "INFOR_ERP_LN_FP5");  //'ERP LN FP5';
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();

        query.setParameter("MRP_TYPE", "INFOR");
        query.setParameter("MRP_VERSION", "INFOR_ERP_LN_10_4"); //bsb 30875 1/13/16
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();

        query.setParameter("MRP_TYPE", "INFOR");
        query.setParameter("MRP_VERSION", "INFOR_ERP_LN_10_4_DIRECT");  //bsb 30875 1/13/16
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();

        query.setParameter("MRP_TYPE", "MANUGISTICS");
        query.setParameter("MRP_VERSION", "CC V2.2");
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();

        query.setParameter("MRP_TYPE", "MANUGISTICS");
        query.setParameter("MRP_VERSION", "CC V5.0");
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();

        query.setParameter("MRP_TYPE", "MANUGISTICS");
        query.setParameter("MRP_VERSION", "CC V6.X");
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();

        query.setParameter("MRP_TYPE", "MANUGISTICS");
        query.setParameter("MRP_VERSION", "CC V7.X");
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();

        query.setParameter("MRP_TYPE", "MANUGISTICS");
        //query.setParameter("MRP_VERSION", "MTO 7.0.X");
        query.setParameter("MRP_VERSION", "MTO V7.X"); //14839
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();

	query.setParameter("MRP_TYPE", "CQA");
	query.setParameter("MRP_VERSION", "V2.2");
	query.setParameter("BUSINESS_UNIT", businessUnit);
	query.executeUpdate();

	query.setParameter("MRP_TYPE", "CQA");
	query.setParameter("MRP_VERSION", "V5.0");
	query.setParameter("BUSINESS_UNIT", businessUnit);
	query.executeUpdate();

	query.setParameter("MRP_TYPE", "CQA");
	query.setParameter("MRP_VERSION", "V6.X");
	query.setParameter("BUSINESS_UNIT", businessUnit);
	query.executeUpdate();

	query.setParameter("MRP_TYPE", "CQA");
	query.setParameter("MRP_VERSION", "V7.X");
	query.setParameter("BUSINESS_UNIT", businessUnit);
	query.executeUpdate();

	query.setParameter("MRP_TYPE", "TIPQA"); //12974
	query.setParameter("MRP_VERSION", "N/A");
	query.setParameter("BUSINESS_UNIT", businessUnit);
	query.executeUpdate();
	  
	  
        // #12506 nm 09/20/2005
        query.setParameter("MRP_TYPE", "ORACLE");
        query.setParameter("MRP_VERSION", "V11.0");
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();

        query.setParameter("MRP_TYPE", "ORACLE");
        query.setParameter("MRP_VERSION", "V11.5.2");
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();

        query.setParameter("MRP_TYPE", "ORACLE");
        query.setParameter("MRP_VERSION", "V11.5.9");
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();

        query.setParameter("MRP_TYPE", "ORACLE");
        query.setParameter("MRP_VERSION", "R12");      //17641 - lgh
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();

        //mob 11/09/16 #33163: Added Oracle MRP ver R12.2.5
        query.setParameter("MRP_TYPE", "ORACLE");
        query.setParameter("MRP_VERSION", "R12.2.5");
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();

        //mob 09/25/18 #35605: Reinstate support for CP7.0x
        query.setParameter("MRP_TYPE", "DELTEK");
        query.setParameter("MRP_VERSION", "DELTEKV70");  //mob 09/15/14: Found missing
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();

        query.setParameter("MRP_TYPE", "DELTEK");
        query.setParameter("MRP_VERSION", "DELTEKV71");  //mob 09/15/14 #27411: Found missing
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();

        query.setParameter("MRP_TYPE", "DELTEK");
        query.setParameter("MRP_VERSION", "DELTEKV71142");  // lgh 11/10/17 #34387
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();

        //mob 03/28/11 #20374: Add SAP interface.
        query.setParameter("MRP_TYPE", "SAP");
        query.setParameter("MRP_VERSION", "SAPVECC50");  //'ECC4.7';  //mob 05/08/12 #21937
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();

        //mob 05/08/12 #21937
        query.setParameter("MRP_TYPE", "SAP");
        query.setParameter("MRP_VERSION", "SAPVECC60");
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();

        //mob 05/17/16 #31710
        query.setParameter("MRP_TYPE", "SAP");
        query.setParameter("MRP_VERSION", "SAPVECC60_EhP6");
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();

        //mob 05/17/16 #31710
        query.setParameter("MRP_TYPE", "SAP");
        query.setParameter("MRP_VERSION", "SAPVECC60_EhP7");
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();

        //mob 03/05/2014 #27374: Add MSDAX interface.
        query.setParameter("MRP_TYPE", "MSDAX");
        query.setParameter("MRP_VERSION", "MSDAXVR2");
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();

    }
    
}
