// LINT_TAG BD683F201D3E53EA894709281E11046DF64E820E9808579BDEBAB4A8CD4EE514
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
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "GPartGroupDAO")
public class GPartGroupDAO {
    
    final static Logger logger = LogManager.getLogger(GPartGroupDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Transactional
    public List<GPartGroup> getPartGroupForPartGroupQuery(List<String> businessUnitList, String partGroup, String partGroupDesc){
       Session session = sessionFactory.getCurrentSession();
       Criteria cr = session.createCriteria(GPartGroup.class);
       cr.add(Restrictions.in("businessUnit", businessUnitList));
       cr.add(Restrictions.eq("RStatus", "A"));
       cr.addOrder(Order.asc("partGroup"));
       if(!isNullorEmpty(partGroup)){
           cr.add(Restrictions.like("partGroup", partGroup));
       }
       if(!isNullorEmpty(partGroupDesc)){
           cr.add(Restrictions.like("partGroupDesc", partGroupDesc));
       }
       List<GPartGroup> gPartGroupList = cr.list();
       return gPartGroupList;
    }

    @Transactional
    public List<GPartGroup> getPartGroupForSaveOrUpdate(List<String> businessUnitList, String partGroup){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GPartGroup.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        if(!isNullorEmpty(partGroup)){
            cr.add(Restrictions.like("partGroup", partGroup));
        }
        cr.addOrder(Order.asc("partGroup"));
        List<GPartGroup> gPartGroupList = cr.list();
        return gPartGroupList;
    }
      
    @Transactional
    public List<GPartGroup> getPartGroupList(List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GPartGroup.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        List<GPartGroup> partGroup = cr.list();   
        return partGroup;
    }
    
    @Transactional
    public GPartGroup getPartGroup(String partGroup, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        return getPartGroup(session, partGroup, businessUnitList);
    }
    
    public GPartGroup getPartGroup(Session session, String partGroup, List<String> businessUnitList){
        Criteria cr = session.createCriteria(GPartGroup.class);
        cr.add(Restrictions.eq("partGroup", partGroup));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        GPartGroup partGroups = (GPartGroup) cr.uniqueResult();   
        return partGroups;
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
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GPartGroupToClauseRel.class);
        cr.add(Restrictions.eq("partGroup", partGroup));
        cr.add(Restrictions.eq("clauseCode", clauseCode));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        GPartGroupToClauseRel gPartGroupToClauseRel = (GPartGroupToClauseRel) cr.uniqueResult();   
        return gPartGroupToClauseRel;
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
    public PartGroupDTO getPartGroupAsDTO(String partGroup, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GPartGroup.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        if(!isNullorEmpty(partGroup)){
            cr.add(Restrictions.eq("partGroup", partGroup));
        }
        cr.add(Restrictions.eq("RStatus", "A"));
        GPartGroup partGroupData = (GPartGroup)cr.uniqueResult();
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
        Criteria cr = session.createCriteria(GPartGroup.class);
        if(!isNullorEmpty(req.getClauseCode())){
            DetachedCriteria detachedCr = DetachedCriteria.forClass(GPartGroupToClauseRel.class);
            detachedCr.add(Restrictions.in("businessUnit", businessUnitList));
            if(req.getClauseCode().contains("_") || req.getClauseCode().contains("%"))
            {
                detachedCr.add(Restrictions.like("clauseCode", req.getClauseCode()));
            }
            else{
                detachedCr.add(Restrictions.eq("clauseCode", req.getClauseCode()));
            }
            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("partGroup")));
            cr.add(Subqueries.propertyIn("partGroup", detachedCr));
        }
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        if(!isNullorEmpty(req.getPartGroup())){
            if(req.getPartGroup().contains("_") || req.getPartGroup().contains("%"))
            {
                cr.add(Restrictions.like("partGroup", req.getPartGroup()));
            }
            else{
                cr.add(Restrictions.eq("partGroup", req.getPartGroup()));
            }
        }
        if(!isNullorEmpty(req.getPartGroupDesc())){
            if(req.getPartGroupDesc().contains("_") || req.getPartGroupDesc().contains("%"))
            {
                cr.add(Restrictions.like("partGroupDesc", req.getPartGroupDesc()));
            }
            else{
                cr.add(Restrictions.eq("partGroupDesc", req.getPartGroupDesc()));
            }
        }
        if(!isNullorEmpty(req.getRStatus())) {
            cr.add(Restrictions.eq("RStatus", req.getRStatus()));
        }
        List<GPartGroup> partGroups = cr.list();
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

