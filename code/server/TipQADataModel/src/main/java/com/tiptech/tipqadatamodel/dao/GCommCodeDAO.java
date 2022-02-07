// LINT_TAG BC0BC5AA1691227387982D0081E1FBE4018A9070834FD89E7697BA42D1EFE3F0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCommCode;
import com.tiptech.tipqadatamodel.domain.GCommCodeToClauseRel;
import com.tiptech.tipqadatamodel.domain.GCommCodeToLoginRel;
import com.tiptech.tipqadatamodel.dto.CommCodeClauseCodeRelationDTO;
import com.tiptech.tipqadatamodel.dto.CommCodeLoginIdRelationDTO;
import com.tiptech.tipqadatamodel.dto.ListCommCodeRequestDTO;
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

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

/**
 *
 * @author jmc
 */
@Repository(value = "GCommCodeDAO")
@Transactional
public class GCommCodeDAO extends BaseDAO {
    
    final static Logger logger = LogManager.getLogger(GCommCodeDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private UtilDAO utilDAO;
    
     public List<GCommCode> getCommCodeList (List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCommCode.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<GCommCode> commCodes = cr.list();   
        return commCodes;
    }
     
    public List<GCommCode> getCommodityCodeList(String commodityCode, String description, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCommCode.class);
        if(!isNullorEmpty(commodityCode)){
            if(commodityCode.contains("_") || commodityCode.contains("%"))
            {
                cr.add(Restrictions.like("commRefNum", commodityCode));
            }
            else{
                cr.add(Restrictions.eq("commRefNum", commodityCode));
            }
        }
        if(!isNullorEmpty(description)){
            if(description.contains("_") || description.contains("%"))
            {
                cr.add(Restrictions.like("commDesc", description));
            }
            else{
                cr.add(Restrictions.eq("commDesc", description));
            }
        }

        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.addOrder(Order.asc("commRefNum"));
        List<GCommCode> commCodes = cr.list();   
        return commCodes;
    }

