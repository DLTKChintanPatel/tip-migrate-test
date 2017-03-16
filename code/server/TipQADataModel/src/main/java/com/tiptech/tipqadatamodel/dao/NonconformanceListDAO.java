//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.NonconformanceListDTO;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "NonconformanceListDAO")
@Transactional
public class NonconformanceListDAO extends BaseDAO{
    
    final static Logger logger = LogManager.getLogger(NonconformanceListDAO.class);
    
    public List<NonconformanceListDTO> getNonconformanceList(String atRework, String businessUnit, String masterBusinessUnit, String serials, String orderNum, String operation, String stepOrder, String subStepOrder, String partNum) throws Exception{
        List<NonconformanceListDTO> response = new ArrayList();

        if (businessUnit != null && orderNum != null) {
            //Build the query string:
            StringBuilder sql = new StringBuilder(2048);
            sql.append("SELECT ");
            if (serials != null ) {
                sql.append("S.SN, ");
            } else {
                sql.append("'' as SN, ");
            }
            sql.append("N.NCNUMBER, N.NC_STATUS, N.OPERATION_CODE, N.STEP_ORDER, N.STEP_ORDER_SUB, N.NC_DATE_CREAT, N.NC_INSPECTOR, N.NC_DATE_CLS, N.WHO_MODIFIED, N.NC_PN, ( \n");
            sql.append("    SELECT PART_DESC \n");
            sql.append("    FROM G_ITEM_MASTER \n");
            sql.append("    WHERE N.NC_PN = G_ITEM_MASTER.PART_NUMBER AND BUSINESS_UNIT IN (:businessUnit, :masterBusinessUnit)) AS PART_DESC, \n");
            sql.append(" N.NC_QTY_NC, N.NC_SUMMARY, N.NC_WHO_RESP, N.NCSN, NT.ACTIVATE_DISPOSITION_MANAGER \n");  //JPC 3/9/16 ID31952 Added NC_SUMMARY.  //mob 3/10/16 #31960: Added NC_WHO_RESP
            if (serials != null ) {
                sql.append("FROM NONCONFORM N, NC_SERIAL_MASTER S, NC_TYPE_HIST NT \n");
                sql.append("WHERE N.NCSN = S.NCSN AND N.BUSINESS_UNIT = S.BUSINESS_UNIT \n");
                sql.append("AND S.SN IN (").append(serials).append(") AND N.NC_SERIALS = 'T' \n");
            } else {
                sql.append("FROM NONCONFORM N, NC_TYPE_HIST NT \n");
                sql.append("WHERE N.NC_SERIALS = 'F' \n");                
            }
            sql.append("AND ((N.WORK_ORDER = :orderNum) OR (N.NCSN IN (SELECT NCSN FROM NC_MULTIPLE_WORK_ORDERS NMWO WHERE NMWO.WORK_ORDER = :orderNum AND NMWO.BUSINESS_UNIT = :businessUnit))) \n");
            sql.append("AND N.NC_TYPE = NT.TYPE_CODE AND N.NC_TYPE_REV = NT.TYPE_REV AND NT.BUSINESS_UNIT = :businessUnit \n");
            if ("N".equalsIgnoreCase(atRework)) {
                sql.append("AND ((NC_STATUS = 'NEW' AND OPERATION_CODE = :operation AND STEP_ORDER = :stepOrder AND STEP_ORDER_SUB = :subStepOrder) ");
                sql.append("OR ");
                sql.append("(NC_STATUS IN ('WD', 'WA','SPR','WA','WPD') AND HOLD_OPERATION_CODE = :operation AND HOLD_STEP_ORDER = :stepOrder AND HOLD_STEP_ORDER_SUB = :subStepOrder) ");
                sql.append("OR ");
                sql.append("(NC_STATUS IN ('WCL', 'CLS') AND ");
                sql.append("  ((REWORK_OPERATION_CODE = :operation AND REWORK_STEP_ORDER = :stepOrder AND REWORK_STEP_ORDER_SUB = :subStepOrder) ");
                sql.append("  OR ");
                sql.append("  (((REWORK_OPERATION_CODE IS NULL OR REWORK_OPERATION_CODE = '') AND (REWORK_STEP_ORDER IS NULL ) AND (REWORK_STEP_ORDER_SUB IS NULL)) ");
                sql.append("    AND HOLD_OPERATION_CODE = :operation AND HOLD_STEP_ORDER = :stepOrder AND HOLD_STEP_ORDER_SUB = :subStepOrder)))");
                sql.append("    OR ");
                sql.append("(NC_STATUS = 'WCA' AND NT.MOVE_CCA_TO_CLS = 'T' AND HOLD_OPERATION_CODE = :operation AND HOLD_STEP_ORDER = :stepOrder AND HOLD_STEP_ORDER_SUB = :subStepOrder) ");
                sql.append("    OR ");
                sql.append("(NC_STATUS = 'WCA' AND NT.MOVE_CCA_TO_CLS = 'F' AND ");
                sql.append("  ((REWORK_OPERATION_CODE = :operation AND REWORK_STEP_ORDER = :stepOrder AND REWORK_STEP_ORDER_SUB = :subStepOrder) ");
                sql.append("  OR ");
                sql.append("  (((REWORK_OPERATION_CODE IS NULL OR REWORK_OPERATION_CODE = '') AND (REWORK_STEP_ORDER IS NULL ) AND (REWORK_STEP_ORDER_SUB IS NULL)) ");
                sql.append("    AND HOLD_OPERATION_CODE = :operation AND HOLD_STEP_ORDER = :stepOrder AND HOLD_STEP_ORDER_SUB = :subStepOrder))))");
            } 
          
            if (partNum != null){
                sql.append("AND N.NC_PN = :partNum \n");
            }
            sql.append("AND N.BUSINESS_UNIT = :businessUnit AND N.NC_STATUS <> 'VD' \n");
            if ("Y".equalsIgnoreCase(atRework)) {
                sql.append("AND N.NC_STATUS = 'WCL' \n");
            }
            sql.append("UNION \n"); //mwi 10/19/2016 - 32653 - add in records for the work order that have the disposition manager active
            sql.append("SELECT ");
            if (serials != null ) {
                sql.append("S.SN, ");
            } else {
                sql.append("'' as SN, ");
            }
            sql.append("N.NCNUMBER, N.NC_STATUS, N.OPERATION_CODE, N.STEP_ORDER, N.STEP_ORDER_SUB, N.NC_DATE_CREAT, N.NC_INSPECTOR, N.NC_DATE_CLS, N.WHO_MODIFIED, N.NC_PN, ( \n");
            sql.append("    SELECT PART_DESC \n");
            sql.append("    FROM G_ITEM_MASTER \n");
            sql.append("    WHERE N.NC_PN = G_ITEM_MASTER.PART_NUMBER AND BUSINESS_UNIT IN (:businessUnit, :masterBusinessUnit)) AS PART_DESC, \n");
            sql.append(" N.NC_QTY_NC, N.NC_SUMMARY, N.NC_WHO_RESP, N.NCSN, NT.ACTIVATE_DISPOSITION_MANAGER \n");
            if (serials != null ) {
                sql.append("FROM NONCONFORM N, NC_SERIAL_MASTER S, NC_TYPE_HIST NT \n");
                sql.append("WHERE N.NCSN = S.NCSN AND N.BUSINESS_UNIT = S.BUSINESS_UNIT \n");
                sql.append("AND S.SN IN (").append(serials).append(") AND N.NC_SERIALS = 'T' \n");
            } else {
                sql.append("FROM NONCONFORM N, NC_TYPE_HIST NT \n");
                sql.append("WHERE N.NC_SERIALS = 'F' \n");                
            }
            sql.append("AND ((N.WORK_ORDER = :orderNum) OR (N.NCSN IN (SELECT NCSN FROM NC_MULTIPLE_WORK_ORDERS NMWO WHERE NMWO.WORK_ORDER = :orderNum AND NMWO.BUSINESS_UNIT = :businessUnit))) \n");
            sql.append("AND N.NC_TYPE IN (SELECT TYPE_CODE FROM NC_TYPE_HIST WHERE ACTIVATE_DISPOSITION_MANAGER = 'T' AND TYPE_REV = N.NC_TYPE_REV AND BUSINESS_UNIT IN (:businessUnit, :masterBusinessUnit)) \n");
            sql.append("AND N.NC_TYPE = NT.TYPE_CODE AND N.NC_TYPE_REV = NT.TYPE_REV AND NT.BUSINESS_UNIT = :businessUnit \n");
            if (partNum != null){
                sql.append("AND N.NC_PN = :partNum \n");
            }
            sql.append("AND N.BUSINESS_UNIT = :businessUnit AND N.NC_STATUS <> 'VD' \n");
            if ("Y".equalsIgnoreCase(atRework)) {
                sql.append("AND N.NC_STATUS = 'WCL' \n");
            }
            
            sql.append("ORDER BY NCSN \n");
            //Get current session and create query:
            Session session = sessionFactory.getCurrentSession();
            SQLQuery query = session.createSQLQuery(sql.toString());
            //Add parameters in:
            query.setParameter("businessUnit", businessUnit);
            query.setParameter("masterBusinessUnit", masterBusinessUnit);
            query.setParameter("orderNum", orderNum);
            if ("N".equalsIgnoreCase(atRework)) {
                query.setParameter("operation", operation);            
                query.setParameter("stepOrder", stepOrder);
                query.setParameter("subStepOrder", subStepOrder);
            }
//            if (operation != null && "N".equalsIgnoreCase(atRework)){
//                query.setParameter("operation", operation);
//            }
//            if (stepOrder != null){
//                query.setParameter("stepOrder", stepOrder);
//            }
//            if (subStepOrder != null){
//                query.setParameter("subStepOrder", subStepOrder);
//            }
            if (partNum != null){
                query.setParameter("partNum", partNum);
            }
            
            logger.log(Level.DEBUG, "The query information is : "+ sql.toString());
            logger.log(Level.DEBUG, 
                " BUSINESS_UNIT=" + businessUnit + " MBU=" + masterBusinessUnit + " orderNum="+ orderNum + "operation=" + operation + " stepOrder=" + stepOrder + " subStepOrder=" + subStepOrder);
            
            List<Object[]> queryResponse = query.list();
            for (Object[] record : queryResponse){
                response.add(new NonconformanceListDTO(record));
            }
        }
        return response;
    }
    //mwi 6/6/2016 #31965 - returns a list of open (have not been closed or voided) nonconformances
    public List<NonconformanceListDTO> getOpenNcData(String businessUnit, String masterBusinessUnit, String orderNum, String serialNumber) throws Exception{
        List<NonconformanceListDTO> response = new ArrayList();

        if (businessUnit != null) {
            //Build the query string:
            StringBuilder sql = new StringBuilder(2048);
            sql.append("SELECT ");
            sql.append(" S.SN, N.NCNUMBER, N.NC_STATUS, N.OPERATION_CODE, N.STEP_ORDER, N.STEP_ORDER_SUB, N.NC_DATE_CREAT, N.NC_INSPECTOR, N.NC_DATE_CLS, N.WHO_MODIFIED, N.NC_PN, \n");
            sql.append("    (SELECT PART_DESC \n");
            sql.append("    FROM G_ITEM_MASTER \n");
            sql.append("    WHERE N.NC_PN = G_ITEM_MASTER.PART_NUMBER AND BUSINESS_UNIT IN (:businessUnit, :masterBusinessUnit)) AS PART_DESC, \n");
            sql.append(" N.NC_QTY_NC, N.NC_SUMMARY, N.NC_WHO_RESP, N.NCSN, T.ACTIVATE_DISPOSITION_MANAGER \n");  
            sql.append("FROM NONCONFORM N \n");
            sql.append("LEFT OUTER JOIN NC_SERIAL_MASTER S \n");
            sql.append("  ON S.NCSN = N.NCSN \n");
            sql.append("  AND S.BUSINESS_UNIT = N.BUSINESS_UNIT, \n"); 
            sql.append("NC_TYPE T \n");           
            sql.append("WHERE N.BUSINESS_UNIT = :businessUnit \n");
            sql.append("AND T.BUSINESS_UNIT = N.BUSINESS_UNIT \n");
            sql.append("AND T.TYPE_REV = N.NC_TYPE_REV \n");
            sql.append("AND N.NC_TYPE = T.TYPE_CODE \n");
            sql.append("AND ((N.WORK_ORDER = :orderNum) OR (N.NCSN IN ( \n");
            sql.append("    SELECT NCSN \n");
            sql.append("    FROM NC_MULTIPLE_WORK_ORDERS NMWO \n");
            sql.append("    WHERE NMWO.WORK_ORDER = :orderNum \n");
            sql.append("    AND NMWO.BUSINESS_UNIT = :businessUnit))) \n");
            sql.append("AND S.SN = :serialNumber \n");
            sql.append("AND N.NC_SERIALS = 'T' \n");
            sql.append("AND N.NC_STATUS NOT IN ('CLS', 'VD') \n");
            sql.append("AND T.ALLOW_MULTI_IP_POPULATE = 'T' \n");   //Only return nonconformances with NC types which allow multiple IPs.
            sql.append("ORDER BY N.NCSN \n");

            //Get current session and create query:
            Session session = sessionFactory.getCurrentSession();
            SQLQuery query = session.createSQLQuery(sql.toString());
            //Add parameters in:
            query.setParameter("businessUnit", businessUnit);
            query.setParameter("orderNum", orderNum);
            query.setParameter("serialNumber", serialNumber);
            query.setParameter("masterBusinessUnit", masterBusinessUnit);
                        
            logger.log(Level.DEBUG, "The query information is : "+ sql.toString());
            logger.log(Level.DEBUG, 
                " BUSINESS_UNIT=" + businessUnit + " MASTER_BUSINESS_UNIT =" + masterBusinessUnit);
            
            List<Object[]> queryResponse = query.list();
            for (Object[] record : queryResponse){
                response.add(new NonconformanceListDTO(record));
            }
        }
        return response;
    }
}
