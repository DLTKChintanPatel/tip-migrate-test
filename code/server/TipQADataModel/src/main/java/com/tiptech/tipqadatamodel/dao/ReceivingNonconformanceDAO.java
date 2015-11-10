//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.Nonconform;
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
public class ReceivingNonconformanceDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public List<Nonconform> getReceivingNonconformances(String businessUnit, String custNum, String supplier, String siteCode, String loginID, String userAvailNCTypes, RecordStatus recordStatus, String date) {
        try {
            //Base query:
            StringBuilder sql = new StringBuilder(2048);
            sql.append("SELECT distinct * ");
            sql.append("FROM NONCONFORM n, NC_TYPE_HIST, NCLINE_C, NCLINE_D ");
            sql.append("WHERE (n.NC_TYPE=NC_TYPE_HIST.TYPE_CODE (+)) ");
            sql.append("AND  (n.NC_TYPE_REV=NC_TYPE_HIST.TYPE_REV (+))  ");
            sql.append("AND  (n.BUSINESS_UNIT=NC_TYPE_HIST.BUSINESS_UNIT (+))  ");
            sql.append("AND  (n.NCSN=NCLINE_C.NCSN (+))  ");
            sql.append("AND  (n.BUSINESS_UNIT=NCLINE_C.BUSINESS_UNIT (+))  ");
            sql.append("AND  (n.NCSN=NCLINE_D.NCSN (+))  ");
            sql.append("AND  (n.BUSINESS_UNIT=NCLINE_D.BUSINESS_UNIT (+)) ");
            sql.append("AND  (n.BUSINESS_UNIT = :BUSINESS_UNIT) ");
            //Now we append additional filters based on session information:
            if (custNum != null){
                sql.append(" AND (n.CUSTOMER_NUMBER = :CUST_NUM) ");
            }
            if (supplier != null){
                sql.append(" AND (n.NC_SUPPLIER = :SUPPLIER) ");
            }
            if (siteCode != null){
                sql.append("AND (n.SITE_CODE = :SITE_CODE) ");
                sql.append("AND (n.NC_WHO_RESP = :LOGIN_ID ");
                sql.append("OR NC_TYPE_HIST.ALLOW_PORTAL_VIEW_WO_CAUSE = 'T' ");
                    sql.append("OR (NC_TYPE_HIST.TYPE_SR_RATE = 'T' ");
                    sql.append("AND NC_TYPE_HIST.SR_CAUSE_CODE_USED_FROM_TAB = 'C' ");
                    sql.append("AND NCLINE_C.CA_CODE ");
                    sql.append("IN (SELECT CAUSE_CODE ");
                        sql.append("FROM G_CAUSE_CODES ");
                        sql.append("WHERE ALLOW_PORTAL_VIEW = 'T' ");
                        sql.append("OR CHARGE_V = 'T')) ");
                    sql.append("OR (NC_TYPE_HIST.TYPE_SR_RATE = 'T' ");
                    sql.append("AND NC_TYPE_HIST.SR_CAUSE_CODE_USED_FROM_TAB = 'D' ");
                    sql.append("AND NCLINE_D.CAUSE_CODE ");
                    sql.append("IN (SELECT CAUSE_CODE ");
                        sql.append("FROM G_CAUSE_CODES ");
                        sql.append("WHERE ALLOW_PORTAL_VIEW = 'T' ");
                        sql.append("OR CHARGE_V = 'T')) ");
                    sql.append("OR (NC_TYPE_HIST.TYPE_SR_RATE = 'F' ");
                    sql.append("AND (NCLINE_D.CAUSE_CODE ");
                        sql.append("IN (Select CAUSE_CODE ");
                            sql.append("FROM G_CAUSE_CODES ");
                            sql.append("WHERE ALLOW_PORTAL_VIEW = 'T' ");
                            sql.append("OR CHARGE_V = 'T')) ");
                    sql.append("OR (NCLINE_C.CA_CODE ");
                    sql.append("IN (SELECT CAUSE_CODE ");
                        sql.append("FROM G_CAUSE_CODES ");
                        sql.append("WHERE ALLOW_PORTAL_VIEW = 'T' ");
                        sql.append("OR CHARGE_V = 'T')))) ");
            }
            //TODO add "User Avilable NC Types View List" stuff
            switch (recordStatus){
                case Open:
                    sql.append(" AND (NOT(n.NC_STATUS IN ('CLS','VD')))");
                    break;
                case ClosedInLast365:
                    sql.append(" AND (n.NC_STATUS = 'CLS') AND (NC_DATE_CLS >= :DATE)");
                    break;
                case All:
                    sql.append(" AND (NOT n.NC_STATUS = 'VD')");
                    break;
                default://Do nothing.
            }
            Session session = sessionFactory.getCurrentSession();
            SQLQuery query = session.createSQLQuery(sql.toString());
            query.addEntity(Nonconform.class);
            //Set up the sql bindings:
            query.setParameter("BUSINESS_UNIT", businessUnit);
            if (custNum != null){
                query.setParameter("CUST_NUM", custNum);
            }
            if (supplier != null){
                query.setParameter("SUPPLIER", supplier);
            }
            if (siteCode != null){
                query.setParameter("SITE_CODE", siteCode);
                query.setParameter("LOGIN_ID", loginID);
            }
            if (recordStatus.toString().compareToIgnoreCase("ClosedInLast365")==0){
                query.setParameter("DATE", date);
            }
            List nonconformances = query.list();
            return nonconformances;
        }
        catch (Exception e){
            throw e;
        }
    }

    public void setSessionFactory(SessionFactory sessionFactory) {
        this.sessionFactory = sessionFactory;
    }
}