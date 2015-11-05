package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.Correct;
import java.util.List;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class ReceivingCorrectiveActionDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public List<Correct> getReceivingCorrectiveActions(String businessUnit, String custNum, String supplier, String supplierSite, String caWhoResp, String userAvailCATypes, String recordStatus, String date) {
        try {
            //Base query:
            String sqlString =  "SELECT c.CASN, c.CANUMBER, c.CA_STATUS, c.CA_PN, c.CA_SUPPLIER, c.CA_WHO_RESP, c.CA_DEPT_RESP, c.CA_SUMMARY, c.CA_PN_COST, c.CA_QTY_NC, c.CA_LOT_QTY, c.CA_QTY_INSP, c.CA_DATE_CREAT, c.CA_PO, c.CA_LN, c.CA_REC_NUM, c.CA_INSPECTOR, c.CA_SUP_PN, c.CA_DRAW_NUM, c.CA_DRAW_REV, NVL(c.CA_EXTENSION, c.CA_DATE_REQ) as CA_DATE_REQ, c.CA_DATE_EFF, c.CA_D_ANSWER, c.CA_FLW_ACTION_DUE, c.CA_TYPE, c.CA_ACTION_REQ, c.CA_BUYER, c.CA_COMMODITY, c.CA_CONTRACT, c.CA_PROJECT, c.CA_PRIORITY, c.CA_PO_OR_MO, c.CA_REV, c.CA_REF_NCR, c.CA_ACTION_BY, c.CA_EFFECTIVITY, c.CA_EFFECT_UNIT, c.CA_EFFECT_QTY, c.CA_REIN_OH, c.CA_REIN_ACC, c.CA_REIN_DISCR, c.CA_FLW_OK, c.CA_FLW_DATE, c.CA_FLW_WHO, c.FOLLOWUP_MTSN, c.CA_EXTENSION, c.CA_NCR_FLAG, c.CA_NCNUMBER, c.FACTORY_CODE, c.CA_FACTORY_CODE, c.CA_LOCATION, c.CA_PN_REV, c.CA_PROGRAMCODE, c.TYPE_REV, c.WHO_MODIFIED, c.DATE_MODIFIED, c.FLW_WHO_MODIFIED, c.FLW_DATE_MODIFIED, c.PROCESS_DATE_DIS, c.PROCESS_DATE_CCA, c.PROCESS_DATE_APPR, c.PROCESS_DATE_FLW, c.PROCESS_DATE_CLS, c.MOD_LINK_FROM, c.MOD_LINK_SN, c.NEXT_ESC_DATE, c.LAST_ESC_LOGINID, c.PLANNER, c.ATTACH_GRP_FLW, c.POPUP_COMPLETE_IDN, c.POPUP_COMPLETE_FLW, c.DATE_IDENTIFIED, c.BUSINESS_UNIT, c.REVISION, c.IS_FOLLOWUP_TEXT_REVISED, c.CA_END_ITEM_SN, c.CUSTOMER_NUMBER, c.APPROVAL_MTSN, c.ATTACH_GRP_APPR, c.LOT_NUMBER, c.TASK_PLAN_COMPLETE, c.WORK_ORDER, c.CA_MODEL_NUMBER, c.WORK_CENTER, c.FRACAS_IDENTIFIER, c.DATE_RESPONSE_RECEIVED, c.IS_IDENT_POPUP_REVISED, c.IS_FOLLOWUP_POPUP_REVISED, c.IS_FOLLOWUP_ATTACHMENT_REVISED, c.IS_APPROVAL_TEXT_REVISED, c.IS_APPROVAL_ATTACHMENT_REVISED, c.PCA_VERIFIED_BY, c.DATE_PCA_VERIFIED, c.EFFECT_VERIFIED, c.EFFECT_VERIFIED_BY, c.DATE_EFFECT_VERIFIED, c.EFFECT_MTSN, c.EFFECT_ATTACHMENT_GRP, c.IS_EFFECT_TEXT_REVISED, c.IS_EFFECT_ATTACHMENT_REVISED, c.PCA_EFFECTIVITY_VERIFIED, c.SITE_CODE, c.REPEAT_DISCREPANCY, c.CUSTOMER_CANUMBER, c.CA_PART_CRITICALITY, c.MFG_PART_NUMBER, c.CUSTOMER_DUE_DATE, c.DATE_SUBMIT_TO_CUST, c.PRODUCT_GROUP, c.PRODUCT_SUBGROUP, c.ESCSN, c.FIRST_PASS_YIELD, c.FIRST_PASS_APPROVAL_DATE, c.WORK_SUPERVISOR, c.CA_DOCUMENT_PRIORITY, c.SALES_ORDER_NUMBER, c.SALES_ORDER_LINE_NUMBER, c.CORRECT_PK " +
                                "FROM CORRECT c, CALINE_CA_CO, CA_TYPE_HIST " +
                                "WHERE (c.CA_TYPE=CA_TYPE_HIST.TYPE (+)) " +
                                "AND (c.TYPE_REV=CA_TYPE_HIST.TYPE_REV (+)) " +
                                "AND (c.BUSINESS_UNIT=CA_TYPE_HIST.BUSINESS_UNIT (+)) " +
                                "AND (c.CASN=CALINE_CA_CO.CASN (+)) " +
                                "AND (c.BUSINESS_UNIT=CALINE_CA_CO.BUSINESS_UNIT(+)) " +
                                "AND (c.BUSINESS_UNIT = '"+businessUnit+"')";
            //Now we append additional filters based on session information.
            if (custNum != null){
                sqlString += " AND (c.CUSTOMER_NUMBER = '"+custNum+"')";
            }
            if (supplier != null){
                sqlString += " AND (c.CA_SUPPLIER = '"+supplier+"')";
            }
            if (supplierSite != null){
                sqlString += " AND (c.SITE_CODE = '"+supplierSite+"')" +
                            " AND (c.CA_WHO_RESP = '"+caWhoResp+"' "
                                + "OR CA_TYPE_HIST.ALLOW_PORTAL_VIEW_WO_CAUSE = 'T' "
                                + "OR (CALINE_CA_CO.CAUSE_CODE IN "
                                    + "(SELECT CAUSE_CODE FROM G_CAUSE_CODES "
                                    + "WHERE ALLOW_PORTAL_VIEW = 'T' "
                                    + "OR CHARGE_V = 'T')))";
            }
            /* Commented out until user log in process is documented.
            if (userAvailCATypes != null){//This needs to be looked at.
                sqlString += " AND (c.CA_TYPE IN  User Available Ca Types View)";
            }
            else{//If 'User Available Ca Types View' is blank:
                sqlString += " AND (c.CA_TYPE IN ('999'))";
            }
            */
            if (recordStatus != null){
                if (recordStatus.compareToIgnoreCase("Open")==0){
                    sqlString += " AND (NOT(c.CA_STATUS IN ('CLS','VD')))";
                }
                else if (recordStatus.compareToIgnoreCase("ClosedInLast365")==0){
                    sqlString += " AND (c.NC_STATUS = 'CLS') AND (NC_DATE_CLS >= '"+date+"')";
                }
                else if (recordStatus.compareToIgnoreCase("All")==0){
                    sqlString += " AND (NOT c.CA_STATUS = 'VD')";
                }
            }
            Session session = sessionFactory.getCurrentSession();
            SQLQuery query = session.createSQLQuery(sqlString);
            query.addEntity(Correct.class);
            List correctiveActions = query.list();
            return correctiveActions;
        }
        catch (Exception e){
            throw e;
        }
    }

    public void setSessionFactory(SessionFactory sessionFactory) {
        this.sessionFactory = sessionFactory;
    }
}
