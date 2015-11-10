//Matthew P Menze - Saturn Systems - 2015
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
public class ReceivingNonconformanceDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public List<Correct> getReceivingNonconformances(String businessUnit, String custNum, String supplier, String siteCode, String loginID, String userAvailNCTypes, String recordStatus, String date) {
        try {
            String sqlString = "SELECT distinct NONCONFORM.NCNUMBER, NONCONFORM.NC_TYPE, NONCONFORM.NC_PN, NONCONFORM.NC_DATE_CREAT, NONCONFORM.NC_DATE_CLS, NONCONFORM.NC_STATUS, NONCONFORM.NC_PROGRAMCODE, NONCONFORM.NC_SUMMARY, NONCONFORM.BUSINESS_UNIT, NONCONFORM.NC_LOCATION, NONCONFORM.SITE_CODE FROM  NONCONFORM, NC_TYPE_HIST, NCLINE_C, NCLINE_D \n" +
                                "WHERE  (NONCONFORM.NC_TYPE=NC_TYPE_HIST.TYPE_CODE (+))  "
                                + "AND  (NONCONFORM.NC_TYPE_REV=NC_TYPE_HIST.TYPE_REV (+))  "
                                + "AND  (NONCONFORM.BUSINESS_UNIT=NC_TYPE_HIST.BUSINESS_UNIT (+))  "
                                + "AND  (NONCONFORM.NCSN=NCLINE_C.NCSN (+))  "
                                + "AND  (NONCONFORM.BUSINESS_UNIT=NCLINE_C.BUSINESS_UNIT (+))  "
                                + "AND  (NONCONFORM.NCSN=NCLINE_D.NCSN (+))  "
                                + "AND  (NONCONFORM.BUSINESS_UNIT=NCLINE_D.BUSINESS_UNIT (+)) "
                                + "AND  (NONCONFORM.BUSINESS_UNIT = '"+businessUnit+"') ";
            if (custNum != null){
                sqlString += " AND (NONCONFORM.CUSTOMER_NUMBER = '"+custNum+"') ";
            }
            if (supplier != null){
                sqlString += " AND (NONCONFORM.NC_SUPPLIER = '"+supplier+"') ";
            }
            if (siteCode != null){
                sqlString += "AND (NONCONFORM.SITE_CODE = '"+siteCode+"') "
                            + "AND (NONCONFORM.NC_WHO_RESP = '"+loginID+"' "
                            + "OR NC_TYPE_HIST.ALLOW_PORTAL_VIEW_WO_CAUSE = 'T' "
                            + "OR (NC_TYPE_HIST.TYPE_SR_RATE = 'T' "
                                + "AND NC_TYPE_HIST.SR_CAUSE_CODE_USED_FROM_TAB = 'C' "
                                + "AND NCLINE_C.CA_CODE "
                                + "IN (SELECT CAUSE_CODE "
                                    + "FROM G_CAUSE_CODES "
                                    + "WHERE ALLOW_PORTAL_VIEW = 'T' "
                                    + "OR CHARGE_V = 'T')) "
                            + "OR (NC_TYPE_HIST.TYPE_SR_RATE = 'T' "
                            + "AND NC_TYPE_HIST.SR_CAUSE_CODE_USED_FROM_TAB = 'D' "
                            + "AND NCLINE_D.CAUSE_CODE "
                            + "IN (SELECT CAUSE_CODE "
                                + "FROM G_CAUSE_CODES "
                                + "WHERE ALLOW_PORTAL_VIEW = 'T' "
                                + "OR CHARGE_V = 'T')) "
                            + "OR (NC_TYPE_HIST.TYPE_SR_RATE = 'F' "
                            + "AND (NCLINE_D.CAUSE_CODE "
                                + "IN (Select CAUSE_CODE "
                                    + "FROM G_CAUSE_CODES "
                                    + "WHERE ALLOW_PORTAL_VIEW = 'T' "
                                    + "OR CHARGE_V = 'T')) "
                            + "OR (NCLINE_C.CA_CODE "
                                + "IN (SELECT CAUSE_CODE "
                                    + "FROM G_CAUSE_CODES "
                                    + "WHERE ALLOW_PORTAL_VIEW = 'T' "
                                    + "OR CHARGE_V = 'T')))) ";
            }
            //TODO add "User Avilable NC Types View List" stuff
            if (recordStatus != null){
                if (recordStatus.compareToIgnoreCase("Open")==0){
                    sqlString += " AND (NOT(NONCONFORM.CA_STATUS IN ('CLS,'VD')))";
                }
                else if (recordStatus.compareToIgnoreCase("ClosedInLast365")==0){
                    sqlString += " AND (NONCONFORM.NC_STATUS = 'CLS') AND (NC_DATE_CLS >= '"+date+"')";
                }
                else if (recordStatus.compareToIgnoreCase("All")==0){
                    sqlString += " AND (NOT NONCONFORM.CA_STATUS = 'VD')";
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