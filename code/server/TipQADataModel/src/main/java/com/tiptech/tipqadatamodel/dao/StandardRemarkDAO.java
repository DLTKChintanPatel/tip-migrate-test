//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GStandardText;
import com.tiptech.tipqadatamodel.dto.StandardRemarkDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "StandardRemarkDAO")
@Transactional
public class StandardRemarkDAO extends BaseDAO{

    public List<StandardRemarkDTO> getStandardRemarks(List<String> businessUnits, String moduleType) throws Exception{
        if (businessUnits == null){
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
        sql.append("AND BUSINESS_UNIT IN :businessUnits \n");
        sql.append("ORDER BY SHORT_DESC \n");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        //Add parameters in:
        query.setParameterList("businessUnits", businessUnits);
        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        List<StandardRemarkDTO> response = new ArrayList();
        //Convert query response to return type:
        for (Object[] queryResponse : queryResponseList) {
            response.add(new StandardRemarkDTO(queryResponse));
        }
        return response;
    }
    
    public List<GStandardText> getStandardText(List<String> businessUnits, String shortDesc, String moduleType){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria( GStandardText.class );
        if(!StringHelper.isNullorEmpty(shortDesc)){
           if(shortDesc.contains("%") || shortDesc.contains("_")){
               cr.add(Restrictions.like("shortDesc", shortDesc));
           }else{
               cr.add(Restrictions.eq("shortDesc", shortDesc));
           }
        }
        cr.add( Restrictions.eq( moduleType, "T" ) );
        cr.add( Restrictions.in( "businessUnit", businessUnits ) );
        cr.add( Restrictions.eq( "RStatus", "A" ) );
        List<GStandardText> response = cr.list();
        return response;
    }
}
