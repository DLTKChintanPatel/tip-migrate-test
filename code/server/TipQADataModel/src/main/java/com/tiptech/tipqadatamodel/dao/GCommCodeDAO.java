// LINT_TAG 8D743380A4C036DF2A4767E17A93F1E91FBEC71F3C4AD09A618703285D3C92E1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCommCode;
import com.tiptech.tipqadatamodel.domain.GCommCodeToClauseRel;
import com.tiptech.tipqadatamodel.domain.GCommCodeToLoginRel;
import com.tiptech.tipqadatamodel.dto.CommCodeLoginIdRelationDTO;
import com.tiptech.tipqadatamodel.dto.ListCommCodeRequestDTO;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.ArrayList;
import java.util.List;
/*
import java.lang.annotation.Annotation;
import javax.persistence.ColumnResult;
import javax.persistence.ConstructorResult;
import javax.persistence.EntityResult;
import javax.persistence.FieldResult;
import javax.persistence.SqlResultSetMapping;*/
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author jmc
 */
@Repository(value = "GCommCodeDAO")
@Transactional
public class GCommCodeDAO {
    
    final static Logger logger = LogManager.getLogger(GCommCodeDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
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
        List<GCommCode> commCodes = cr.list();   
        return commCodes;
    }
    
    public GCommCode getCommodityCode(String commodityCode, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCommCode.class);
        cr.add(Restrictions.eq("commRefNum", commodityCode));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        GCommCode commCodes = (GCommCode) cr.uniqueResult();   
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
             nativeQueryStr.append(" SELECT ");
             nativeQueryStr.append(" GCommCodeToLoginRel.COMM_REF_NUM as commRefNum, ");
             nativeQueryStr.append(" Acids.LOGINID as loginId, Acids.FIRSTNAME as firstName, ");
             nativeQueryStr.append(" Acids.LASTNAME as lastName, Acids.PHONE as phoneNumber, ");
             nativeQueryStr.append(" AcidsBum.DEPT_NUM as departmentNumber, AcidsBum.PERSONNEL_TITLE as title, ");
             nativeQueryStr.append(" AcidsBum.BUSINESS_UNIT as businessUnit ");
             nativeQueryStr.append(" FROM ");
             nativeQueryStr.append(" AC_IDS Acids, G_COMM_CODE_TO_LOGIN_REL GCommCodeToLoginRel, AC_IDS_BUM AcidsBum ");
             nativeQueryStr.append(" WHERE ");
             nativeQueryStr.append(" GCommCodeToLoginRel.COMM_REF_NUM like (:COMMCODE) ");
             nativeQueryStr.append(" AND GCommCodeToLoginRel.LOGINID = Acids.LOGINID ");
             nativeQueryStr.append(" AND AcidsBum.BUSINESS_UNIT IN (:BULIST) ");
             nativeQueryStr.append(" AND AcidsBum.LOGINID = Acids.LOGINID ");
             
                        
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
                      
                      commCodeLoginIdRelRecords.add(commCodeLoginIdRelationDTO);
                  }
              }
         } catch (Exception ex) {
             logger.error("Unable to load all fields from the database.", ex);
             throw ex;
         }
        return commCodeLoginIdRelRecords;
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
    
    public void updateSaveCommodityCode(GCommCode commCode, Boolean isNewRecord) throws Exception{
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
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }
}
