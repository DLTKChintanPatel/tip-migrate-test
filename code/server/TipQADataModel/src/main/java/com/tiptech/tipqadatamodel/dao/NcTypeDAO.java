// LINT_TAG 969B00389249990E2C22009BAF84407C52001BDB97A078DFF7869723B88DB5A8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CaTypeHist;
import com.tiptech.tipqadatamodel.domain.NcApprovals;
import com.tiptech.tipqadatamodel.domain.NcTypDefCdRel;
import com.tiptech.tipqadatamodel.domain.NcTypDisCdRel;
import com.tiptech.tipqadatamodel.domain.NcType;
import com.tiptech.tipqadatamodel.domain.NcTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.NcTypeCcCdRel;
import com.tiptech.tipqadatamodel.domain.NcTypeExt;
import com.tiptech.tipqadatamodel.domain.NcTypeExtHist;
import com.tiptech.tipqadatamodel.domain.NcTypeHist;
import com.tiptech.tipqadatamodel.domain.NcTypeTaskPlanTemplate;
import com.tiptech.tipqadatamodel.dto.NcTypeExtDTO;
import com.tiptech.tipqadatamodel.dto.NcTypeHistDTO;
import com.tiptech.tipqadatamodel.dto.RecordIdentityInfo;
import com.tiptech.tipqadatamodel.dto.TaskPlanTemplateForNcTypeDTO;
import com.tiptech.tipqadatamodel.dto.CaRelationDTO;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.hibernate.type.StandardBasicTypes;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.*;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static java.util.Objects.isNull;

/**
 *
 * @author lgh
 */

@Repository(value = "NcTypeDAO")
@Transactional
public class NcTypeDAO extends BaseDAO {
    
