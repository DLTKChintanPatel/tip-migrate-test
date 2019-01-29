// LINT_TAG 65CB4E285A74F57EA37BEE1DA2AE307C9AC6B48CEE1B2FF373DB1100DF630B14
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GInspSkillLevel;
import com.tiptech.tipqadatamodel.domain.GInspSkillLevelAudit;
import com.tiptech.tipqadatamodel.domain.TmSkillToCourseTemplate;
import com.tiptech.tipqadatamodel.domain.TmSkillToPrereqSkill;
import com.tiptech.tipqadatamodel.domain.TmSkillToProc;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */

@Repository(value = "GInspSkillLevelDAO")
@Transactional
public class GInspSkillLevelDAO {
    final static Logger logger = LogManager.getLogger(GInspSkillLevelDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GInspSkillLevel> getInspSkillLevelList(String skillLevel, String skillDesc, String trainingTypeCode, String trainingType, String skillClass, String module ,String appliesToValue, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GInspSkillLevel.class);
        if(!isNullorEmpty(skillLevel)){
            if(skillLevel.contains("%") || skillLevel.contains("_")){
                cr.add(Restrictions.like("skillLevel", skillLevel));
            }else{
                cr.add(Restrictions.eq("skillLevel", skillLevel));
            }
        }
        if(!isNullorEmpty(skillDesc)){
            if(skillDesc.contains("%") || skillDesc.contains("_")){
                cr.add(Restrictions.like("skillDesc", skillDesc));
            }else{
                cr.add(Restrictions.eq("skillDesc", skillDesc));
            }
        }
        if(!isNullorEmpty(trainingTypeCode)){
            if(trainingTypeCode.contains("%") || trainingTypeCode.contains("_")){
                cr.add(Restrictions.like("trainingTypeCode", trainingTypeCode));
            }else{
                cr.add(Restrictions.eq("trainingTypeCode", trainingTypeCode));
            }
        }

        if(!isNullorEmpty(trainingType)){
            if(trainingType.contains("%") || trainingType.contains("_")){
                cr.add(Restrictions.like("trainingType", trainingType));
            }else{
                cr.add(Restrictions.eq("trainingType", trainingType));
            }
        }
        if(!isNullorEmpty(skillClass)){
            if(skillClass.contains("%") || skillClass.contains("_")){
                cr.add(Restrictions.like("skillClass", skillClass));
            }else{
                cr.add(Restrictions.eq("skillClass", skillClass));
            }
        }
        if(!isNullorEmpty(module) && !isNullorEmpty(appliesToValue)){
            if("IP".equals(module)){
                cr.add(Restrictions.eq("appliesToIp", appliesToValue));
            }
            else if("RI".equals(module)){
                cr.add(Restrictions.eq("appliesToRi", appliesToValue));
            }
            else if("AM".equals(module)){
                cr.add(Restrictions.eq("appliesToAm", appliesToValue));
            }
            else if("GT".equals(module)){
                cr.add(Restrictions.eq("appliesToGt", appliesToValue));
            } 
        }
       
                                
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        List<GInspSkillLevel> skillLevelList = cr.list();
        return skillLevelList;
    }
    
