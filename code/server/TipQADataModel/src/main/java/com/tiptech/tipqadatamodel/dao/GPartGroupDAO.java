// LINT_TAG AD1F7510E8C06CC7F62D512E7BE83B29FFAAF022B7BA06F2405C7BAFDF54BF04
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GPartGroup;
import com.tiptech.tipqadatamodel.domain.GPartGroupToClauseRel;
import com.tiptech.tipqadatamodel.dto.PartGroupClauseCodeRelationDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupListRequestDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import jakarta.persistence.criteria.Subquery;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "GPartGroupDAO")
public class GPartGroupDAO extends BaseDAO{
    
    final static Logger logger = LogManager.getLogger(GPartGroupDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Transactional
    public List<GPartGroup> getPartGroupForPartGroupQuery(List<String> businessUnitList, String partGroup, String partGroupDesc){
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        if(!isNullorEmpty(partGroup)) {
            if(partGroup.contains("%") || partGroup.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "partGroup", partGroup));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "partGroup", partGroup));
            }
        }
        if(!isNullorEmpty(partGroupDesc)){
            conditions.add(new QueryCondition(ConditionType.LIKE, "partGroupDesc", partGroupDesc));
        }
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "partGroup"));
        return queryList(GPartGroup.class, conditions, orders);
    }

    @Transactional
    public List<GPartGroup> getPartGroupForSaveOrUpdate(List<String> businessUnitList, String partGroup){
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if(!isNullorEmpty(partGroup)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "partGroup", partGroup));
        }
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "partGroup"));
        return queryList(GPartGroup.class, conditions, orders);
    }
      
    @Transactional
    public List<GPartGroup> getPartGroupList(List<String> businessUnitList){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(GPartGroup.class, conditions);
    }
    
    @Transactional
    public GPartGroup getPartGroup(String partGroup, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        return getPartGroup(session, partGroup, businessUnitList);
    }
    
    public GPartGroup getPartGroup(Session session, String partGroup, List<String> businessUnitList){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "partGroup", partGroup));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        return querySingle(session, GPartGroup.class, conditions);
    }
    
    @Transactional
    public List<PartGroupClauseCodeRelationDTO> listPartGroupClauseCodeRelations(String partGroup, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        return listPartGroupClauseCodeRelations(session, partGroup, businessUnitList);
    }
    
    public List<PartGroupClauseCodeRelationDTO> listPartGroupClauseCodeRelations(Session session, String partGroup, List<String> businessUnitList){
        if (isNullorEmpty(partGroup) || businessUnitList == null || businessUnitList.isEmpty()) {
            throw new IllegalArgumentException("Commodity Code and Business Unit Input cannot be NULL or Empty");
        }
        List<PartGroupClauseCodeRelationDTO> partGroupClauseCodeRelationDTOs = new ArrayList<>();
        try {
            StringBuilder nativeQueryStr = new StringBuilder(500);
            nativeQueryStr.append(" SELECT DISTINCT ");
            nativeQueryStr.append(" GPartGroupToClauseRel.PART_GROUP as partGroup, ");
            nativeQueryStr.append(" GPartGroupToClauseRel.CLAUSE_CODE as clauseCode, ");
            nativeQueryStr.append(" GPartGroupToClauseRel.BUSINESS_UNIT as businessUnit, ");
            nativeQueryStr.append(" GPartGroupToClauseRel.ORIG_BUSINESS_UNIT as origBusinessUnit, ");
            nativeQueryStr.append(" GClauseCode.CLAUSE_DESC as clauseDesc, ");
            nativeQueryStr.append(" GClauseCode.CLAUSE_MTSN as clauseMtsn, ");
            nativeQueryStr.append(" GClauseCode.ATTACHMENT_GRP as attachmentGrp ");
            nativeQueryStr.append(" FROM G_PART_GROUP_TO_CLAUSE_REL GPartGroupToClauseRel");
            nativeQueryStr.append(" INNER JOIN G_CLAUSE_CODE GClauseCode ON GPartGroupToClauseRel.CLAUSE_CODE = GCLauseCode.CLAUSE_CODE ");
            nativeQueryStr.append("    AND GCLauseCode.BUSINESS_UNIT = GPartGroupToClauseRel.ORIG_BUSINESS_UNIT ");
            nativeQueryStr.append(" WHERE ");
            nativeQueryStr.append(" GPartGroupToClauseRel.PART_GROUP like (:PARTGROUP) ");
            nativeQueryStr.append(" AND GPartGroupToClauseRel.BUSINESS_UNIT IN (:BULIST) ");
            
            NativeQuery partGroupToClauseRelQuery = session.createNativeQuery(nativeQueryStr.toString());
            partGroupToClauseRelQuery.setParameter("PARTGROUP", partGroup);
            partGroupToClauseRelQuery.setParameterList("BULIST", businessUnitList);
            List<Object[]> queryResults = (List<Object[]>)partGroupToClauseRelQuery.list();
            if (queryResults != null && !queryResults.isEmpty()) {
                for (Object[] queryResult : queryResults) {
                    PartGroupClauseCodeRelationDTO partGroupClauseCodeRelationDTO = new PartGroupClauseCodeRelationDTO();
                    partGroupClauseCodeRelationDTO.setPartGroup((String) queryResult[0]);
                    partGroupClauseCodeRelationDTO.setClauseCode((String) queryResult[1]);
                    partGroupClauseCodeRelationDTO.setBusinessUnit((String) queryResult[2]);
                    partGroupClauseCodeRelationDTO.setOrigBusinessUnit((String) queryResult[3]);
                    partGroupClauseCodeRelationDTO.setClauseDesc((String) queryResult[4]);
                    partGroupClauseCodeRelationDTO.setClauseMtsn( queryResult[5] != null ? ((BigDecimal) queryResult[5]).longValue() : 0L);
                    partGroupClauseCodeRelationDTO.setAttachmentGrp( queryResult[6] != null ? ((BigDecimal) queryResult[6]).longValue() : 0L);
                    partGroupClauseCodeRelationDTOs.add(partGroupClauseCodeRelationDTO);
                }
            }
        } catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
            throw ex;
        }
        return partGroupClauseCodeRelationDTOs;
    }
    
    @Transactional
    public PartGroupClauseCodeRelationDTO getPartGroupClauseCodeRelation(String partGroup, String clauseCode, List<String> businessUnitList){
        if (isNullorEmpty(partGroup) || isNullorEmpty(clauseCode) || businessUnitList == null || businessUnitList.isEmpty()) {
            throw new IllegalArgumentException("Commodity Code, Clause Code and Business Unit Input cannot be NULL or Empty");
        }
        PartGroupClauseCodeRelationDTO partGroupClauseCodeRelationDTO = null;
        try {
            StringBuilder nativeQueryStr = new StringBuilder(500);
            nativeQueryStr.append(" SELECT DISTINCT ");
            nativeQueryStr.append(" GPartGroupToClauseRel.PART_GROUP as partGroup, ");
            nativeQueryStr.append(" GPartGroupToClauseRel.CLAUSE_CODE as clauseCode, ");
            nativeQueryStr.append(" GPartGroupToClauseRel.BUSINESS_UNIT as businessUnit, ");
            nativeQueryStr.append(" GPartGroupToClauseRel.ORIG_BUSINESS_UNIT as origBusinessUnit, ");
            nativeQueryStr.append(" GClauseCode.CLAUSE_DESC as clauseDesc, ");
            nativeQueryStr.append(" GClauseCode.CLAUSE_MTSN as clauseMtsn, ");
            nativeQueryStr.append(" GClauseCode.ATTACHMENT_GRP as attachmentGrp ");
            nativeQueryStr.append(" FROM ");
            nativeQueryStr.append(" G_PART_GROUP_TO_CLAUSE_REL GPartGroupToClauseRel, G_CLAUSE_CODE GClauseCode ");
            nativeQueryStr.append(" WHERE ");
            nativeQueryStr.append(" GPartGroupToClauseRel.PART_GROUP = (:PARTGROUP) ");
            nativeQueryStr.append(" GPartGroupToClauseRel.CLAUSE_CODE = (:CLAUSE_CODE) ");
            nativeQueryStr.append(" AND GPartGroupToClauseRel.CLAUSE_CODE = GCLauseCode.CLAUSE_CODE ");
            nativeQueryStr.append(" AND GPartGroupToClauseRel.BUSINESS_UNIT IN (:BULIST) ");
            Session session = sessionFactory.getCurrentSession();
            NativeQuery partGroupToClauseRelQuery = session.createNativeQuery(nativeQueryStr.toString());
            partGroupToClauseRelQuery.setParameter("PARTGROUP", partGroup);
            partGroupToClauseRelQuery.setParameter("CLAUSE_CODE", clauseCode);
            partGroupToClauseRelQuery.setParameterList("BULIST", businessUnitList);
            Object[] queryResult = (Object[])partGroupToClauseRelQuery.uniqueResult();
            if (queryResult != null) {
                partGroupClauseCodeRelationDTO = new PartGroupClauseCodeRelationDTO();
                partGroupClauseCodeRelationDTO.setPartGroup((String) queryResult[0]);
                partGroupClauseCodeRelationDTO.setClauseCode((String) queryResult[1]);
                partGroupClauseCodeRelationDTO.setBusinessUnit((String) queryResult[2]);
                partGroupClauseCodeRelationDTO.setOrigBusinessUnit((String) queryResult[3]);
                partGroupClauseCodeRelationDTO.setClauseDesc((String) queryResult[4]);
                partGroupClauseCodeRelationDTO.setClauseMtsn(((BigDecimal) queryResult[5]).longValue());
                partGroupClauseCodeRelationDTO.setAttachmentGrp(((BigDecimal) queryResult[6]).longValue());
            }
        } catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
            throw ex;
        }
        return partGroupClauseCodeRelationDTO;
    }
    
    @Transactional
    public GPartGroupToClauseRel getGPartGroupToClauseRel(String partGroup, String clauseCode, List<String> businessUnitList){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "partGroup", partGroup));
        conditions.add(new QueryCondition(ConditionType.EQ, "clauseCode", clauseCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(GPartGroupToClauseRel.class, conditions);
    }
    
    public void updateSaveGPartGroupToClauseRel(GPartGroupToClauseRel gPartGroupToClauseRel, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                session.save(gPartGroupToClauseRel);
            }
            else{
                session.update(gPartGroupToClauseRel);
            }

            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }
    
    public void deleteGPartGroupToClauseRel(GPartGroupToClauseRel gPartGroupToClauseRel) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.delete(gPartGroupToClauseRel);

            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }
    
    @Transactional
    public PartGroupDTO getPartGroupAsDTO(String partGroup, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        if(!isNullorEmpty(partGroup)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "partGroup", partGroup));
        }
        GPartGroup partGroupData = querySingle(GPartGroup.class, conditions);

        PartGroupDTO partGroupDTO = null;
        if(partGroupData != null) {
            partGroupDTO = new PartGroupDTO();
            partGroupDTO.setGPartGroupPk(partGroupData.getGPartGroupPk());
            partGroupDTO.setPartGroup(partGroupData.getPartGroup());
            partGroupDTO.setPartGroupDesc(partGroupData.getPartGroupDesc());
            partGroupDTO.setRStatus(partGroupData.getRStatus());
            partGroupDTO.setBusinessUnit(partGroupData.getBusinessUnit());
            partGroupDTO.setRevisedBy(partGroupData.getRevisedBy());
            partGroupDTO.setDateRevised(partGroupData.getDateRevised());
        }
        return partGroupDTO;
    }

    @Transactional
    public List<PartGroupDTO> listPartGroups(PartGroupListRequestDTO req, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GPartGroup> criteria = builder.createQuery(GPartGroup.class);
        Root<GPartGroup> root = criteria.from(GPartGroup.class);
        List<Predicate> predicates = new ArrayList<>();

        if(!isNullorEmpty(req.getClauseCode())){
            Subquery<String> subquery = criteria.subquery(String.class);
            Root<GPartGroupToClauseRel> subRoot = subquery.from(GPartGroupToClauseRel.class);
            List<Predicate> subPredicates = new ArrayList<>();
            subPredicates.add(builder.in(subRoot.get("businessUnit")).value(businessUnitList));
            if(req.getClauseCode().contains("_") || req.getClauseCode().contains("%")) {
                subPredicates.add(builder.like(subRoot.get("clauseCode"), req.getClauseCode()));
            } else {
                subPredicates.add(builder.equal(subRoot.get("clauseCode"), req.getClauseCode()));
            }
            subquery.select(subRoot.get("partGroup"))
                    .where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])))
                    .groupBy(subRoot.get("partGroup"));
            predicates.add(builder.in(root.get("partGroup")).value(subquery));
        }
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        if(!isNullorEmpty(req.getPartGroup())){
            if(req.getPartGroup().contains("_") || req.getPartGroup().contains("%"))
            {
                predicates.add(builder.like(root.get("partGroup"), req.getPartGroup()));
            }
            else{
                predicates.add(builder.equal(root.get("partGroup"), req.getPartGroup()));
            }
        }
        if(!isNullorEmpty(req.getPartGroupDesc())){
            if(req.getPartGroupDesc().contains("_") || req.getPartGroupDesc().contains("%"))
            {
                predicates.add(builder.like(builder.lower(root.get("partGroupDesc")), req.getPartGroupDesc().toLowerCase()));
            }
            else{
                predicates.add(builder.equal(builder.lower(root.get("partGroupDesc")), req.getPartGroupDesc().toLowerCase()));
            }
        }
        if(!isNullorEmpty(req.getRStatus())) {
            predicates.add(builder.equal(root.get("RStatus"), req.getRStatus()));
        }
        criteria.select(root)
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GPartGroup> partGroups = session.createQuery(criteria).getResultList();
        List<PartGroupDTO> partGroupDTOs = new ArrayList<>();
        if(partGroups != null && !partGroups.isEmpty()) {
            for(GPartGroup partGroup : partGroups) {
                PartGroupDTO partGroupDTO = new PartGroupDTO();
                partGroupDTO.setGPartGroupPk(partGroup.getGPartGroupPk());
                partGroupDTO.setPartGroup(partGroup.getPartGroup());
                partGroupDTO.setPartGroupDesc(partGroup.getPartGroupDesc());
                partGroupDTO.setRStatus(partGroup.getRStatus());
                partGroupDTO.setBusinessUnit(partGroup.getBusinessUnit());
                partGroupDTO.setDateRevised(partGroup.getDateRevised());
                partGroupDTO.setRevisedBy(partGroup.getRevisedBy());
                partGroupDTOs.add(partGroupDTO);
            }
        }
        return partGroupDTOs;
    }
    
    @Transactional
    public void updateSaveGPartGroup(GPartGroup gPartGroup, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                gPartGroup.setRStatus("A");
                session.save(gPartGroup);
            }
            else{
                session.update(gPartGroup);
            }

            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }
    
    @Transactional
    public List<GPartGroupToClauseRel> getGPartGroupToClauseRelList(
            String partGroup, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GPartGroupToClauseRel> criteria
                = builder.createQuery(GPartGroupToClauseRel.class);
        Root<GPartGroupToClauseRel> root
                = criteria.from(GPartGroupToClauseRel.class);
        List<Predicate> predicates = new ArrayList<>();

        predicates.add(builder.equal(root.get("partGroup"), partGroup));
        predicates.add(builder.or(
                builder.equal(root.get("businessUnit"), businessUnit),
                builder.equal(root.get("origBusinessUnit"), businessUnit)
        ));

        criteria.select(root)
                .where(builder
                        .and(predicates
                                .toArray(new Predicate[predicates.size()])));
        return session.createQuery(criteria).list();
    }
}

