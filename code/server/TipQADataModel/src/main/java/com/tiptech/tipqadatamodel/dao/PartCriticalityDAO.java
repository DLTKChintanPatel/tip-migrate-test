/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GPartCriticality;
import com.tiptech.tipqadatamodel.dto.FindFormPartCriticalityRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormPartCriticalityResponseDTO;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author mob
 */

@Repository(value = "PartCriticalityDAO")
@Transactional
public class PartCriticalityDAO extends BaseDAO {
    
    public GPartCriticality getPartCriticality(String partCiticality, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
                
        Criteria cr = session.createCriteria(GPartCriticality.class);
        cr.add(Restrictions.eq("partCriticalityCode", partCiticality));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        
        return (GPartCriticality) cr.uniqueResult();
    }
    
    public List<GPartCriticality> getPartCriticalityList(List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
                
        Criteria cr = session.createCriteria(GPartCriticality.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        
        List<GPartCriticality> partCriticalityList = cr.list();
        return partCriticalityList;
    }
    
        public List<FindFormPartCriticalityResponseDTO> getPartCriticalityList(FindFormPartCriticalityRequestDTO req) {
        List<FindFormPartCriticalityResponseDTO> response = new ArrayList<FindFormPartCriticalityResponseDTO>();
        
        if(req.getBusinessUnit() != null) {
            StringBuilder sql = new StringBuilder(512);
            sql.append("SELECT PART_CRITICALITY.PART_CRITICALITY_CODE, \n");
            sql.append("PART_CRITICALITY.PART_CRITICALITY_DESC, \n");
            sql.append("PART_CRITICALITY.BUSINESS_UNIT ");
            sql.append("FROM G_PART_CRITICALITY PART_CRITICALITY ");
            sql.append("WHERE PART_CRITICALITY.BUSINESS_UNIT = :businessUnit ");
            if(req.getPartCriticalityCode() != null) {
                sql.append("AND PART_CRITICALITY.PART_CRITICALITY_CODE = :partCriticalityCode ");
            }
            if(req.getDescription() != null) {
                sql.append("AND PART_CRITICALITY.PART_CRITICALITY_DESC = :description ");
            }
                
            sql.append("ORDER BY PART_CRITICALITY.G_PART_CRITICALITY_PK \n");

            Session session = sessionFactory.getCurrentSession();
            SQLQuery query = session.createSQLQuery(sql.toString());
            
            query.setParameter("businessUnit", req.getBusinessUnit());
            if(req.getPartCriticalityCode() != null) {
                query.setParameter("partCriticalityCode", req.getPartCriticalityCode());
            }
            if(req.getDescription() != null) {
                query.setParameter("description", req.getDescription());
            }
            
            List<Object[]> queryResponse = query.list();

            for (Object item[] : queryResponse) {
                FindFormPartCriticalityResponseDTO partCriticality = new FindFormPartCriticalityResponseDTO();
                partCriticality.setPartCriticalityCode((String)item[0]);
                partCriticality.setDescription((String)item[1]);
                partCriticality.setBusinessUnit((String)item[2]);
                response.add(partCriticality);
            }
        }
        
        return response;
    }
}
