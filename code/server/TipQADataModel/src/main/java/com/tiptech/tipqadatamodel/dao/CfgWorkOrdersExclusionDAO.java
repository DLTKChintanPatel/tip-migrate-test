
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.WorkOrdersExclusionResponseDTO;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "CfgWorkOrdersExclusionDAO")
@Transactional
public class CfgWorkOrdersExclusionDAO extends BaseDAO{
    
   
       public List<WorkOrdersExclusionResponseDTO> getWorkOrderExclued(String aWorkOrderType, String aBusinessUnit, String aHostOrganization) {
        StringBuilder sql = new StringBuilder(512);
          sql = new StringBuilder(512);
            sql.append("SELECT  WORK_ORDER_TYPE, BUSINESS_UNIT, HOST_ORGANIZATION  FROM\n" +
                        "  CFG_WORK_ORDERS_EXCLUSION \n" +
                        " WHERE\n" +                 
                        " WORK_ORDER_TYPE   = :workOrderType\n" +
                        " AND BUSINESS_UNIT   = :businessUnit\n" + 
                        " AND HOST_ORGANIZATION  = :hostOrganization");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("workOrderType", aWorkOrderType);
        query.setParameter("hostOrganization", aHostOrganization);
        query.setParameter("businessUnit", aBusinessUnit);
            
        List<WorkOrdersExclusionResponseDTO> response = new ArrayList<>();
        List<Object[]> queryResult = query.list();
        for(int i=0; i<queryResult.size(); i++){
            WorkOrdersExclusionResponseDTO listItem = new WorkOrdersExclusionResponseDTO();
            listItem.setWorkOrderType((String)queryResult.get(i)[0]);
            listItem.setBusinessUnit((String)queryResult.get(i)[1]);
            listItem.setHostOrganization((String)queryResult.get(i)[2]);
            response.add(listItem);
        }
        return response;
    }
    
}