    final static Logger logger = LogManager.getLogger(NcTypeDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private UtilDAO utilDAO;
    
    private List<NcTypeExtDTO> ncTypeToNcTypeExtList(List<NcType> ncTypeList) {
        List<NcTypeExtDTO> resList = new ArrayList<>();
        if(isNull(ncTypeList) || ncTypeList.isEmpty()){
            return resList;
        }
        
        for(NcType ncType: ncTypeList){
            NcTypeExtDTO record = new NcTypeExtDTO();
            PropertyHelper.copyProperties(ncType, record);
            NcTypeExt ext = ncType.getNcTypeExt();
            if(ext == null) {
                ext = new NcTypeExt();
            }
            String[] exclude = { "ncTypePk", "businessUnit", "typeCode" };
            PropertyHelper.copyProperties(ext, record, exclude);
            record.setIsCommentRevised("F");
            record.setIsAttachmentModified("F");
            record.setCommentText("");
            if(record.getNotiTempltApproved() == null) {
                record.setNotiTempltApproved("Default NC Escalation Template");
            }
            if(record.getNotiTempltAssigned() == null) {
                record.setNotiTempltAssigned("Default NC Escalation Template");
            }
            if(record.getNotiTempltEscalation() == null) {
                record.setNotiTempltEscalation("Default NC Escalation Template");
            }
            if(record.getNotiTempltReassigned() == null) {
                record.setNotiTempltReassigned("Default NC Notification Template");
            }
            if(record.getNotiTempltTaskCompleted() == null) {
                record.setNotiTempltTaskCompleted("Default NC Escalation Template");
            }
            if(record.getNotiTempltWarnUser() == null) {
                record.setNotiTempltWarnUser("Default NC Escalation Template");
            }
            resList.add(record);
        }
        
        return resList;
    }
    
    public NcType getNcType(String aTypeCode, long aTypeRev, String aBusinessUnit) {
        NcType ncType;
        
        if (aTypeRev > 0) {
            NcTypeHist ncTypeHist = getNcTypeHist(aTypeCode, aTypeRev, aBusinessUnit);
            ncType = new NcType();
            BeanUtils.copyProperties(ncTypeHist, ncType, PropertyHelper.getNullPropertyNames(ncTypeHist));
        } else { //lgh 12/9/2015: get current type from NC_TYPE
            Session session = sessionFactory.getCurrentSession();
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "typeCode", aTypeCode));
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", aBusinessUnit));
            ncType = querySingle(session, NcType.class, conditions);
        }
        return ncType;
    }
    
    public NcType getNcType(Session session, String aTypeCode, long aTypeRev, String aBusinessUnit) {
        NcType ncType;
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "typeCode", aTypeCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", aBusinessUnit));
        ncType = querySingle(session, NcType.class, conditions);
        
        return ncType;
    }
    
    public NcTypeExtDTO getNcTypeExtDTO(String aTypeCode, long aTypeRev, String aBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getNcTypeExtDTO(session, aTypeCode, aTypeRev, aBusinessUnit);
    }
    
    public NcTypeExtDTO getNcTypeExtDTO(Session session, String aTypeCode, long aTypeRev, String aBusinessUnit) {
        NcTypeExtDTO response = new NcTypeExtDTO();
        NcType ncType;
        NcTypeExt ncTypeExt = null;

        if(aTypeRev > 0) {
            NcTypeHist ncTypeHist = this.getNcTypeHist(session, aTypeCode, aTypeRev, aBusinessUnit);
            if(ncTypeHist == null) {
                return response;
            }
            PropertyHelper.copyProperties(ncTypeHist, response, PropertyHelper.getNullPropertyNames(ncTypeHist));
            NcTypeExtHist ext = ncTypeHist.getNcTypeExtHist();
            if (ext == null) {
                ext = new NcTypeExtHist();
            }
            String[] exclude = {"ncTypeHistPk", "ncTypePk", "typeRev", "businessUnit", "typeCode" };
            PropertyHelper.copyProperties(ext, response, exclude );
            
        } else { 
            //get current type from NC_TYPE
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "typeCode", aTypeCode));
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", aBusinessUnit));
            ncType = querySingle(session, NcType.class, conditions);
            
            if (ncType != null) {
                ncTypeExt = ncType.getNcTypeExt();
                if (ncTypeExt == null) {
                    ncTypeExt = new NcTypeExt();
                }
                ncTypeExt.setBusinessUnit(aBusinessUnit);
                ncTypeExt.setTypeCode(aTypeCode);
                ncTypeExt.setNcType(ncType);
                ncType.setNcTypeExt(ncTypeExt);
                session.saveOrUpdate(ncType);
                PropertyHelper.copyProperties(ncType, response);
                String[] exclude = {"ncTypePk", "businessUnit", "typeCode"};
                PropertyHelper.copyProperties(ncTypeExt, response, exclude);

            }
        }
        return response;
    }

    public List<NcTypeExtDTO> getNcTypeList(List<String> businessUnitList) {
        return  getNcTypeList(businessUnitList, null);
    }

    public List<NcTypeExtDTO> getNcTypeList(List<String> businessUnitList, List<String> allowedNcTypes) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<NcType> criteriaQuery = builder.createQuery(NcType.class);
        Root<NcType> root = criteriaQuery.from(NcType.class);
        List<Predicate> predicates = new ArrayList<>();

        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        if(!isNull(allowedNcTypes) && !allowedNcTypes.isEmpty()) {
            predicates.add(builder.in(root.get("typeCode")).value(allowedNcTypes));
        }
        Expression<Integer> caseExpression = builder.<Integer>selectCase()
                .when(builder.isNull(root.get("typeOrder")), 1)
                .otherwise(0);
        criteriaQuery.orderBy(
                builder.asc(caseExpression),
                builder.asc(root.get("typeOrder")),
                builder.asc(root.get("typeCode"))
        );

        criteriaQuery.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<NcType> ncTypeList = session.createQuery(criteriaQuery).getResultList();

        List<NcTypeExtDTO> resultList = ncTypeToNcTypeExtList(ncTypeList);
        return resultList;
    }
    
    public NcTypeHistDTO getLatestNcTypeHistForBu(String typeCode, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        return getLatestNcTypeHistForBu(session, typeCode, businessUnit);
    }

    public NcTypeHistDTO getLatestNcTypeHistForBu(Session session, String typeCode, String busUnit){
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<NcTypeHist> criteria = builder.createQuery(NcTypeHist.class);
        Root<NcTypeHist> root = criteria.from(NcTypeHist.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        predicates.add(builder.equal(root.get("typeCode"), typeCode));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.desc(root.get("typeRev")));
        
        List<NcTypeHist> typeList = session.createQuery(criteria).setMaxResults(1).getResultList();
        
        if(!typeList.isEmpty()) {
            NcTypeHistDTO dto = new NcTypeHistDTO();
            NcTypeHist ncTypeHist = typeList.get(0);
            PropertyHelper.copyProperties(ncTypeHist, dto);
            NcTypeExtHist ext = ncTypeHist.getNcTypeExtHist();
            if ( ext == null) {
                ext = new NcTypeExtHist();
            }
            String[] exclude = {"ncTypeHistPk", "ncTypePk", "typeRev", "businessUnit", "typeCode" };
            PropertyHelper.copyProperties(ext, dto, exclude);
            return dto;
        } else {
            return null;
        }
        
    }
      
    public NcTypeHistDTO getNcTypeHistForBu(String typeCode, Long typeRev, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        return getNcTypeHistForBu(session, typeCode, typeRev, businessUnit);
    }

    public NcTypeHistDTO getNcTypeHistForBu(Session session, String typeCode, Long typeRev, String busUnit){
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<NcTypeHist> criteria = builder.createQuery(NcTypeHist.class);
        Root<NcTypeHist> root = criteria.from(NcTypeHist.class);

        final List<Predicate> predicates = new ArrayList<>(3);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        predicates.add(builder.equal(root.get("typeCode"), typeCode));
        predicates.add(builder.equal(root.get("typeRev"), typeRev));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        
        List<NcTypeHist> typeList = session.createQuery(criteria).setMaxResults(1).getResultList();
        
        if(!typeList.isEmpty()) {
            NcTypeHistDTO dto = new NcTypeHistDTO();
            NcTypeHist ncTypeHist = typeList.get(0);
            PropertyHelper.copyProperties(ncTypeHist, dto);
            NcTypeExtHist ext = ncTypeHist.getNcTypeExtHist();
            if ( ext == null) {
                ext = new NcTypeExtHist();
            }
            String[] exclude = {"ncTypeHistPk", "ncTypePk", "typeRev", "businessUnit", "typeCode" };
            PropertyHelper.copyProperties(ext, dto, exclude);
            return dto;
        } else {
            return null;
        }
        
    }
    
    public NcTypeHist getNcTypeHist(String aTypeCode, long aTypeRev, String aBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        NcTypeHist ncTypeHist = this.getNcTypeHist(session, aTypeCode, aTypeRev, aBusinessUnit); 
        return ncTypeHist;
    }
    
    public NcTypeHist getNcTypeHist(Session session, String aTypeCode, long aTypeRev, String aBusinessUnit) {
        if(session == null){
            session = sessionFactory.getCurrentSession();
        }
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "typeCode", aTypeCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "typeRev", aTypeRev));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", aBusinessUnit));
        NcTypeHist ncTypeHist = querySingle(session, NcTypeHist.class, conditions);
        return ncTypeHist;
    }
    
    public NcTypeHistDTO getNcTypeHistRecord(String aTypeCode, long aTypeRev, List<String> aBusinessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "typeCode", aTypeCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "typeRev", aTypeRev));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", aBusinessUnitList));
        NcTypeHist ncTypeHist = querySingle(session, NcTypeHist.class, conditions);
        
        NcTypeHistDTO dto = new NcTypeHistDTO();
        PropertyHelper.copyProperties(ncTypeHist, dto);
        NcTypeExtHist ext = ncTypeHist.getNcTypeExtHist();
        if ( ext == null) {
            ext = new NcTypeExtHist();
        }
        String[] exclude = {"ncTypeHistPk", "ncTypePk", "typeRev", "businessUnit", "typeCode" };
        PropertyHelper.copyProperties(ext, dto, exclude);
        
        return dto;
    }
    
    public List<NcTypeHist> getNcTypeHistoryList(String typeCode, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "typeCode", typeCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        List<NcTypeHist> ncTypeHistList = queryList(NcTypeHist.class, conditions, session);
        return ncTypeHistList;
    }

    public List<NcTypeHist> getNcTypeHistoryList(List<String> businessUnitList, List<String> viewAllowedNcTypes) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if(!isNull(viewAllowedNcTypes)) {
            conditions.add(new QueryCondition(ConditionType.IN, "typeCode", viewAllowedNcTypes));
        }
        List<NcTypeHist> ncTypeHistList = queryList(NcTypeHist.class, conditions, session);

        return ncTypeHistList;
    }
    
    public List<NcApprovals> getNcApprovalsByType(String typeCode, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncType", typeCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<NcApprovals> ncApprovalsList = queryList(NcApprovals.class, conditions, session);
        return ncApprovalsList;
    }
    
    public List<TaskPlanTemplateForNcTypeDTO> getTaskPlanTemplateListForNcType(String typeCode, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<TaskPlanTemplateForNcTypeDTO> criteria = builder.createQuery(TaskPlanTemplateForNcTypeDTO.class);
        Root<NcTypeTaskPlanTemplate> root = criteria.from(NcTypeTaskPlanTemplate.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(root.get("ncType"), typeCode));

        criteria.multiselect(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        return session.createQuery(criteria).getResultList();
    }
    
    public void updateSaveNcApproval(NcApprovals ncApproval, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                session.save(ncApproval);
            }
            else{
                session.update(ncApproval);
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
    
    public void deleteNcApproval(NcApprovals ncApproval) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.delete(ncApproval);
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
   
    public void updateSaveTaskPlanTemplateRelation(TaskPlanTemplateForNcTypeDTO relation, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                NcTypeTaskPlanTemplate actualRelation = new NcTypeTaskPlanTemplate();
                actualRelation.setNcTypeTaskPlanTemplatePk(0);
                actualRelation.setNcType(relation.getNcType());
                actualRelation.setDisposition(relation.getDisposition());
                actualRelation.setTemplateName(relation.getTemplateName());
                actualRelation.setBusinessUnit(relation.getBusinessUnit());
                actualRelation.setWhoModified(relation.getWhoModified());
                actualRelation.setDateModified(relation.getDateModified());
                actualRelation.setOrigBusinessUnit(relation.getOrigBusinessUnit());
                session.save(actualRelation);
            }
            else{
                List<QueryCondition> conditions = new ArrayList<>();
                conditions.add(new QueryCondition(ConditionType.EQ, "ncTypeTaskPlanTemplatePk", relation.getNcTypeTaskPlanTemplatePk().longValue()));
                NcTypeTaskPlanTemplate actualRelation = querySingle(session, NcTypeTaskPlanTemplate.class, conditions);
                if(actualRelation != null) {
                    actualRelation.setDisposition(relation.getDisposition());
                    actualRelation.setTemplateName(relation.getTemplateName());
                    actualRelation.setWhoModified(relation.getWhoModified());
                    actualRelation.setDateModified(relation.getDateModified());
                    actualRelation.setOrigBusinessUnit(relation.getOrigBusinessUnit());
                    session.update(actualRelation);
                }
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
    
    public void deleteTaskPlanTemplateRelation(TaskPlanTemplateForNcTypeDTO relation) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "ncTypeTaskPlanTemplatePk", relation.getNcTypeTaskPlanTemplatePk().longValue()));
            NcTypeTaskPlanTemplate actualRelation = querySingle(session, NcTypeTaskPlanTemplate.class, conditions);
            session.delete(actualRelation);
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
    
    public NcApprovals getNcApprovalsByTypeDispositionAndApprovalGrp(String typeCode, String businessUnit, String disposition, String locateCode, String approvalGroup){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "ncType", typeCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "disposition", disposition));
        conditions.add(new QueryCondition(ConditionType.EQ, "approvalGroup", approvalGroup));
        if(!StringHelper.isNullorEmpty(locateCode)){
            conditions.add(new QueryCondition(ConditionType.EQ, "locateCode", locateCode));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        NcApprovals ncApprovals= querySingle(session, NcApprovals.class, conditions);
        return ncApprovals;
    }
    
    public NcTypeTaskPlanTemplate getTaskPlanTemplateRelationByNcTypeDispositionAndTemplateName(String typeCode, String businessUnit, String disposition, String templateName){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "ncType", typeCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "disposition", disposition));
        conditions.add(new QueryCondition(ConditionType.EQ, "templateName", templateName));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        NcTypeTaskPlanTemplate taskPlanTemplate = querySingle(session, NcTypeTaskPlanTemplate.class, conditions);
        return taskPlanTemplate;
    }
        
    public List<NcType> getAvailableNcTypes(String businessUnit, Long ncQty, List<String> allowedTypes) throws Exception{
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.IN, "typeCode", allowedTypes));
        conditions.add(new QueryCondition(ConditionType.EQ, "typeSrClass", "P"));
        if (ncQty != 1) {
            conditions.add(new QueryCondition(ConditionType.EQ, "activateDispositionManager", "F"));
        }
        
        return queryList(NcType.class, conditions, session);
    }
    
    public List<NcTypeExtDTO> getNcTypesToCreate(List<String> ncTypesToCreate, List<String> businessUnitList, String modLinkFrom,
                                                 String typeSrClass, List<String> viewAllowedNcTypes, String typeCode) throws Exception {
        List<NcType> NcTypesForNc = null;
        
        try {
            Session session = sessionFactory.getCurrentSession();
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<NcType> criteriaQuery = builder.createQuery(NcType.class);
            Root<NcType> root = criteriaQuery.from(NcType.class);
            List<Predicate> predicates = new ArrayList<>();

            predicates.add(builder.in(root.get("typeCode")).value(ncTypesToCreate));
            predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
            if(typeCode != null && !("".equals(typeCode))) {
                predicates.add(builder.equal(root.get("typeCode"), typeCode));
            }
            if(!isNull(viewAllowedNcTypes)) {
                predicates.add(builder.in(root.get("typeCode")).value(viewAllowedNcTypes));
            }
            if (modLinkFrom == null) {
                modLinkFrom = "";
            }
            switch (modLinkFrom) {
                case "AM":
                    predicates.add(builder.equal(root.get("appliesToAm"), "T"));
                    break;
                case "CA":
                    predicates.add(builder.equal(root.get("appliesToCa"), "T"));
                    break;
                case "CH":
                    predicates.add(builder.equal(root.get("appliesToCh"), "T"));
                    break;
                case "DM":
                    predicates.add(builder.equal(root.get("appliesToDm"), "T"));
                    break;
                case "GT":
                    predicates.add(builder.equal(root.get("appliesToGt"), "T"));
                    break;
                case "IP":
                    predicates.add(builder.equal(root.get("appliesToIp"), "T"));
                    break;
                case "NC":
                    predicates.add(builder.equal(root.get("appliesToNc"), "T"));
                    break;
                case "PS":
                    predicates.add(builder.equal(root.get("appliesToPs"), "T"));
                    break;
                case "RI":
                    predicates.add(builder.equal(root.get("appliesToRi"), "T"));
                    break;
                case "SN":
                    predicates.add(builder.equal(root.get("appliesToSn"), "T"));
                    break;
                case "SPC":
                    predicates.add(builder.equal(root.get("appliesToSpc"), "T"));
                    break;
                default:
                    logger.log(Level.DEBUG, "Mod link from value is empty.");
                    break;
            }
            
            if (!StringHelper.isNullorEmpty(typeSrClass)) {
                predicates.add(builder.equal(root.get("typeSrClass"), typeSrClass));
            }

            Expression<Integer> caseExpression = builder.<Integer>selectCase()
                    .when(builder.isNull(root.get("typeOrder")), 1)
                    .otherwise(0);
            criteriaQuery.orderBy(
                    builder.asc(caseExpression),
                    builder.asc(root.get("typeOrder")),
                    builder.asc(root.get("typeCode"))
            );

            criteriaQuery.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
            NcTypesForNc = session.createQuery(criteriaQuery).getResultList();
        } catch (Exception ex) {
            StringBuilder strBuild = new StringBuilder(150);
            strBuild.append("Exception occured while trying to extract NC types for create.")
                    .append("\n The input parameters are : ")
                    .append("Type Codes :")
                    .append(ncTypesToCreate.toString())
                    .append(" and Business Unit :")
                    .append(businessUnitList.toString());
            logger.log(Level.ERROR, strBuild.toString(), ex);
            throw ex;
            //BADRI : TODO from Lang
        }
        if(NcTypesForNc == null || NcTypesForNc.isEmpty()) {
            throw new Exception("There are no NC types configured for creation. Please verify user setup.");
        }
        List<NcTypeExtDTO> result = ncTypeToNcTypeExtList(NcTypesForNc);
        
        return result;
    }
    
    public Boolean deleteNcType(String typeCode, String businessUnit){
        StringBuilder sb = new StringBuilder(2048);
        sb.append("DELETE \n");
        sb.append("FROM NC_TYPE \n");
        sb.append("WHERE NC_TYPE.TYPE_CODE = :typeCode \n");
        sb.append("AND NC_TYPE.BUSINESS_UNIT = :businessUnit \n");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        
        query.setParameter("typeCode", typeCode);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
        return true;
    }
    
    public NcTypeExtDTO saveOrUpdateNcType(Session session, NcTypeExtDTO nctype, boolean isNew) throws Exception {

        if (session == null) {
            session = sessionFactory.getCurrentSession();
        }

        NcType saveNcType = null;
        NcTypeExt ncExt = null;
        Long typeRev = Long.valueOf(0);
        if(isNew) {
            saveNcType = new NcType();
            //if the new NCType is in NC_TYPE_HIST, the save call should have the last current revision in the NC_TYPE_HIST table
            //meaning getLatestNcTypeHistForBu was called previous.
            if(nctype.getTypeRev() > 0) {
                typeRev = nctype.getTypeRev();
            }
        } else {
            saveNcType = getNcType(nctype.getTypeCode(), 0, nctype.getBusinessUnit());
            ncExt = saveNcType.getNcTypeExt();
            typeRev = saveNcType.getTypeRev();
        }
        
        String[] propertiesToIgnore = new String[]{"ncTypePk"};
        BeanUtils.copyProperties(nctype, saveNcType, propertiesToIgnore);
        if(ncExt == null) {
            ncExt = new NcTypeExt();
            saveNcType.setNcTypeExt(ncExt);
            ncExt.setNcType(saveNcType);
        }
        if (nctype.getReqApprRejectReason() == null) nctype.setReqApprRejectReason("N");
        if (nctype.getReqApprRejectComment() == null) nctype.setReqApprRejectComment("N");
        BeanUtils.copyProperties(nctype, ncExt, propertiesToIgnore);

        saveNcType.setRevDate(utilDAO.getCurrentUTCDate());
        saveNcType.setTypeRev(typeRev + 1);

        if(isNew) {
            session.save(saveNcType);
        } else {
            session.update(saveNcType);
        }
        
        NcTypeHist ncTypeHist = new NcTypeHist();
        BeanUtils.copyProperties(saveNcType, ncTypeHist);
        
        NcTypeExtHist ncTypeExtHist = new NcTypeExtHist();
        BeanUtils.copyProperties(ncExt, ncTypeExtHist);
        ncTypeExtHist.setTypeRev(ncTypeHist.getTypeRev());
        
        ncTypeExtHist.setNcTypeHist(ncTypeHist);
        ncTypeHist.setNcTypeExtHist(ncTypeExtHist);

        session.save(ncTypeHist);
        
        NcTypeExtDTO dto = new NcTypeExtDTO();
        BeanUtils.copyProperties(saveNcType, dto);
        String[] exclude = { "ncTypePk", "businessUnit", "typeCode" };
        BeanUtils.copyProperties(ncExt, dto, exclude);

        return dto;
    }
    
    public NcType defaultNcType(){
        NcType ncType = new NcType();
        //ncType.setNcTypePk((long 0); database autopopulates
        ncType.setTypeCode(null);
        ncType.setTypeRev((long) 0);
        ncType.setTypeDesc(null);
        ncType.setTypeOrder(null);
        ncType.setTypeAdmin(null);
        ncType.setTypePrePopup((long) 0);
        ncType.setTypeDisPopup((long) 0);
        ncType.setTypePurchPopup((long) 0);
        ncType.setPurchPopupScreen("C"); 
        ncType.setTypeClsPopup((long) 0);
        ncType.setTypeCaPopup((long) 0);
        ncType.setTypeQePre(null);
        ncType.setTypeQeDis(null);
        ncType.setTypeQeAppr(null);
        ncType.setTypeSrClass("P");
        ncType.setDfltApprGrpWpd(null);
        ncType.setActivatePre("F");
        ncType.setActivateNca("F");
        ncType.setActivateDis("F");
        ncType.setActivateApp("F");
        ncType.setActivateCls("F");
        ncType.setActivateSpr("F");
        ncType.setDfltApprGrpWcl("F");
        ncType.setTypeSrRate("F");
        ncType.setTypeSpecTitle(null); 
        ncType.setRevDate(null); //set using utils.getCurrentDBDate
        ncType.setWhoModified(null); //set on client side passing in.
        ncType.setPnValidate("O");
        ncType.setrNmbrValidate("O");
        ncType.setContractValidate("O");
        ncType.setProjectValidate("O");
        ncType.setPriorityValidate("O");
        ncType.setSnValidate("O");
        ncType.setWcValidate("O");
        ncType.setWoValidate("O");
        ncType.setLockProjectFld("F");
        ncType.setLockContractFld("F");
        ncType.setLockPriorityFld("F");
        ncType.setLockDateCreFld("F");
        ncType.setLockBuyerFld("F");
        ncType.setLockProgramFld("F");
        ncType.setLockPnFldSpr("F");
        ncType.setLockPnFldGen("F");
        ncType.setLockPoFld("F");
        ncType.setLockSupplierFld("F");
        ncType.setLockWorkCntrFld("F");
        ncType.setAlwVdFromPre("T");
        ncType.setAlwVdFromSpr("T");
        ncType.setAlwVdFromCca("T");
        ncType.setAlwVdFromDis("T");
        ncType.setAlwVdFromApp("T");
        ncType.setAlwVdFromWcl("T");
        ncType.setAlwVdFromCls("T");
        ncType.setFillCcSpr("F");
        ncType.setFillDisSpr("F");
        ncType.setFillCcWpd("F");
        ncType.setFillDisWpd("F");
        ncType.setHistoryDuration((long) 0);
        ncType.setDfltSupvr(null);
        ncType.setForceCcPre(null);
        ncType.setForceDisPre(null);
        ncType.setVerifyLIC(null);
        ncType.setDfltApprGrpWca(null);
        ncType.setNcrGenrateDflt(null);
        ncType.setPventClsWOpnCa("F");
        ncType.setMoveCcaToCls("F");
        ncType.setWhoAssignBy(null);
        ncType.setPcAsPlanCode("F");
        ncType.setNcShowCcDesc("F");
        ncType.setNcShowCaDesc("F");
        ncType.setNcShowDisDesc("F");
        ncType.setUsingCaTrace("F");
        ncType.setAlwRvrsFromCls("F");
        ncType.setFactryCdValidate("O");
        ncType.setAlwVdFromNew("T");
        ncType.setChildDocType(null);
        ncType.setFillDefNew("F");
        ncType.setFillDisNew("T");
        ncType.setFillCcNew("F");
        ncType.setFillDefWpd("F");
        ncType.setFillDefSpr("F");
        ncType.setFillCcWca("F");
        ncType.setFillCaWca("F");
        ncType.setFillCcWd("F");
        ncType.setFillDisWd("F");
        ncType.setLockNcLotQty("T");
        ncType.setMultiSnCls("F");
        ncType.setAutoProcessCls("F");
        ncType.setRestrictCls("F");
        ncType.setDfltApprGrpWd(null);
        ncType.setRvrsCmntPrmpt("F");
        ncType.setUseCcToTypeRel("F");
        ncType.setUseFactoryToDef("F");
        ncType.setFrcCmpltPrePop("F");
        ncType.setFrcCmpltCaPop("F");
        ncType.setFrcCmpltDisPop("F");
        ncType.setFrcCmpltClsPop("F");
        ncType.setForceDefectQty("F");
        ncType.setFrcCmpltNewPop("F");
        ncType.setTypeIdnPopup((long) 0);
        ncType.setFrcCmpltIdnPop("F");
        ncType.setFrcDsplyIdnPop("F");
        ncType.setFrcDsplyPrePop("F");
        ncType.setFrcDsplyCaPop("F");
        ncType.setFrcDsplyDisPop("F");
        ncType.setFrcDsplyClsPop("F");
        ncType.setUseFctryStdDsp("F");
        ncType.setMfgValidate("O");
        ncType.setLockMfgFld("T");
        ncType.setEscNotifyNew(null);
        ncType.setEscOverdueNew(null);
        ncType.setEscNotifySpr(null);
        ncType.setEscOverdueSpr(null);
        ncType.setEscNotifyWca(null);
        ncType.setEscOverdueWca(null);
        ncType.setEscNotifyWpd(null);
        ncType.setEscOverdueWpd(null);
        ncType.setEscNotifyWd(null);
        ncType.setEscOverdueWd(null);
        ncType.setEscNotifyWa(null);
        ncType.setEscOverdueWa(null);
        ncType.setEscNotifyWcl(null);
        ncType.setEscOverdueWcl(null);
        ncType.setReasCmntPrmpt("F");
        ncType.setOperValidate("O");
        ncType.setLockOperFld("T");
        ncType.setNcShowDefDesc("F");
        ncType.setLockPlannerFld("T");
        ncType.setAppliesToAm("T");
        ncType.setAppliesToCa("T");
        ncType.setAppliesToGt("T");
        ncType.setAppliesToIp("T");
        ncType.setAppliesToNc("T");
        ncType.setAppliesToRi("F");
        ncType.setAppliesToSn("T");
        ncType.setAppliesToSpc("T");
        ncType.setProgramValidate("O");
        ncType.setPrintIdnPop("F");
        ncType.setPrintPrePop("F");
        ncType.setPrintCaPop("F");
        ncType.setPrintDisPop("F");
        ncType.setPrintClsPop("F");
        ncType.setPrintPurPop("F");
        ncType.setPrintLabels("F");
        ncType.setProcessValidate("O");
        ncType.setLockProcessFld("T");
        ncType.setUseDefToTypRel("F");
        ncType.setUseDisToTypRel("F");
        ncType.setUseSerialFromSn("T");
        ncType.setLocationValidate("O");
        ncType.setLockLocationFld("T");
        ncType.setBusinessUnit(""); //set on client side passing data in.
        ncType.setAllowZeroSplit("F");
        ncType.setUseDefectLocRel("F");
        ncType.setFillDefLocNew("F");
        ncType.setFillDefLocWpd("F");
        ncType.setFillDefLocSpr("F");
        ncType.setDefLocValidate("O");
        ncType.setLockDefLocFld("F");
        ncType.setDispPnValidate("O");
        ncType.setLockDispPnFld("T");
        ncType.setForceNcSummary("F");
        ncType.setAppliesToCh("T");
        ncType.setSrUseNcTypeStatus("WCL");
        ncType.setSrCauseCodeUsedFromTab("D");
        ncType.setCustomerNumberValidate("O");
        ncType.setLockCustomerNumber("T");
        ncType.setResetEscIfReassign("T");
        ncType.setAppliesToMultipleNc("F");
        ncType.setUseContractToLocation("F");
        ncType.setUseContractToProgram("F");
        ncType.setAppliesToMassProcess("F");
        ncType.setAppliesToMassReverse("F");
        ncType.setAppliesToExternal("T");
        ncType.setAutoAssignAuthorSpr("F");
        ncType.setAutoAssignAuthorWca("F");
        ncType.setAutoAssignAuthorWpd("F");
        ncType.setAutoAssignAuthorWd("F");
        ncType.setAutoAssignAuthorWa("F");
        ncType.setAutoAssignAuthorWcl("F");
        ncType.setAlwChargeSupplierCauseCode("F");
        ncType.setBuyerValidate("O");
        ncType.setPlannerValidate("O");
        ncType.setDrawingNumValidate("O");
        ncType.setDrawingRevValidate("O");
        ncType.setLotNumValidate("O");
        ncType.setEnditemSnValidate("O");
        ncType.setSupplierPartValidate("O");
        ncType.setForceSerialUse("T");
        ncType.setUnlockWoFromSn("F");
        ncType.setEditDefectOnCreateTab("F");
        ncType.setEditCauseOnCreateTab("F");
        ncType.setEditDispOnCreateTab("F");
        ncType.setEditCauseOnCauseTab("F");
        ncType.setEditCauseDescOnCauseTab("F");
        ncType.setEditCauseOnDispTab("F");
        ncType.setEditDispOnDispTab("F");
        ncType.setEditDispInstOnDispTab("F");
        ncType.setCommentsMtsn((long) 0);
        ncType.setAttachmentGrp((long) 0);
        ncType.setForceCompletedRouteSteps("F");
        ncType.setLockDueDate("F");
        ncType.setUseFactoryToOperation("F");
        ncType.setEditSupplierWoReverse("F");
        ncType.setUseTypeToCaTypeRel("F");
        ncType.setEditNcDescOnCreateTab("F");
        ncType.setForceProcessPre(null);
        ncType.setFillPcNew("F");
        ncType.setFillPcWpd("F");
        ncType.setFillPcSpr("F");
        ncType.setEditProcessOnCreateTab("F");
        ncType.setForceCostOfQuality("F");
        ncType.setPoNumberValidate("O");
        ncType.setLockPoLineFld("T");
        ncType.setNotifyPriorSnPnUsage("F");
        ncType.setDfltSupvrCc(null);
        ncType.setDfltApprGrpWcaCc(null);
        ncType.setDfltApprGrpWpdCc(null);
        ncType.setDfltApprGrpWdCc(null);
        ncType.setDfltApprGrpWclCc(null);
        ncType.setEnablePartCostEvaluation("F");
        ncType.setRequireScrapCaAtStatus("NEW");
        ncType.setPieceCostUsed("TP");
        ncType.setPartCost(null);
        ncType.setAppliesToSampling("F");
        ncType.setAppliesToPs("T");
        ncType.setValidateFracasIdentifier("O");
        ncType.setUseProjectToProgram("F");
        ncType.setMustEnterNonconformDesc("N");
        ncType.setEditPopupWoReverseId("F");
        ncType.setEditPopupWoReverseWpd("F");
        ncType.setEditPopupWoReverseWca("F");
        ncType.setEditPopupWoReverseWd("F");
        ncType.setEditNcPriorityWoReverse("F");
        ncType.setEditCaOnCauseTab("F");
        ncType.setEditCaDescOnCauseTab("F");
        ncType.setAutoAssignBuyerSpr("F");
        ncType.setAutoAssignBuyerWca("F");
        ncType.setAutoAssignBuyerWpd("F");
        ncType.setAutoAssignBuyerWd("F");
        ncType.setAutoAssignBuyerWa("F");
        ncType.setAutoAssignBuyerWcl("F");
        ncType.setAutoAssignPlannerSpr("F");
        ncType.setAutoAssignPlannerWca("F");
        ncType.setAutoAssignPlannerWpd("F");
        ncType.setAutoAssignPlannerWd("F");
        ncType.setAutoAssignPlannerWa("F");
        ncType.setAutoAssignPlannerWcl("F");
        ncType.setAllowCaAssociation("F");
        ncType.setEditFactoryWoReverse("F");
        ncType.setAllowConfigUpdateRr("F");
        ncType.setAllowConfigUpdateNew("F");
        ncType.setAllowConfigUpdateWd("F");
        ncType.setAllowConfigUpdateWcl("F");
        ncType.setAllowPopupPrinting("T");
        ncType.setLockSiteCode("T");
        ncType.setEditProcessCodeWoReverse("F");
        ncType.setActivateTaskPlanningDis("F");
        ncType.setSiteCodeValidate("O");
        ncType.setHeatCodeValidate("O");
        ncType.setTraceCodeValidate("O");
        ncType.setCustNcNumberValidate("O");
        ncType.setFailureChainValidate("O");
        ncType.setRefDocValidate("O");
        ncType.setAppliesToDm("T");
        ncType.setForceReassignComment("F");
        ncType.setForceReverseComment("F");
        ncType.setForceLotCode("F");
        ncType.setForcePartRevision("F");
        ncType.setAllowPortalViewWoCause("F");
        ncType.setUseDefaultIdent("T");
        ncType.setPartCriticalityValidate("O");
        ncType.setLockPartCriticality("T");
        ncType.setUseProcessToDefect("F");
        ncType.setReqTaskActionDueDate("T");
        ncType.setStatusForTaskEmail("P");
        ncType.setSendTaskEmailAssigned("T");
        ncType.setSendTaskEmailApproved("F");
        ncType.setSendTaskEmailPrior("F");
        ncType.setTaskEscNotify(null);
        ncType.setTaskEscOverdue(null);
        ncType.setMustEnterClosureComment("N");
        ncType.setClassKNcType("F");
        ncType.setMustEnterTaskResults("N");
        ncType.setPartFamilyValidate("O");
        ncType.setUseRefdesigCompFromBom("F");
        ncType.setLockWorkSupervisorFld("F");
        ncType.setWorkSupervisorValidate("O");
        ncType.setPromptForTraceability("T");
        ncType.setExcessiveReworkNcType("F");
        ncType.setExcessiveDeliddingNcType("F");
        ncType.setForceInspectQty("F");
        ncType.setPreventDispUseIfRework("N");
        ncType.setPhysicalAccountability("F");
        ncType.setPrevCloseNotCheckedIn("N");
        ncType.setAllowConfigUpdateWo("F");
        ncType.setManPartNumValidate("O");
        ncType.setProductGroupValidate("O");
        ncType.setProductSubGroupValidate("O");
        ncType.setAutofillNcdescWithSummary("F");
        ncType.setAutoAssignTaskplanWcl("F");
        ncType.setAllowMultipleWorkOrders("F");
        ncType.setAllowMultipleReceivers("F");
        ncType.setUseProgramToProject("F");
        ncType.setAssignAuthorAfterTaskplan("T");
        ncType.setMslLevelValidate("O");
        ncType.setUnitOfMeasureValidate("O");
        ncType.setSalesOrdNumValidate("O");
        ncType.setSalesOrdLineNumValidate("O");
        ncType.setNotifyAuthorWhenCls("F");
        ncType.setForceReferenceDoc("F");
        ncType.setForceDrawingNum("F");
        ncType.setForceDrawingRev("F");
        ncType.setForceMatchingPart("N");
        ncType.setAutoCloseAfterTaskPlan("F");
        ncType.setActivateGtFieldSection("F");
        ncType.setGageValidate("O");
        ncType.setLockGageCode("T");
        ncType.setForceReferenceDesig("F");
        ncType.setEditProgramCodeWoReverse("F");
        ncType.setRestrictTaskComplete("F");
        ncType.setReqAssignBeforeComplete("N");
        ncType.setApplyTaskPlanToEntireNc("F");
        ncType.setApplyWclComntToEntireNc("F");
        ncType.setInvokeTraceControl("N");
        ncType.setActivateMultiWoSnInt("F");
        ncType.setAdjustNcQtyToWoQty("F");
        ncType.setAutoAllocateWoSn("F");
        ncType.setActivateMultiRecTraceInt("F");
        ncType.setAdjustNcQtyToRiQty("F");
        ncType.setAutoAllocateRiSnTrace("F");
        ncType.setActivateParallelEmails("F");
        ncType.setBypassStatusWa("F");
        ncType.setConsolidateTaskPlan("F");
        ncType.setAllowMultiIpPopulate("F");
        ncType.setManageNcApprovedDevice("F");
        ncType.setEditDefectLocOnCreateTab("F");
        ncType.setAutoAllocateSnAtWcl("T");
        ncType.setStepOrderValidate("O");
        ncType.setStepOrderSubValidate("O");
        ncType.setMustEnterInvestigation("N");
        ncType.setEditInvestOnCreateTab("F");
        ncType.setEditInvestOnDispTab("F");
        ncType.setEditLocationCodeWoReverse("T");
        ncType.setEnableApprovalRelation("F");
        ncType.setEnableNcHold("F");
        ncType.setActivateOutboundWorkflow("F");
        ncType.setActivateDispositionManager("F");    
        ncType.setDfltDispMngDispCode(null);
        ncType.setDispSnValidate("O");
        ncType.setLockDispSnFld("T");
        ncType.setDispRefDesigValidate("O");
        ncType.setSubtierSupplierValidate("N");
        ncType.setValidateRouting("N");
        ncType.setRequireStepOrder("F");
        ncType.setRequireStepOrderSub("F");
        ncType.setFilterOpcodeFindForm("F");
        ncType.setSplitNcWithTaskPlan("A");
        ncType.setBinLocationValidate("O");
        ncType.setSuppressMrpDispUpdates("F");
        ncType.setValidateOnSubassyAppliesTo("B");
        ncType.setDispSnValidate("T");
        return ncType;
    }
    
    public List<CaRelationDTO> getNcTypeCaRelation(List<String> businessUnitList, String ncType) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CaRelationDTO> criteria = builder.createQuery(CaRelationDTO.class);
        Root<NcTypeCaTypeRel> ncTypeCaTypeRelRoot = criteria.from(NcTypeCaTypeRel.class);
        Root<CaTypeHist> caTypeHistRoot = criteria.from(CaTypeHist.class);
        Subquery<Integer> subQuery = criteria.subquery(Integer.class);
        Root<CaTypeHist> subCaTypeHistRoot = subQuery.from(CaTypeHist.class);

        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.equal(subCaTypeHistRoot.get("type"), caTypeHistRoot.get("type")));
        subPredicates.add(builder.equal(subCaTypeHistRoot.get("businessUnit"), caTypeHistRoot.get("businessUnit")));
        subQuery.select(builder.max(subCaTypeHistRoot.get("typeRev"))).where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])));

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(ncTypeCaTypeRelRoot.get("ncType"), ncType));
        predicates.add(builder.in(ncTypeCaTypeRelRoot.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.equal(ncTypeCaTypeRelRoot.get("caType"), caTypeHistRoot.get("type")));
        predicates.add(builder.equal(ncTypeCaTypeRelRoot.get("origBusinessUnit"), caTypeHistRoot.get("businessUnit")));
        predicates.add(builder.equal(caTypeHistRoot.get("typeRev"), subQuery));

        criteria.multiselect(ncTypeCaTypeRelRoot, caTypeHistRoot.get("typeDesc")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        return session.createQuery(criteria).getResultList();
    }
    
    public void deleteNcTypeCaRelation(String ncType, String businessUnit,Session session){  
        StringBuilder sb = new StringBuilder(2048);
        sb.append(  " DELETE NC_TYPE_CA_TYPE_REL  \n" +
                    " WHERE NC_TYPE = :ncType \n" +
                    " AND BUSINESS_UNIT = :businessUnit \n" );
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("ncType", ncType);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
    }
    
    public List<Object[]> getNcTypeToCauseCodeTab(String ncType, String businessUnit){
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT \n");
        sql.append("NC_TYPE_CC_CD_REL.NC_TYPE, \n");
        sql.append("NC_TYPE_CC_CD_REL.BUSINESS_UNIT, \n");
        sql.append("NC_TYPE_CC_CD_REL.CAUSE_CODE, \n");
        sql.append("NC_TYPE_CC_CD_REL.NC_TYPE_CC_CD_REL_PK, \n");
        sql.append("NC_TYPE_CC_CD_REL.ORIG_BUSINESS_UNIT, \n");
        sql.append("G_CAUSE_CODES.CAUSE_LONG_DESC, \n");
        sql.append("NC_TYPE_CC_CD_REL.WHO_MODIFIED, \n");
        sql.append("NC_TYPE_CC_CD_REL.DATE_MODIFIED \n");
        sql.append("FROM NC_TYPE_CC_CD_REL \n");
        sql.append("LEFT JOIN G_CAUSE_CODES ON NC_TYPE_CC_CD_REL.CAUSE_CODE = G_CAUSE_CODES.CAUSE_CODE \n");
        sql.append("      AND G_CAUSE_CODES.BUSINESS_UNIT = NC_TYPE_CC_CD_REL.ORIG_BUSINESS_UNIT ");
        sql.append("WHERE NC_TYPE_CC_CD_REL.NC_TYPE = :ncType \n");
        sql.append("AND NC_TYPE_CC_CD_REL.BUSINESS_UNIT = :businessUnit \n");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("ncType", ncType);
        query.setParameter("businessUnit", businessUnit);
        List<Object[]> response = query.list();
        return response;
    }
    
    public NcTypeCcCdRel getNcTypeToCauseCodeRecord(String ncType, String businessUnit, String causeCode){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncType", ncType));
        conditions.add(new QueryCondition(ConditionType.EQ, "causeCode", causeCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        NcTypeCcCdRel record = querySingle(session, NcTypeCcCdRel.class, conditions);
        return record;
    }
    
    public void createUpdateNcTypeToCauseCode(NcTypeCcCdRel ncTypeCcCdRel, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                session.save(ncTypeCcCdRel);
            }
            else{
                session.update(ncTypeCcCdRel);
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
    
    public void deleteNcTypeToCauseCode(NcTypeCcCdRel ncTypeCcCdRel) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.delete(ncTypeCcCdRel);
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
    
    public NcTypDefCdRel getNcTypeToDefectCodeRecord(String ncType, String businessUnit, String defectCode){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncType", ncType));
        conditions.add(new QueryCondition(ConditionType.EQ, "defectCode", defectCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        NcTypDefCdRel record = querySingle(session, NcTypDefCdRel.class, conditions);
        return record;
    }
    
    public List<Object[]> getNcTypeToDefectCodeTab(String ncType, String businessUnit){
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT \n");
        sql.append("NC_TYP_DEF_CD_REL.NC_TYPE, \n");
        sql.append("NC_TYP_DEF_CD_REL.BUSINESS_UNIT, \n");
        sql.append("NC_TYP_DEF_CD_REL.DEFECT_CODE, \n");
        sql.append("NC_TYP_DEF_CD_REL.NC_TYP_DEF_CD_REL_PK, \n");
        sql.append("NC_TYP_DEF_CD_REL.ORIG_BUSINESS_UNIT, \n");
        sql.append("G_DEFECT_CODES.DEF_LONG_DESC, \n");
        sql.append("NC_TYP_DEF_CD_REL.WHO_MODIFIED, \n");
        sql.append("NC_TYP_DEF_CD_REL.DATE_MODIFIED \n");
        sql.append("FROM NC_TYP_DEF_CD_REL \n");
        sql.append("LEFT JOIN G_DEFECT_CODES ON NC_TYP_DEF_CD_REL.DEFECT_CODE = G_DEFECT_CODES.DEFECT_CODE \n");
        sql.append("      AND G_DEFECT_CODES.BUSINESS_UNIT = NC_TYP_DEF_CD_REL.ORIG_BUSINESS_UNIT ");
        sql.append("WHERE NC_TYP_DEF_CD_REL.NC_TYPE = :ncType \n");
        sql.append("AND NC_TYP_DEF_CD_REL.BUSINESS_UNIT = :businessUnit \n");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("ncType", ncType);
        query.setParameter("businessUnit", businessUnit);
        List<Object[]> response = query.list();
        return response;
    }
    
    public void createUpdateNcTypeToDefectCode(NcTypDefCdRel ncTypDefCdRel, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                session.save(ncTypDefCdRel);
            }
            else{
                session.update(ncTypDefCdRel);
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
    
    public void deleteNcTypeToDefectCode(NcTypDefCdRel ncTypDefCdRel) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.delete(ncTypDefCdRel);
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
    
    public NcTypDisCdRel getNcTypeToDispCodeRecord(String ncType, String businessUnit, String disCode){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncType", ncType));
        conditions.add(new QueryCondition(ConditionType.EQ, "disCode", disCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        NcTypDisCdRel record = querySingle(session, NcTypDisCdRel.class, conditions);
        return record;
    }
    
    public List<Object[]> getNcTypeToDispCodeTab(String ncType, String businessUnit){
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT \n");
        sql.append("NC_TYP_DIS_CD_REL.NC_TYPE, \n");
        sql.append("NC_TYP_DIS_CD_REL.BUSINESS_UNIT, \n");
        sql.append("NC_TYP_DIS_CD_REL.DIS_CODE, \n");
        sql.append("NC_TYP_DIS_CD_REL.NC_TYP_DIS_CD_REL_PK, \n");
        sql.append("NC_TYP_DIS_CD_REL.ORIG_BUSINESS_UNIT, \n");
        sql.append("G_DISP_CODES.DIS_LONG_DESC, \n");
        sql.append("NC_TYP_DIS_CD_REL.WHO_MODIFIED, \n");
        sql.append("NC_TYP_DIS_CD_REL.DATE_MODIFIED \n");
        sql.append("FROM NC_TYP_DIS_CD_REL \n");
        sql.append("LEFT JOIN G_DISP_CODES ON NC_TYP_DIS_CD_REL.DIS_CODE = G_DISP_CODES.DIS_CODE \n");
        sql.append("      AND G_DISP_CODES.BUSINESS_UNIT = NC_TYP_DIS_CD_REL.ORIG_BUSINESS_UNIT ");
        sql.append("WHERE NC_TYP_DIS_CD_REL.NC_TYPE = :ncType \n");
        sql.append("AND NC_TYP_DIS_CD_REL.BUSINESS_UNIT = :businessUnit \n");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("ncType", ncType);
        query.setParameter("businessUnit", businessUnit);
        List<Object[]> response = query.list();
        return response;
    }
    
    public void createUpdateNcTypeToDispCode(NcTypDisCdRel ncTypDisCdRel, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                session.save(ncTypDisCdRel);
            }
            else{
                session.update(ncTypDisCdRel);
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
    
    public void deleteNcTypeToDispCode(NcTypDisCdRel ncTypDisCdRel) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.delete(ncTypDisCdRel);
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
    
    public void deleteNcType(Session session, NcType ncType, String user) throws Exception{
            NcTypeHist hist = new NcTypeHist();
            PropertyHelper.copyProperties(ncType, hist);
            hist.setWhoModified(user);
            hist.setRevDate(utilDAO.getCurrentUTCDate());
            hist.setTypeRev(ncType.getTypeRev() + 1);
            NcTypeExt ext = ncType.getNcTypeExt();
            if (ext != null) {
                NcTypeExtHist extHist = new NcTypeExtHist();
                PropertyHelper.copyProperties(ext, extHist);
                extHist.setTypeRev(hist.getTypeRev());
                
                extHist.setNcTypeHist(hist);
                hist.setNcTypeExtHist(extHist);
            }
            session.save(hist);
            
            session.delete(ncType);
    }
    
    public List<NcType> getNcTypeRecordsWithChildNcType(String typeCode,String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        return getNcTypeRecordsWithChildNcType(session, typeCode, businessUnit);
    }
    
    public List<NcType> getNcTypeRecordsWithChildNcType(Session session, String typeCode,String businessUnit){
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<NcType> criteria = builder.createQuery(NcType.class);
        Root<NcType> root = criteria.from(NcType.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("childDocType"), typeCode));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<NcType> response = session.createQuery(criteria).getResultList();
        
        return response;
    }

    public <T> List<T> getNcTypeRelData(List<String> businessUnitList, List<String> fieldValueList, String fieldName, Class<T> className) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, fieldName, fieldValueList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(className, conditions);
    }

    public Map<String, RecordIdentityInfo> getNcTypeHistIdentityInfo(List<String> ncTypes, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT MAX(TYPE_REV) AS MAXREV, TYPE_CODE, BUSINESS_UNIT FROM NC_TYPE_HIST WHERE TYPE_CODE IN :ncTypes AND BUSINESS_UNIT IN :businessUnitList GROUP BY TYPE_CODE, BUSINESS_UNIT");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addScalar("MAXREV", StandardBasicTypes.LONG);
        query.addScalar("TYPE_CODE", StandardBasicTypes.STRING);
        query.addScalar("BUSINESS_UNIT", StandardBasicTypes.STRING);
        query.setParameterList("ncTypes", ncTypes);
        query.setParameterList("businessUnitList", businessUnitList);
        List<Object[]> list = query.list();
        Map<String, RecordIdentityInfo> recordMap = new HashMap<>();
        for (Object[] element: list) {
            RecordIdentityInfo identityInfo = new RecordIdentityInfo();
            identityInfo.setRevision(element[0] == null ? 0L: (Long)element[0]);
            identityInfo.setCode(StringHelper.getStringValueFromQueryResult(element[1]));
            identityInfo.setBusinessUnit(StringHelper.getStringValueFromQueryResult(element[2]));
            recordMap.put(identityInfo.getCode(), identityInfo);
        }
        return recordMap;
    }

    public <T> void deleteNcTypeRelations(List<String> businessUnitList, String fieldValue, String fieldName, Class<T> className) {
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, fieldName, fieldValue));
            conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
            List<T> relations = queryList(className, conditions, session);
            if (relations != null && !relations.isEmpty()) {
                for (T record: relations) {
                    session.delete(record);
                }
            }
            tx.commit();
        } catch (Exception ex) {
            if (tx != null) {
                tx.rollback();
            }
            ex.printStackTrace();
        } finally {
            session.close();
        }
    }
}
