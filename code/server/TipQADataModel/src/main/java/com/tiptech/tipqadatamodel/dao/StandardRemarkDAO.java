//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.StandardRemarkDTO;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "IPStandardRemarkDAO")
@Transactional
public class StandardRemarkDAO extends BaseDAO{

    public List<StandardRemarkDTO> getStandardRemarks(String businessUnit, String masterBusinessUnit, String moduleType) throws Exception{
        if (businessUnit == null){
            return null;//Malformed input.
        }
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT SHORT_DESC, BUSINESS_UNIT, STANDARD_TEXT_MTSN, ATTACHMENT_GRP \n");
        sql.append("FROM G_STANDARD_TEXT \n");
        if ("IP".equals(moduleType)) {
            sql.append("WHERE APPLIES_TO_IP_CRITERIA = 'T' \n");        
        }
        if ("SN".equals(moduleType)) {
            sql.append("WHERE APPLIES_TO_SN_TEST_INSP = 'T' \n");        
        }

        sql.append("AND R_STATUS = 'A' \n");
        sql.append("AND BUSINESS_UNIT IN (:businessUnit, :masterBusinessUnit) \n");
        sql.append("ORDER BY SHORT_DESC \n");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        //Add parameters in:
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("masterBusinessUnit", masterBusinessUnit);
        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        List<StandardRemarkDTO> response = new ArrayList();
        //Convert query response to return type:
        for (Object[] queryResponse : queryResponseList) {
            response.add(new StandardRemarkDTO(queryResponse));
        }
        return response;
    }
}
