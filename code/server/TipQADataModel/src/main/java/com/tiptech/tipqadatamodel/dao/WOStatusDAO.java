//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.WOIPRecordsDTO;
import com.tiptech.tipqadatamodel.dto.WONCRecordsDTO;
import com.tiptech.tipqadatamodel.dto.WOTCRecordsDTO;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class WOStatusDAO extends BaseDAO{
    
    public List<WOIPRecordsDTO> getWOIPRecords(String businessUnit, String masterBusinessUnit, String orderNum, String operation, String stepOrder, String subStepOrder, List<String> serials, String partNum){
        if (businessUnit == null || masterBusinessUnit == null || orderNum == null){
            return null;//Malformed input.
        }
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT T.SERIAL_NUM, IP.IPSN, IP.INSP_STATUS, IP.OPERATION_CODE, IP.STEP_ORDER, IP.STEP_ORDER_SUB, IP.DATE_INSP, IP.STARTED_BY, IP.DATE_COMPLETED, IP.INSP_BY, IP.PART_NUMBER, ( \n");
        sql.append("    SELECT PART_DESC \n");
        sql.append("    FROM G_ITEM_MASTER \n");
        sql.append("    WHERE IP.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER \n");
        sql.append("    AND BUSINESS_UNIT IN (:businessUnit,:masterBusinessUnit)) \n");
        sql.append("    AS PART_DESC, N.NCNUMBER, N.NC_STATUS \n");
        sql.append("FROM IP_RECORD IP \n");
        sql.append("INNER JOIN IP_TRANSACT T ON (IP.IPSN = T.IPSN AND IP.BUSINESS_UNIT = T.BUSINESS_UNIT) \n");
        sql.append("LEFT OUTER JOIN NONCONFORM N ON ( \n");
        sql.append("(N.MOD_LINK_FROM = 'IP' AND N.MOD_LINK_SN = IP.IPSN AND N.BUSINESS_UNIT = IP.BUSINESS_UNIT) OR (N.NCSN = T.CHILD_NCSN AND N.BUSINESS_UNIT = IP.BUSINESS_UNIT)) \n");
        sql.append("WHERE IP.WORK_ORDER = :orderNum \n");
        if (operation != null){
            sql.append("AND IP.OPERATION_CODE = :operation \n");
        }
        if (stepOrder != null){
            sql.append("AND IP.STEP_ORDER = :stepOrder \n");
        }
        if (subStepOrder != null){
            sql.append("AND IP.STEP_ORDER_SUB = :subStepOrder \n");
        }
        if (partNum != null){
            sql.append("AND IP.PART_NUMBER = :partNum \n");
        }
        if (serials != null){
            String serialStr = "";
            for (int i=0; i<serials.size(); i++){
                if (i<serials.size()-1){
                    serialStr = serialStr+"'"+serials.get(i)+"', ";
                } else {
                    serialStr = serialStr+"'"+serials.get(i)+"'";
                }
            }
            sql.append("AND T.SERIAL_NUM IN (").append(serialStr).append(") \n");
        }
        sql.append("ORDER BY IP.IPSN \n");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        //Add parameters in:
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("masterBusinessUnit", masterBusinessUnit);
        query.setParameter("orderNum", orderNum);
        if (operation != null){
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
        List<WOIPRecordsDTO> response = new ArrayList();
        for (Object[] record : queryResponse){
            response.add(new WOIPRecordsDTO(record));
        }
        return response;
    }
    
    public List<WONCRecordsDTO> getWONCRecords(String businessUnit, String masterBusinessUnit, String orderNum, String operation, String stepOrder, String subStepOrder, List<String> serials, String partNum){
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        return null;
    }
        
    public List<WOTCRecordsDTO> getWOTCRecords(String businessUnit, String masterBusinessUnit, String orderNum, String operation, String stepOrder, String subStepOrder, List<String> serials, String partNum){
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        return null;
    }
}
