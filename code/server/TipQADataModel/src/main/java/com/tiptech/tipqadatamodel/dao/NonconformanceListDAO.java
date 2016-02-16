//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.NonconformanceListDTO;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class NonconformanceListDAO extends BaseDAO{
    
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
            sql.append(" N.NC_QTY_NC \n");
            if (serials != null ) {
                sql.append("FROM NONCONFORM N, NC_SERIAL_MASTER S \n");
                sql.append("WHERE N.NCSN = S.NCSN AND N.BUSINESS_UNIT = S.BUSINESS_UNIT \n");
                sql.append("AND S.SN IN (").append(serials).append(") AND N.NC_SERIALS = 'T' \n");
            } else {
                sql.append("FROM NONCONFORM N \n");
                sql.append("WHERE N.NC_SERIALS = 'F' \n");                
            }
            sql.append("AND ((N.WORK_ORDER = :orderNum) OR (N.NCSN IN (SELECT NCSN FROM NC_MULTIPLE_WORK_ORDERS NMWO WHERE NMWO.WORK_ORDER = :orderNum AND NMWO.BUSINESS_UNIT = :businessUnit))) \n");
            if (operation != null && "N".equalsIgnoreCase(atRework)){
                sql.append("AND N.OPERATION_CODE = :operation \n");
            }
            if (stepOrder != null){
                sql.append("AND N.STEP_ORDER = :stepOrder \n");
            }
            if (subStepOrder != null){
                sql.append("AND N.STEP_ORDER_SUB = :subStepOrder \n");
            }
            if (partNum != null){
                sql.append("AND N.NC_PN = :partNum \n");
            }
            sql.append("AND N.BUSINESS_UNIT = :businessUnit AND N.NC_STATUS <> 'VD' \n");
            if ("Y".equalsIgnoreCase(atRework)) {
                sql.append("AND N.NC_STATUS = 'WCL' \n");
            }
            sql.append("ORDER BY N.NCSN \n");
            //Get current session and create query:
            Session session = sessionFactory.getCurrentSession();
            SQLQuery query = session.createSQLQuery(sql.toString());
            //Add parameters in:
            query.setParameter("businessUnit", businessUnit);
            query.setParameter("masterBusinessUnit", masterBusinessUnit);
            query.setParameter("orderNum", orderNum);
            if (operation != null && "N".equalsIgnoreCase(atRework)){
                query.setParameter("operation", operation);
            }
            if (stepOrder != null){
                query.setParameter("stepOrder", stepOrder);
            }
            if (subStepOrder != null){
                query.setParameter("subStepOrder", subStepOrder);
            }
            if (partNum != null){
                query.setParameter("partNum", partNum);
            }
            List<Object[]> queryResponse = query.list();
            for (Object[] record : queryResponse){
                response.add(new NonconformanceListDTO(record));
            }
        }
        return response;
    }
}
