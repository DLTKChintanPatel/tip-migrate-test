//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.enums.RecordStatus;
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

    public List<Correct> getReceivingCorrectiveActions(String businessUnit, String custNum, String supplier, String supplierSite, String caWhoResp, String userAvailCATypes, RecordStatus recordStatus, String date) {
        try {
            StringBuilder sql = new StringBuilder(2048);
            //Base query:
            sql.append("SELECT distinct c.CASN, c.CANUMBER, c.CA_STATUS, c.CA_PN, c.CA_SUPPLIER, c.CA_WHO_RESP, c.CA_DEPT_RESP, c.CA_SUMMARY, c.CA_PN_COST, c.CA_QTY_NC, c.CA_LOT_QTY, c.CA_QTY_INSP, c.CA_DATE_CREAT, c.CA_PO, c.CA_LN, c.CA_REC_NUM, c.CA_INSPECTOR, c.CA_SUP_PN, c.CA_DRAW_NUM, c.CA_DRAW_REV, NVL(c.CA_EXTENSION, c.CA_DATE_REQ) as CA_DATE_REQ, c.CA_DATE_EFF, c.CA_D_ANSWER, c.CA_FLW_ACTION_DUE, c.CA_TYPE, c.CA_ACTION_REQ, c.CA_BUYER, c.CA_COMMODITY, c.CA_CONTRACT, c.CA_PROJECT, c.CA_PRIORITY, c.CA_PO_OR_MO, c.CA_REV, c.CA_REF_NCR, c.CA_ACTION_BY, c.CA_EFFECTIVITY, c.CA_EFFECT_UNIT, c.CA_EFFECT_QTY, c.CA_REIN_OH, c.CA_REIN_ACC, c.CA_REIN_DISCR, c.CA_FLW_OK, c.CA_FLW_DATE, c.CA_FLW_WHO, c.FOLLOWUP_MTSN, c.CA_EXTENSION, c.CA_NCR_FLAG, c.CA_NCNUMBER, c.FACTORY_CODE, c.CA_FACTORY_CODE, c.CA_LOCATION, c.CA_PN_REV, c.CA_PROGRAMCODE, c.TYPE_REV, c.WHO_MODIFIED, c.DATE_MODIFIED, c.FLW_WHO_MODIFIED, c.FLW_DATE_MODIFIED, c.PROCESS_DATE_DIS, c.PROCESS_DATE_CCA, c.PROCESS_DATE_APPR, c.PROCESS_DATE_FLW, c.PROCESS_DATE_CLS, c.MOD_LINK_FROM, c.MOD_LINK_SN, c.NEXT_ESC_DATE, c.LAST_ESC_LOGINID, c.PLANNER, c.ATTACH_GRP_FLW, c.POPUP_COMPLETE_IDN, c.POPUP_COMPLETE_FLW, c.DATE_IDENTIFIED, c.BUSINESS_UNIT, c.REVISION, c.IS_FOLLOWUP_TEXT_REVISED, c.CA_END_ITEM_SN, c.CUSTOMER_NUMBER, c.APPROVAL_MTSN, c.ATTACH_GRP_APPR, c.LOT_NUMBER, c.TASK_PLAN_COMPLETE, c.WORK_ORDER, c.CA_MODEL_NUMBER, c.WORK_CENTER, c.FRACAS_IDENTIFIER, c.DATE_RESPONSE_RECEIVED, c.IS_IDENT_POPUP_REVISED, c.IS_FOLLOWUP_POPUP_REVISED, c.IS_FOLLOWUP_ATTACHMENT_REVISED, c.IS_APPROVAL_TEXT_REVISED, c.IS_APPROVAL_ATTACHMENT_REVISED, c.PCA_VERIFIED_BY, c.DATE_PCA_VERIFIED, c.EFFECT_VERIFIED, c.EFFECT_VERIFIED_BY, c.DATE_EFFECT_VERIFIED, c.EFFECT_MTSN, c.EFFECT_ATTACHMENT_GRP, c.IS_EFFECT_TEXT_REVISED, c.IS_EFFECT_ATTACHMENT_REVISED, c.PCA_EFFECTIVITY_VERIFIED, c.SITE_CODE, c.REPEAT_DISCREPANCY, c.CUSTOMER_CANUMBER, c.CA_PART_CRITICALITY, c.MFG_PART_NUMBER, c.CUSTOMER_DUE_DATE, c.DATE_SUBMIT_TO_CUST, c.PRODUCT_GROUP, c.PRODUCT_SUBGROUP, c.ESCSN, c.FIRST_PASS_YIELD, c.FIRST_PASS_APPROVAL_DATE, c.WORK_SUPERVISOR, c.CA_DOCUMENT_PRIORITY, c.SALES_ORDER_NUMBER, c.SALES_ORDER_LINE_NUMBER, c.CORRECT_PK ");
            sql.append("FROM CORRECT c, CALINE_CA_CO, CA_TYPE_HIST ");
            sql.append("WHERE (c.CA_TYPE=CA_TYPE_HIST.TYPE (+)) ");
            sql.append("AND (c.TYPE_REV=CA_TYPE_HIST.TYPE_REV (+)) ");
            sql.append("AND (c.BUSINESS_UNIT=CA_TYPE_HIST.BUSINESS_UNIT (+)) ");
            sql.append("AND (c.CASN=CALINE_CA_CO.CASN (+)) ");
            sql.append("AND (c.BUSINESS_UNIT=CALINE_CA_CO.BUSINESS_UNIT(+)) ");
            sql.append("AND (c.BUSINESS_UNIT = :BUSINESS_UNIT)");
            //Now we append additional filters based on session information:
            if (custNum != null){
                sql.append(" AND (c.CUSTOMER_NUMBER = :CUST_NUM)");
            }
            if (supplier != null){
                sql.append(" AND (c.CA_SUPPLIER = :SUPPLIER)");
            }
            if (supplierSite != null){
                sql.append(" AND (c.SITE_CODE = :SUPPLIER_SITE)");
                sql.append(" AND (c.CA_WHO_RESP = :CA_WHO_RESP ");
                sql.append("OR CA_TYPE_HIST.ALLOW_PORTAL_VIEW_WO_CAUSE = 'T' ");
                sql.append("OR (CALINE_CA_CO.CAUSE_CODE IN ");
                sql.append("(SELECT CAUSE_CODE FROM G_CAUSE_CODES ");
                sql.append("WHERE ALLOW_PORTAL_VIEW = 'T' ");
                sql.append("OR CHARGE_V = 'T')))");
            }
            /* Commented out until user log in process is documented.
            if (userAvailCATypes != null){//This needs to be looked at.
                sqlString += " AND (c.CA_TYPE IN  User Available Ca Types View)";
            }
            else{//If 'User Available Ca Types View' is blank:
                sqlString += " AND (c.CA_TYPE IN ('999'))";
            }
            */
            switch (recordStatus){
                case Open:
                    sql.append(" AND (NOT(c.CA_STATUS IN ('CLS','VD')))");
                    break;
                case ClosedInLast365:
                    sql.append(" AND (c.CA_STATUS = 'CLS') AND (NC_DATE_CLS >= :DATE)");
                    break;
                case All:
                    sql.append(" AND (NOT c.CA_STATUS = 'VD')");
                    break;
                default://Do nothing.
            }
            Session session = sessionFactory.getCurrentSession();
            SQLQuery query = session.createSQLQuery(sql.toString());
            query.addEntity(Correct.class);
            //Set up the sql bindings:
            query.setParameter("BUSINESS_UNIT", businessUnit);
            if (custNum != null){
                query.setParameter("CUST_NUM", custNum);
            }
            if (supplier != null){
                query.setParameter("SUPPLIER", supplier);
            }
            if (supplierSite != null){
                query.setParameter("SUPPLIER_SITE", supplierSite);
                query.setParameter("CA_WHO_RESP", caWhoResp);
            }
            if (recordStatus.toString().compareToIgnoreCase("ClosedInLast365")==0){
                query.setParameter("DATE", date);
            }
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
