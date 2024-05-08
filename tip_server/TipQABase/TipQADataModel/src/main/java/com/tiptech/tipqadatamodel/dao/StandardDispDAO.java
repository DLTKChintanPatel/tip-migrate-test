/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.StandardDispDTO;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "StandardDispDAO")
@Transactional
//JPC 3/7/16 ID#31955 Standard Disposition.
public class StandardDispDAO extends BaseDAO {

    public List<StandardDispDTO> getStandardDisp(String businessUnit, String masterBusinessUnit, boolean useNcFactoryRelationship, String factoryCode) throws Exception{
        if (businessUnit == null){
            return null;//Malformed input.
        }
        StringBuilder sql = new StringBuilder(2048);
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query;
        List<StandardDispDTO> response = new ArrayList();
        if (useNcFactoryRelationship) {
            sql.append("SELECT G.SHORT_DESC, G.BUSINESS_UNIT, G.STAND_DISP_MTSN, G.ATTACHMENT_GRP, N.FACTORY_CODE ");
            sql.append("FROM G_STANDARD_DISP G, NC_STD_DSP_TO_FCT N ");
            sql.append("WHERE G.UNIQUESN = N.UNIQUESN AND N.FACTORY_CODE = :factoryCode ");
            sql.append("AND N.ORIG_BUSINESS_UNIT = G.BUSINESS_UNIT ");  //JPC 3/10/16 ID#31955 use ORIG_BUSINESS_UNIT as they key along with uniquesn.
            sql.append("AND G.BUSINESS_UNIT IN (:businessUnit, :masterBusinessUnit) ");
            sql.append("ORDER BY N.FACTORY_CODE, G.SHORT_DESC");
            
            query = session.createSQLQuery(sql.toString());
            query.setParameter("factoryCode", factoryCode);
            query.setParameter("businessUnit", businessUnit);
            query.setParameter("masterBusinessUnit", masterBusinessUnit);
        } else {
            //Build the query string:
            sql.append("SELECT SHORT_DESC, BUSINESS_UNIT, STAND_DISP_MTSN, ATTACHMENT_GRP, '' as FACTORY_CODE \n");
            sql.append("FROM G_STANDARD_DISP ");
            sql.append("WHERE R_STATUS = 'A' ");
            sql.append("AND BUSINESS_UNIT IN (:businessUnit, :masterBusinessUnit) ");
            sql.append("ORDER BY SHORT_DESC ");
            //Get current session and create query:
            query = session.createSQLQuery(sql.toString());
            //Add parameters in:
            query.setParameter("businessUnit", businessUnit);
            query.setParameter("masterBusinessUnit", masterBusinessUnit);
        }
        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        //Convert query response to return type:
        for (Object[] queryResponse : queryResponseList) {
            response.add(new StandardDispDTO(queryResponse));
        }            
        return response;
    }
}