    public List<GCommCode> getCommodityCodeList(String commodityCode, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "commRefNum", commodityCode));
        List<GCommCode> response =  queryList(GCommCode.class, conditions);
        return response;
    }
    
    public GCommCode getCommodityCode(String commodityCode, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCommCode.class);
        cr.add(Restrictions.eq("commRefNum", commodityCode));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<GCommCode> commCodes = cr.list();
        GCommCode result = !commCodes.isEmpty() ? commCodes.get(0) : new GCommCode();
        return result;
    }

    public List<GCommCode> getActiveCommodityCodeList(String commodityCode, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCommCode.class);
        cr.add(Restrictions.eq("commRefNum", commodityCode));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<GCommCode> commCodes = cr.list();
        return commCodes;
    }
    
    public List<CommCodeLoginIdRelationDTO> getCommodityCodeToLoginIdRelationRecords(
            String commRefNum, 
            List<String> businessUnitList) throws Exception {
        if(isNullorEmpty(commRefNum) || businessUnitList == null || businessUnitList.isEmpty()) {
            throw new IllegalArgumentException("CommodityCode and Business Unit Input cannot be NULL or Empty");
        }
        List<CommCodeLoginIdRelationDTO> commCodeLoginIdRelRecords = null;
         try {
             StringBuilder nativeQueryStr = new StringBuilder(500);
             nativeQueryStr.append(" SELECT DISTINCT ");
             nativeQueryStr.append(" GCommCodeToLoginRel.COMM_REF_NUM as commRefNum, ");
             nativeQueryStr.append(" Acids.LOGINID as loginId, Acids.FIRSTNAME as firstName, ");
             nativeQueryStr.append(" Acids.LASTNAME as lastName, Acids.PHONE as phoneNumber, ");
             nativeQueryStr.append(" AcidsBum.DEPT_NUM as departmentNumber, AcidsBum.PERSONNEL_TITLE as title, ");
             nativeQueryStr.append(" GCommCodeToLoginRel.BUSINESS_UNIT as businessUnit, ");
             nativeQueryStr.append(" GCommCodeToLoginRel.G_COMM_CODE_TO_LOGIN_REL_PK AS GCommCodeToLoginRelPk ");
             nativeQueryStr.append(" FROM ");
             nativeQueryStr.append(" AC_IDS Acids, G_COMM_CODE_TO_LOGIN_REL GCommCodeToLoginRel, AC_IDS_BUM AcidsBum ");
             nativeQueryStr.append(" WHERE ");
             nativeQueryStr.append(" GCommCodeToLoginRel.COMM_REF_NUM like (:COMMCODE) ");
             nativeQueryStr.append(" AND GCommCodeToLoginRel.LOGINID = Acids.LOGINID ");
             nativeQueryStr.append(" AND GCommCodeToLoginRel.BUSINESS_UNIT IN (:BULIST) ");
             nativeQueryStr.append(" AND AcidsBum.LOGINID = Acids.LOGINID ");
             nativeQueryStr.append(" AND AcidsBum.BUSINESS_UNIT = GCommCodeToLoginRel.BUSINESS_UNIT ");
                        
             Session session = sessionFactory.getCurrentSession();
             NativeQuery commCodeToLoginRelQuery = session.createNativeQuery(nativeQueryStr.toString());
             //commCodeToLoginRelQuery.setResultSetMapping("CommCodeLoginIdRelationDTOMapping");
             commCodeToLoginRelQuery.setParameter("COMMCODE", commRefNum);
             commCodeToLoginRelQuery.setParameterList("BULIST", businessUnitList);
              List<Object[]> queryResultList = commCodeToLoginRelQuery.getResultList();
              if(queryResultList != null && !queryResultList.isEmpty()) {
                  commCodeLoginIdRelRecords = new ArrayList<>(queryResultList.size());
                  for(Object[] queryResult:queryResultList) {
                      CommCodeLoginIdRelationDTO commCodeLoginIdRelationDTO = new CommCodeLoginIdRelationDTO();
                      commCodeLoginIdRelationDTO.setCommRefNum((String)queryResult[0]);
                      commCodeLoginIdRelationDTO.setLoginId((String)queryResult[1]);
                      commCodeLoginIdRelationDTO.setFirstName((String)queryResult[2]);
                      commCodeLoginIdRelationDTO.setLastName((String)queryResult[3]);
                      commCodeLoginIdRelationDTO.setPhoneNumber((String)queryResult[4]);
                      commCodeLoginIdRelationDTO.setDepartmentNumber((String)queryResult[5]);
                      commCodeLoginIdRelationDTO.setTitle((String)queryResult[6]);
                      commCodeLoginIdRelationDTO.setBusinessUnit((String)queryResult[7]);
                      commCodeLoginIdRelationDTO.setGCommCodeToLoginRelPk(((BigDecimal) queryResult[8]).longValue());
                      commCodeLoginIdRelRecords.add(commCodeLoginIdRelationDTO);
                  }
              }
         } catch (Exception ex) {
             logger.error("Unable to load all fields from the database.", ex);
             throw ex;
         }
        return commCodeLoginIdRelRecords;
    }
    
    public CommCodeLoginIdRelationDTO getCommodityCodeLoginIdRelation(
            String commRefNum,
            String loginId,
            List<String> businessUnitList) throws Exception {
        if (isNullorEmpty(commRefNum) || isNullorEmpty(loginId) || businessUnitList == null || businessUnitList.isEmpty()) {
            throw new IllegalArgumentException("Commodity Code, Login ID, and Business Unit Input cannot be NULL or Empty");
        }
        CommCodeLoginIdRelationDTO commCodeLoginIdRelationDTO = null;
        try {
            StringBuilder nativeQueryStr = new StringBuilder(500);
            nativeQueryStr.append(" SELECT DISTINCT ");
            nativeQueryStr.append(" GCommCodeToLoginRel.COMM_REF_NUM as commRefNum, ");
            nativeQueryStr.append(" Acids.LOGINID as loginId, Acids.FIRSTNAME as firstName, ");
            nativeQueryStr.append(" Acids.LASTNAME as lastName, Acids.PHONE as phoneNumber, ");
            nativeQueryStr.append(" AcidsBum.DEPT_NUM as departmentNumber, AcidsBum.PERSONNEL_TITLE as title, ");
            nativeQueryStr.append(" GCommCodeToLoginRel.BUSINESS_UNIT as businessUnit, ");
            nativeQueryStr.append(" GCommCodeToLoginRel.G_COMM_CODE_TO_LOGIN_REL_PK AS GCommCodeToLoginRelPk ");
            nativeQueryStr.append(" FROM ");
            nativeQueryStr.append(" AC_IDS Acids, G_COMM_CODE_TO_LOGIN_REL GCommCodeToLoginRel, AC_IDS_BUM AcidsBum ");
            nativeQueryStr.append(" WHERE ");
            nativeQueryStr.append(" GCommCodeToLoginRel.COMM_REF_NUM like (:COMMCODE) ");
            nativeQueryStr.append(" AND GCommCodeToLoginRel.LOGINID like (:LOGINID) ");
            nativeQueryStr.append(" AND GCommCodeToLoginRel.LOGINID = Acids.LOGINID ");
            nativeQueryStr.append(" AND GCommCodeToLoginRel.BUSINESS_UNIT IN (:BULIST) ");
            nativeQueryStr.append(" AND AcidsBum.LOGINID = Acids.LOGINID ");
            nativeQueryStr.append(" AND AcidsBum.BUSINESS_UNIT = GCommCodeToLoginRel.BUSINESS_UNIT ");

            Session session = sessionFactory.getCurrentSession();
            NativeQuery commCodeToLoginRelQuery = session.createNativeQuery(nativeQueryStr.toString());
            //commCodeToLoginRelQuery.setResultSetMapping("CommCodeLoginIdRelationDTOMapping");
            commCodeToLoginRelQuery.setParameter("COMMCODE", commRefNum);
            commCodeToLoginRelQuery.setParameter("LOGINID", loginId);
            commCodeToLoginRelQuery.setParameterList("BULIST", businessUnitList);
            Object[] queryResult = (Object[])commCodeToLoginRelQuery.uniqueResult();
            if (queryResult != null) {
                commCodeLoginIdRelationDTO = new CommCodeLoginIdRelationDTO();
                commCodeLoginIdRelationDTO.setCommRefNum((String) queryResult[0]);
                commCodeLoginIdRelationDTO.setLoginId((String) queryResult[1]);
                commCodeLoginIdRelationDTO.setFirstName((String) queryResult[2]);
                commCodeLoginIdRelationDTO.setLastName((String) queryResult[3]);
                commCodeLoginIdRelationDTO.setPhoneNumber((String) queryResult[4]);
                commCodeLoginIdRelationDTO.setDepartmentNumber((String) queryResult[5]);
                commCodeLoginIdRelationDTO.setTitle((String) queryResult[6]);
                commCodeLoginIdRelationDTO.setBusinessUnit((String) queryResult[7]);
                commCodeLoginIdRelationDTO.setGCommCodeToLoginRelPk(((BigDecimal) queryResult[8]).longValue());
            }
        } catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
            throw ex;
        }
        return commCodeLoginIdRelationDTO;
    }
    
    public GCommCodeToLoginRel getGCommCodeToLoginRel(long GCommCodeToLoginRelPk){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCommCodeToLoginRel.class);
        cr.add(Restrictions.eq("GCommCodeToLoginRelPk", GCommCodeToLoginRelPk));
        GCommCodeToLoginRel gCommCodeToLoginRel = (GCommCodeToLoginRel) cr.uniqueResult();   
        return gCommCodeToLoginRel;
    }
    
    public GCommCodeToLoginRel getGCommCodeToLoginRel(String commRefNum, String loginId, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCommCodeToLoginRel.class);
        cr.add(Restrictions.eq("commRefNum", commRefNum));
        cr.add(Restrictions.eq("loginid", loginId));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        GCommCodeToLoginRel gCommCodeToLoginRel = (GCommCodeToLoginRel) cr.uniqueResult();   
        return gCommCodeToLoginRel;
    }
    
    public List<CommCodeClauseCodeRelationDTO> listCommCodeClauseCodeRelations(String commRefNum, List<String> businessUnitList){
        if (isNullorEmpty(commRefNum) || businessUnitList == null || businessUnitList.isEmpty()) {
            throw new IllegalArgumentException("Commodity Code and Business Unit Input cannot be NULL or Empty");
        }
        List<CommCodeClauseCodeRelationDTO> commCodeClauseCodeRelationDTOs = new ArrayList<>();
        try {
            StringBuilder nativeQueryStr = new StringBuilder(500);
            nativeQueryStr.append(" SELECT DISTINCT ");
            nativeQueryStr.append(" GCommCodeToClauseRel.COMM_REF_NUM as commRefNum, ");
            nativeQueryStr.append(" GCommCodeToClauseRel.CLAUSE_CODE as clauseCode, ");
            nativeQueryStr.append(" GCommCodeToClauseRel.BUSINESS_UNIT as businessUnit, ");
            nativeQueryStr.append(" GCommCodeToClauseRel.ORIG_BUSINESS_UNIT as origBusinessUnit, ");
            nativeQueryStr.append(" GClauseCode.CLAUSE_DESC as clauseDesc, ");
            nativeQueryStr.append(" GClauseCode.CLAUSE_MTSN as clauseMtsn, ");
            nativeQueryStr.append(" GClauseCode.ATTACHMENT_GRP as attachmentGrp, ");
            nativeQueryStr.append(" GCommCodeToClauseRel.G_COMM_CODE_TO_CLAUSE_REL_PK AS GCommCodeToClauseRelPk ");
            nativeQueryStr.append(" FROM ");
            nativeQueryStr.append(" G_COMM_CODE_TO_CLAUSE_REL GCommCodeToClauseRel, G_CLAUSE_CODE GClauseCode ");
            nativeQueryStr.append(" WHERE ");
            nativeQueryStr.append(" GCommCodeToClauseRel.COMM_REF_NUM like (:COMMCODE) ");
            nativeQueryStr.append(" AND GCommCodeToClauseRel.CLAUSE_CODE = GCLauseCode.CLAUSE_CODE ");
            nativeQueryStr.append(" AND GCommCodeToClauseRel.ORIG_BUSINESS_UNIT = GCLauseCode.BUSINESS_UNIT ");
            nativeQueryStr.append(" AND GCommCodeToClauseRel.BUSINESS_UNIT IN (:BULIST) ");
            Session session = sessionFactory.getCurrentSession();
            NativeQuery commCodeToClauseRelQuery = session.createNativeQuery(nativeQueryStr.toString());
            commCodeToClauseRelQuery.setParameter("COMMCODE", commRefNum);
            commCodeToClauseRelQuery.setParameterList("BULIST", businessUnitList);
            List<Object[]> queryResults = (List<Object[]>)commCodeToClauseRelQuery.list();
            if (queryResults != null && !queryResults.isEmpty()) {
                for (Object[] queryResult : queryResults) {
                    CommCodeClauseCodeRelationDTO commCodeClauseCodeRelationDTO = new CommCodeClauseCodeRelationDTO();
                    commCodeClauseCodeRelationDTO.setCommRefNum((String) queryResult[0]);
                    commCodeClauseCodeRelationDTO.setClauseCode((String) queryResult[1]);
                    commCodeClauseCodeRelationDTO.setBusinessUnit((String) queryResult[2]);
                    commCodeClauseCodeRelationDTO.setOrigBusinessUnit((String) queryResult[3]);
                    commCodeClauseCodeRelationDTO.setClauseDesc((String) queryResult[4]);
                    commCodeClauseCodeRelationDTO.setClauseMtsn(utilDAO.convertBigDecimalToLong((BigDecimal) queryResult[5]));
                    commCodeClauseCodeRelationDTO.setAttachmentGrp(((BigDecimal) queryResult[6]).longValue());
                    commCodeClauseCodeRelationDTO.setGCommCodeToClauseRelPk(((BigDecimal) queryResult[7]).longValue());
                    commCodeClauseCodeRelationDTOs.add(commCodeClauseCodeRelationDTO);
                }
            }
        } catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
            throw ex;
        }
        return commCodeClauseCodeRelationDTOs;
    }
    
    public CommCodeClauseCodeRelationDTO getCommCodeClauseCodeRelation(String commRefNum, String clauseCode, List<String> businessUnitList){
        if (isNullorEmpty(commRefNum) || isNullorEmpty(clauseCode) || businessUnitList == null || businessUnitList.isEmpty()) {
            throw new IllegalArgumentException("Commodity Code, Clause Code and Business Unit Input cannot be NULL or Empty");
        }
        CommCodeClauseCodeRelationDTO commCodeClauseCodeRelationDTO = null;
        try {
            StringBuilder nativeQueryStr = new StringBuilder(500);
            nativeQueryStr.append(" SELECT DISTINCT ");
            nativeQueryStr.append(" GCommCodeToClauseRel.COMM_REF_NUM as commRefNum, ");
            nativeQueryStr.append(" GCommCodeToClauseRel.CLAUSE_CODE as clauseCode, ");
            nativeQueryStr.append(" GCommCodeToClauseRel.BUSINESS_UNIT as businessUnit, ");
            nativeQueryStr.append(" GCommCodeToClauseRel.ORIG_BUSINESS_UNIT as origBusinessUnit, ");
            nativeQueryStr.append(" GClauseCode.CLAUSE_DESC as clauseDesc, ");
            nativeQueryStr.append(" GClauseCode.CLAUSE_MTSN as clauseMtsn, ");
            nativeQueryStr.append(" GClauseCode.ATTACHMENT_GRP as attachmentGrp, ");
            nativeQueryStr.append(" GCommCodeToClauseRel.G_COMM_CODE_TO_CLAUSE_REL_PK AS GCommCodeToClauseRelPk ");
            nativeQueryStr.append(" FROM ");
            nativeQueryStr.append(" G_COMM_CODE_TO_CLAUSE_REL GCommCodeToClauseRel, G_CLAUSE_CODE GClauseCode ");
            nativeQueryStr.append(" WHERE ");
            nativeQueryStr.append(" GCommCodeToClauseRel.COMM_REF_NUM = (:COMMCODE) ");
            nativeQueryStr.append(" AND GCommCodeToClauseRel.CLAUSE_CODE = (:CLAUSE_CODE) ");
            nativeQueryStr.append(" AND GCommCodeToClauseRel.CLAUSE_CODE = GCLauseCode.CLAUSE_CODE ");
            nativeQueryStr.append(" AND GCommCodeToClauseRel.BUSINESS_UNIT = GCLauseCode.BUSINESS_UNIT ");
            nativeQueryStr.append(" AND GCommCodeToClauseRel.BUSINESS_UNIT IN (:BULIST) ");
            Session session = sessionFactory.getCurrentSession();
            NativeQuery commCodeToClauseRelQuery = session.createNativeQuery(nativeQueryStr.toString());
            commCodeToClauseRelQuery.setParameter("COMMCODE", commRefNum);
            commCodeToClauseRelQuery.setParameter("CLAUSE_CODE", clauseCode);
            commCodeToClauseRelQuery.setParameterList("BULIST", businessUnitList);
            Object[] queryResult = (Object[])commCodeToClauseRelQuery.uniqueResult();
            if (queryResult != null) {
                commCodeClauseCodeRelationDTO = new CommCodeClauseCodeRelationDTO();
                commCodeClauseCodeRelationDTO.setCommRefNum((String) queryResult[0]);
                commCodeClauseCodeRelationDTO.setClauseCode((String) queryResult[1]);
                commCodeClauseCodeRelationDTO.setBusinessUnit((String) queryResult[2]);
                commCodeClauseCodeRelationDTO.setOrigBusinessUnit((String) queryResult[3]);
                commCodeClauseCodeRelationDTO.setClauseDesc((String) queryResult[4]);
                commCodeClauseCodeRelationDTO.setClauseMtsn(utilDAO.convertBigDecimalToLong((BigDecimal) queryResult[5]));
                commCodeClauseCodeRelationDTO.setAttachmentGrp(((BigDecimal) queryResult[6]).longValue());
                commCodeClauseCodeRelationDTO.setGCommCodeToClauseRelPk(((BigDecimal) queryResult[7]).longValue());
            }
        } catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
            throw ex;
        }
        return commCodeClauseCodeRelationDTO;
    }

    
    public GCommCodeToClauseRel getGCommCodeToClauseRel(long GCommCodeToClauseRelPk){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCommCodeToClauseRel.class);
        cr.add(Restrictions.eq("GCommCodeToClauseRelPk", GCommCodeToClauseRelPk));
        GCommCodeToClauseRel gCommCodeToClauseRel = (GCommCodeToClauseRel) cr.uniqueResult();   
        return gCommCodeToClauseRel;
    }
    
    public GCommCodeToClauseRel getGCommCodeToClauseRel(String commRefNum, String clauseCode, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCommCodeToClauseRel.class);
        cr.add(Restrictions.eq("commRefNum", commRefNum));
        cr.add(Restrictions.eq("clauseCode", clauseCode));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        GCommCodeToClauseRel gCommCodeToClauseRel = (GCommCodeToClauseRel) cr.uniqueResult();   
        return gCommCodeToClauseRel;
    }
    
    public void updateSaveGCommCodeToLoginRel(GCommCodeToLoginRel gCommCodeToLoginRel, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                session.save(gCommCodeToLoginRel);
            }
            else{
                session.update(gCommCodeToLoginRel);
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
    
    public void deleteGCommCodeToLoginRel(GCommCodeToLoginRel gCommCodeToLoginRel) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.delete(gCommCodeToLoginRel);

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
    
    public void updateSaveGCommCodeToClauseRel(GCommCodeToClauseRel gCommCodeToClauseRel, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                session.save(gCommCodeToClauseRel);
            }
            else{
                session.update(gCommCodeToClauseRel);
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
    
    public void deleteGCommCodeToClauseRel(GCommCodeToClauseRel gCommCodeToClauseRel) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.delete(gCommCodeToClauseRel);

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

    public List<GCommCode> getCommodityCodes(String commodityCode, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCommCode.class);

        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("commRefNum", commodityCode));
        cr.addOrder(Order.desc("GCommCodePk"));

        List<GCommCode> commCodes = cr.list();
        return commCodes;
    }
    
    public List<GCommCode> listCommodityCodes(ListCommCodeRequestDTO req, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCommCode.class);
        if(!isNullorEmpty(req.getLoginId())){
            DetachedCriteria detachedCr = DetachedCriteria.forClass(GCommCodeToLoginRel.class);
            detachedCr.add(Restrictions.in("businessUnit", businessUnitList));
            detachedCr.add(Restrictions.eq("loginid", req.getLoginId()));
            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("commRefNum")));
            cr.add(Subqueries.propertyIn("commRefNum", detachedCr));
        }
        if(!isNullorEmpty(req.getClauseCode())){
            DetachedCriteria detachedCr = DetachedCriteria.forClass(GCommCodeToClauseRel.class);
            detachedCr.add(Restrictions.in("businessUnit", businessUnitList));
            detachedCr.add(Restrictions.eq("clauseCode", req.getClauseCode()));
            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("commRefNum")));
            cr.add(Subqueries.propertyIn("commRefNum", detachedCr));
        }
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        if(!isNullorEmpty(req.getCommRefNum())){
            if(req.getCommRefNum().contains("_") || req.getCommRefNum().contains("%"))
            {
                cr.add(Restrictions.like("commRefNum", req.getCommRefNum()));
            }
            else{
                cr.add(Restrictions.eq("commRefNum", req.getCommRefNum()));
            }
        }
        if(!isNullorEmpty(req.getCommDesc())){
            if(req.getCommDesc().contains("_") || req.getCommDesc().contains("%"))
            {
                cr.add(Restrictions.like("commDesc", req.getCommDesc()));
            }
            else{
                cr.add(Restrictions.eq("commDesc", req.getCommDesc()));
            }
        }
        if(req.getOpportunityCount() != null) {
            cr.add(Restrictions.eq("opportunityCount", req.getOpportunityCount()));
        }
        if(!isNullorEmpty(req.getRStatus())) {
            cr.add(Restrictions.eq("RStatus", req.getRStatus()));
        }
        List<GCommCode> commCodes = cr.list();
        return commCodes;
    }
    
    public Boolean updateSaveCommodityCode(GCommCode commCode, Boolean isNewRecord) throws Exception{
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                commCode.setRStatus("A");
                session.save(commCode);
            }
            else{
                session.update(commCode);
            }

            tx.commit();
            response = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return response;
    }

    
    public List<GCommCodeToClauseRel> getGCommCodeToClauseRelList(
            String commRefNum, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GCommCodeToClauseRel> criteria
                = builder.createQuery(GCommCodeToClauseRel.class);
        Root<GCommCodeToClauseRel> root
                = criteria.from(GCommCodeToClauseRel.class);
        List<Predicate> predicates = new ArrayList<>();

        predicates.add(builder.equal(root.get("commRefNum"), commRefNum));
        predicates.add(builder.or(
                builder.in(root.get("businessUnit")).value(businessUnitList),
                builder.in(root.get("origBusinessUnit")).value(businessUnitList)
        ));

        criteria.select(root)
                .where(builder
                        .and(predicates
                                .toArray(new Predicate[predicates.size()])));
        return session.createQuery(criteria).list();
    }

}