    public GInspSkillLevel checkSkillLevel(String skillLevel, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GInspSkillLevel.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("skillLevel", skillLevel));
        GInspSkillLevel response = (GInspSkillLevel) cr.uniqueResult();  
        return response;
    }
    public GInspSkillLevel checkActiveSkillLevel(String skillLevel, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GInspSkillLevel.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("skillLevel", skillLevel));
        cr.add(Restrictions.eq("RStatus", "A"));
        GInspSkillLevel response = (GInspSkillLevel) cr.uniqueResult();  
        return response;
    }
    
    public List<GInspSkillLevel> getSkillLevelQueryResult ( List<String> businessUnits, String preSkillLevel, String skillLevel, String skillDesc, String appliesToAm, String appliesToCa, String appliesToGt, String appliesToIp, String appliesToRi, String appliesToSn, String appliesToTm, String appliesToNc, String rStatus ) {
        StringBuilder sb = new StringBuilder( 1024 );
        sb.append( " SELECT SL.*");
        if(!isNullorEmpty(preSkillLevel)){
                sb.append(" , PS.PREREQ_SKILL \n");
        }
        sb.append("  FROM G_INSP_SKILL_LEVEL SL \n" );
        if(!isNullorEmpty(preSkillLevel)){
            sb.append( " INNER JOIN TM_SKILL_TO_PREREQ_SKILL PS \n" +
                    "  ON  PS.SKILL_LEVEL = SL.SKILL_LEVEL \n" +
                    "  AND SL.BUSINESS_UNIT = PS.BUSINESS_UNIT \n" +
                    "  AND PS.PREREQ_SKILL = :preSkillLevel \n" );
        }
        sb.append(" WHERE 1=1 ");
        if(!isNullorEmpty(skillLevel)){
            if(skillLevel.contains("%") || skillLevel.contains("_")){
                sb.append(" AND (SL.SKILL_LEVEL = :skillLevel) \n" );
            }
            else{
                sb.append(" AND (SL.SKILL_LEVEL like :skillLevel) \n" );
            }
        }
        if(!isNullorEmpty(skillDesc)){
            if(skillDesc.contains("%") || skillDesc.contains("_")){
                sb.append(" AND (SL.SKILL_DESC = :skillDesc) \n" );
            }
            else{
                sb.append(" AND (SL.SKILL_DESC like :skillDesc) \n" );
            }
        }
        if(!isNullorEmpty(appliesToAm)){
            sb.append(" AND (SL.APPLIES_TO_AM = :appliesToAm) \n" );
        }
        if(!isNullorEmpty(appliesToCa)){
            sb.append(" AND (SL.APPLIES_TO_CA = :appliesToCa) \n" );
        }
        if(!isNullorEmpty(appliesToGt)){
            sb.append(" AND (SL.APPLIES_TO_GT = :appliesToGt) \n" );
        }
        if(!isNullorEmpty(appliesToIp)){
            sb.append(" AND (SL.APPLIES_TO_IP = :appliesToIp) \n" );
        }
        if(!isNullorEmpty(appliesToRi)){
            sb.append(" AND (SL.APPLIES_TO_RI = :appliesToRi) \n" );
        }
        if(!isNullorEmpty(appliesToSn)){
            sb.append(" AND (SL.APPLIES_TO_SN = :appliesToSn) \n" );
        }
        if(!isNullorEmpty(appliesToTm)){
            sb.append(" AND (SL.APPLIES_TO_TM = :appliesToTm) \n" );
        }
        if(!isNullorEmpty(appliesToNc)){
            sb.append(" AND (SL.APPLIES_TO_NC = :appliesToNc) \n" );
        }
        sb.append(" AND (SL.R_STATUS = :rStatus) \n");
        sb.append(" AND (SL.BUSINESS_UNIT IN (:businessUnitList))\n" +
                    "ORDER BY SL.SKILL_LEVEL ASC" );

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter( "rStatus", rStatus );
        query.setParameterList( "businessUnitList", businessUnits );
        if(!isNullorEmpty(preSkillLevel)){
            query.setParameter( "preSkillLevel", preSkillLevel );
        }
        if(!isNullorEmpty(skillLevel)){
            query.setParameter( "skillLevel", skillLevel );
        }
        if(!isNullorEmpty(skillDesc)){
            query.setParameter( "skillDesc", skillDesc );
        }
        if(!isNullorEmpty(appliesToAm)){
            query.setParameter( "appliesToAm", appliesToAm );
        }
        if(!isNullorEmpty(appliesToCa)){
            query.setParameter( "appliesToCa", appliesToCa );
        }
        if(!isNullorEmpty(appliesToGt)){
            query.setParameter( "appliesToGt", appliesToGt );
        }
        if(!isNullorEmpty(appliesToIp)){
            query.setParameter( "appliesToIp", appliesToIp );
        }
        if(!isNullorEmpty(appliesToRi)){
            query.setParameter( "appliesToRi", appliesToRi );
        }     
        if(!isNullorEmpty(appliesToSn)){
            query.setParameter( "appliesToSn", appliesToSn );
        } 
        if(!isNullorEmpty(appliesToTm)){
            query.setParameter( "appliesToTm", appliesToTm );
        } 
        if(!isNullorEmpty(appliesToNc)){
            query.setParameter( "appliesToNc", appliesToNc );
        } 
        List<GInspSkillLevel> response = new ArrayList<>();
        
        List<Object[]> result = query.list();
        
        for(Object[] element: result){
            GInspSkillLevel record = new GInspSkillLevel(element);
            response.add(record);
        }

        return response;
    }
    
    public List<TmSkillToProc> getTmSkillToProcList(String skillLevel, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(TmSkillToProc.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("skillLevel", skillLevel));
        List<TmSkillToProc> response = cr.list();  
        return response;
    }
    
    public boolean deleteProcRecord(TmSkillToProc tmSkillToProc){
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        boolean isSuccess = false;
        try{
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);
            session.delete(tmSkillToProc);

            session.flush();
            transaction.commit();
            session.close();
            isSuccess = true;
        } catch(Exception e) {
            if(transaction != null) {
                transaction.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        
        return isSuccess;
    }
    
    public boolean saveOrUpdateProcRecord(TmSkillToProc tmSkillToProc, boolean isNew){
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        boolean isSuccess = false;
        try{
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);
            if(isNew){
                session.save(tmSkillToProc);
            }
            else{
                session.update(tmSkillToProc);
            }

            session.flush();
            transaction.commit();
            session.close();
            isSuccess = true;
        } catch(Exception e) {
            if(transaction != null) {
                transaction.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        
        return isSuccess;
    }
    
    public List<TmSkillToPrereqSkill> getTmSkillToPrereqSkillList(String skillLevel, String businessUnit, List<String> businessUnitList){
         StringBuilder sb = new StringBuilder( 1024 );
         sb.append("SELECT p.*,\n" +  
                    "       s.SKILL_DESC\n" +
                    "  FROM TM_SKILL_TO_PREREQ_SKILL  p\n" +
                    "       LEFT JOIN G_INSP_SKILL_LEVEL s\n" +
                    "           ON     (p.PREREQ_SKILL = s.SKILL_LEVEL)\n" +
                    "              AND (s.BUSINESS_UNIT IN (:businessUnitList))\n" +
                    " WHERE (p.SKILL_LEVEL = :skillLevel) AND (p.BUSINESS_UNIT = :businessUnit)");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("businessUnitList", businessUnitList);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("skillLevel", skillLevel);
        List<Object[]> resList = query.list();  
        List<TmSkillToPrereqSkill> response = new ArrayList<>();
        for(Object[] element: resList){
            TmSkillToPrereqSkill receord = new TmSkillToPrereqSkill(element);
            response.add(receord);
        }
        return response;
    }
    
    public boolean deletePrereqSkillRecord(TmSkillToPrereqSkill tmSkillToPrereqSkill){
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        boolean isSuccess = false;
        try{
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);
            session.delete(tmSkillToPrereqSkill);

            session.flush();
            transaction.commit();
            session.close();
            isSuccess = true;
        } catch(Exception e) {
            if(transaction != null) {
                transaction.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        
        return isSuccess;
    }
    
    public boolean saveOrUpdatePrereqSkillRecord(TmSkillToPrereqSkill tmSkillToPrereqSkill, boolean isNew){
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        boolean isSuccess = false;
        try{
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);
            if(isNew){
                session.save(tmSkillToPrereqSkill);
            }
            else{
                session.update(tmSkillToPrereqSkill);
            }

            session.flush();
            transaction.commit();
            session.close();
            isSuccess = true;
        } catch(Exception e) {
            if(transaction != null) {
                transaction.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        
        return isSuccess;
    }

    
    public List<TmSkillToCourseTemplate> getTmSkillToCourseTemplateList(String skillLevel, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(TmSkillToCourseTemplate.class);
        cr.add(Restrictions.in("businessUnit", businessUnit));
        cr.add(Restrictions.eq("skillLevel", skillLevel));
        List<TmSkillToCourseTemplate> response = cr.list();  
        return response;
    }
    
    public boolean saveUpdateDeleteInspSkillLevelRecord(GInspSkillLevel gInspSkillLevel, boolean isNew){
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        boolean isSuccess = false;
        try{
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);
            if(isNew) {
                session.save(gInspSkillLevel);
            } else {
                session.update(gInspSkillLevel);
            }
            GInspSkillLevelAudit gInspSkillLevelAudit = new GInspSkillLevelAudit();
            org.springframework.beans.BeanUtils.copyProperties(gInspSkillLevel, gInspSkillLevelAudit);
            gInspSkillLevelAudit.setGInspSkillLevelAuditPk(0);
//            session.save(gInspSkillLevelAudit);

            session.flush();
            transaction.commit();
            session.close();
            isSuccess = true;
        } catch(Exception e) {
            if(transaction != null) {
                transaction.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        
        return isSuccess;
    }
    
    public boolean deleteSkillToCourseTemp(TmSkillToCourseTemplate tmSkillToCourseTemplate){
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        boolean isSuccess = false;
        try{
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);
            session.delete(tmSkillToCourseTemplate);

            session.flush();
            transaction.commit();
            session.close();
            isSuccess = true;
        } catch(Exception e) {
            if(transaction != null) {
                transaction.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        
        return isSuccess;
    }
    
    public boolean saveOrUpdateSkillToCourseTempRecord(TmSkillToCourseTemplate tmSkillToCourseTemplate, boolean isNew){
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        boolean isSuccess = false;
        try{
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);
            if(isNew){
                session.save(tmSkillToCourseTemplate);
            }
            else{
                session.update(tmSkillToCourseTemplate);
            }

            session.flush();
            transaction.commit();
            session.close();
            isSuccess = true;
        } catch(Exception e) {
            if(transaction != null) {
                transaction.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        
        return isSuccess;
    }

    
}
