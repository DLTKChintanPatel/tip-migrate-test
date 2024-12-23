// LINT_TAG A0EB8350445C592B8951C3158B1CA0DECC52EE21CF0D1302949B6D56293A1CE7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GPartCriticality;
import com.tiptech.tipqadatamodel.domain.GPartCriticality;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.FindFormPartCriticalityRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormPartCriticalityResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartCriticalityDeleteOrReactivateRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartCriticalityListRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.List;

import static java.util.Objects.isNull;

/**
 *
 * @author mob
 */

@Repository(value = "PartCriticalityDAO")
@Transactional
public class PartCriticalityDAO extends BaseDAO {
    
    public GPartCriticality getPartCriticality(String partCiticality, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "partCriticalityCode", partCiticality));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        return querySingle(session, GPartCriticality.class, conditions);
    }
    
    public List<GPartCriticality> getPartCriticalityList(List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        List<GPartCriticality> partCriticalityList = queryList(GPartCriticality.class, conditions, session);
        return partCriticalityList;
    }
    
        public List<FindFormPartCriticalityResponseDTO> getPartCriticalityList(FindFormPartCriticalityRequestDTO req, List<String> businessUnitList) {
        List<FindFormPartCriticalityResponseDTO> response = new ArrayList<FindFormPartCriticalityResponseDTO>();
        
        if(req.getBusinessUnit() != null) {
            StringBuilder sql = new StringBuilder(512);
            sql.append("SELECT PART_CRITICALITY.PART_CRITICALITY_CODE, \n");
            sql.append("PART_CRITICALITY.PART_CRITICALITY_DESC, \n");
            sql.append("PART_CRITICALITY.BUSINESS_UNIT ");
            sql.append("FROM G_PART_CRITICALITY PART_CRITICALITY ");
            sql.append("WHERE PART_CRITICALITY.BUSINESS_UNIT IN (:businessUnit) ");
            if(req.getPartCriticalityCode() != null) {
                if(req.getPartCriticalityCode().contains("%")) {
                   sql.append("AND PART_CRITICALITY.PART_CRITICALITY_CODE LIKE :partCriticalityCode ");
                } else {
                    sql.append("AND PART_CRITICALITY.PART_CRITICALITY_CODE = :partCriticalityCode ");
                }
            }
            if(req.getDescription() != null) {
                if(req.getDescription().contains("%")) {
                    sql.append("AND PART_CRITICALITY.PART_CRITICALITY_DESC LIKE :description ");
                } else {
                    sql.append("AND PART_CRITICALITY.PART_CRITICALITY_DESC = :description ");
                }

            }
            if(req.getrStatus() != null) {
                sql.append("AND PART_CRITICALITY.R_STATUS = :rStatus ");
            }
                
            sql.append("ORDER BY PART_CRITICALITY.PART_CRITICALITY_CODE \n");

            Session session = sessionFactory.getCurrentSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            
            query.setParameterList("businessUnit", businessUnitList);
            if(req.getPartCriticalityCode() != null) {
                query.setParameter("partCriticalityCode", req.getPartCriticalityCode());
            }
            if(req.getDescription() != null) {
                query.setParameter("description", req.getDescription());
            }
            if(req.getrStatus() != null) {
                query.setParameter("rStatus", req.getrStatus());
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

    public List<GPartCriticality> listPartCriticalities(List<String> businessUnits, PartCriticalityListRequestDTO req) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GPartCriticality> criteria = builder.createQuery(GPartCriticality.class);
        Root<GPartCriticality> root = criteria.from(GPartCriticality.class);
        final List<Predicate> predicates = new ArrayList<>(5);
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        
        if(!StringHelper.isNullorEmpty(req.getRStatus())) {
            predicates.add(builder.equal(root.get("RStatus"), req.getRStatus()));
        }
        
        if(!StringHelper.isNullorEmpty(req.getPartCriticalityCode())){
            if(req.getPartCriticalityCode().contains("%") || req.getPartCriticalityCode().contains("_")){
                predicates.add(builder.like(root.get("partCriticalityCode"), req.getPartCriticalityCode()));
            }else{
                predicates.add(builder.equal(root.get("partCriticalityCode"), req.getPartCriticalityCode()));
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getPartCriticalityDesc())){
            if(req.getPartCriticalityDesc().contains("%") || req.getPartCriticalityDesc().contains("_")){
                predicates.add(builder.like(root.get("partCriticalityDesc"), req.getPartCriticalityDesc()));
            }else{
                predicates.add(builder.equal(root.get("partCriticalityDesc"), req.getPartCriticalityDesc()));
            }
        }
        
        criteria.orderBy(builder.asc(root.get("partCriticalityCode")));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GPartCriticality> partCriticalities = session.createQuery(criteria).getResultList();
        if(isNull(partCriticalities)) {
            return new ArrayList<>();
        } else {
            return partCriticalities;
        }
    }
    
    public void updateSavePartCriticality(GPartCriticality partCriticality, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        if(isNew) {
            partCriticality.setRStatus("A");
            session.save(partCriticality);
        } else {
            session.update(partCriticality);
        }
    }
    
    public BaseDTO deleteOrReactivatePartCriticality(PartCriticalityDeleteOrReactivateRequestDTO request) {
        BaseDTO response = new BaseDTO();
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GPartCriticality> criteria = builder.createQuery(GPartCriticality.class);
        Root<GPartCriticality> root = criteria.from(GPartCriticality.class);
        final List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(root.get("businessUnit"), request.getBusinessUnit()));
        predicates.add(builder.equal(root.get("partCriticalityCode"), request.getPartCriticalityCode()));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GPartCriticality> recordList = session.createQuery(criteria).getResultList();
        if(!isNull(recordList) && !recordList.isEmpty()) {
            GPartCriticality record = recordList.get(0);
            if("A".equals(record.getRStatus())) {
                record.setRStatus("I");
            } else {
                record.setRStatus("A");
            }
            record.setRevisedBy(request.getLoginId());
            record.setDateRevised(request.getCurrentDate());
            session.update(record);
        } else {
            response.setMessage("PART_CRITICALITY_CODE_NOT_FOUND");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    public GPartCriticality getPartCriticality(String partCriticalityCode, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "partCriticalityCode", partCriticalityCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(GPartCriticality.class, conditions);
    }

    public List<GPartCriticality> getGPartCriticalities(List<String> businessUnitList, String rStatus){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if (!StringHelper.isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }
        List<GPartCriticality> gPartCriticalities = queryList(GPartCriticality.class, conditions, session);
        return gPartCriticalities;
    }
}
