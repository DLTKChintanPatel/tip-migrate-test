//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.TraceableConfigurationListDTO;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class TraceableConfigurationListDAO extends BaseDAO{
    
    public List<TraceableConfigurationListDTO> getTraceableConfigurationList(String businessUnit, String masterBusinessUnit, String orderNum, String serials) throws Exception{
        if (businessUnit == null || masterBusinessUnit == null || orderNum == null || serials == null){
            return null;//Malformed input.
        }
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT SN_UPPER_LEVEL.UL_SERIAL_NUMBER, SN_UPPER_LEVEL.UL_OPERATION, SN_UPPER_LEVEL.IS_CONFIG_COMPLETE, SN_UPPER_LEVEL.DEVICE_APPROVED, SN_UPPER_LEVEL.DATE_MODIFIED, SN_UPPER_LEVEL.WHO_MODIFIED, SN_UPPER_LEVEL.UL_PART_NUMBER, G_ITEM_MASTER.PART_DESC \n");
        sql.append("FROM SN_UPPER_LEVEL, G_ITEM_MASTER \n");
        sql.append("WHERE (SN_UPPER_LEVEL.UL_PART_NUMBER = G_ITEM_MASTER.PART_NUMBER) \n");
        sql.append("AND (G_ITEM_MASTER.BUSINESS_UNIT IN (:businessUnit, :masterBusinessUnit)) \n");
        sql.append("AND (SN_UPPER_LEVEL.BUSINESS_UNIT = :businessUnit) \n");
        sql.append("AND (SN_UPPER_LEVEL.WORK_ORDER = :orderNum) \n");
        sql.append("AND (SN_UPPER_LEVEL.UL_SERIAL_NUMBER IN (").append(serials).append("))");
        sql.append("AND (SN_UPPER_LEVEL.R_STATUS = 'A')");
        sql.append("ORDER BY SN_UPPER_LEVEL.UL_PART_NUMBER, SN_UPPER_LEVEL.UL_SERIAL_NUMBER");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        //Add parameters in:
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("masterBusinessUnit", masterBusinessUnit);
        query.setParameter("orderNum", orderNum);
        List<Object[]> queryResponse = query.list();
        List<TraceableConfigurationListDTO> response = new ArrayList();
        for (Object[] record : queryResponse){
            response.add(new TraceableConfigurationListDTO(record));
        }
        return response;
    }
}
