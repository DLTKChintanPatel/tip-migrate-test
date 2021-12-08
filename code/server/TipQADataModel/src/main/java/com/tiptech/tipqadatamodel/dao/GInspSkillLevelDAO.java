// LINT_TAG 34C48BEE292B701FB1F64EC81214D1776DE6F56D70A0CB13E926468430230FFA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GInspSkillLevel;
import com.tiptech.tipqadatamodel.domain.GInspSkillLevelAudit;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmpHist;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmpTest;
import com.tiptech.tipqadatamodel.domain.TmSkillToCourseTemplate;
import com.tiptech.tipqadatamodel.domain.TmSkillToPrereqSkill;
import com.tiptech.tipqadatamodel.domain.TmSkillToProc;
import com.tiptech.tipqadatamodel.dto.PersonnelToSkillRelationDTO;
import com.tiptech.tipqadatamodel.dto.SkillRelationRecord;
import com.tiptech.tipqadatamodel.dto.SkillRelationRecordsListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SkillToEmpTestRecord;
import com.tiptech.tipqadatamodel.dto.SkillsTestResultsResponseDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.hibernate.type.StandardBasicTypes;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

/**
 *
 * @author Dhaivat
 */

@Repository(value = "GInspSkillLevelDAO")
@Transactional
public class GInspSkillLevelDAO extends BaseDAO{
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
            if("IR".equals(module)) {
                cr.add(
                        Restrictions.or(
                                Restrictions.eq("appliesToIp", appliesToValue),
                                Restrictions.eq("appliesToRi", appliesToValue)));
            } else if("IP".equals(module)){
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
        cr.addOrder(Order.asc("skillLevel"));
       
                                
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
    
    public List<GInspSkillLevel> getSkillLevelQueryResult ( List<String> businessUnits, String preSkillLevel, String skillLevel, String skillDesc, String appliesToAm, String appliesToCa, String appliesToGt, String appliesToIp, String appliesToRi, String appliesToSn, String appliesToTm, String appliesToNc, String rStatus, int limit ) {
        StringBuilder sb = new StringBuilder( 1024 );
        sb.append("SELECT SL.SKILL_LEVEL, ");
        sb.append("SL.SKILL_DESC, ");
        sb.append("SL.APPLIES_TO_RI, ");
        sb.append("SL.APPLIES_TO_IP, ");
        sb.append("SL.APPLIES_TO_GT, ");
        sb.append("SL.APPLIES_TO_AM, ");
        sb.append("SL.BUSINESS_UNIT, ");
        sb.append("SL.FREQUENCY_TYPE, ");
        sb.append("SL.FREQUENCY, ");
        sb.append("SL.WHO_MODIFIED, ");
        sb.append("SL.DATE_MODIFIED, ");
        sb.append("SL.SKILL_LEVEL_MTSN, ");
        sb.append("SL.ATTACHMENT_GRP, ");
        sb.append("SL.APPLIES_TO_SN, ");
        sb.append("SL.REVISION, ");
        sb.append("SL.APPLIES_TO_TM, ");
        sb.append("SL.SKILL_SORT_CODE, ");
        sb.append("SL.TRAINING_TYPE, ");
        sb.append("SL.TRAINING_TYPE_CODE, ");
        sb.append("SL.INIT_TRAINING_FREQ, ");
        sb.append("SL.INIT_TRAINING_FREQ_TYPE, ");
        sb.append("SL.REFRESH_REQ, ");
        sb.append("SL.REFRESH_FREQ, ");
        sb.append("SL.REFRESH_FREQ_TYPE, ");
        sb.append("SL.REFRESH_GRACE, ");
        sb.append("SL.REFRESH_TRAIN_DUR_FREQ, ");
        sb.append("SL.REFRESH_TRAIN_DUR_FREQ_TYPE, ");
        sb.append("SL.TESTING_REQ, ");
        sb.append("SL.GRADE_REQ, ");
        sb.append("SL.GRADE_PARAMS, ");
        sb.append("SL.CERTIFICATE_REQ, ");
        sb.append("SL.ATTACHMENT_GRP2, ");
        sb.append("SL.SKILL_TRAIN_MTSN, ");
        sb.append("SL.APPLIES_TO_NC, ");
        sb.append("SL.CLASSES_REQ, ");
        sb.append("SL.APPLIES_TO_CA, ");
        sb.append("SL.SKILL_CLASS, ");
        sb.append("SL.R_STATUS, ");
        sb.append("SL.G_INSP_SKILL_LEVEL_PK ");
        if(!isNullorEmpty(preSkillLevel)){
                sb.append(" , PS.PREREQ_SKILL \n");
        }
        sb.append("  FROM G_INSP_SKILL_LEVEL SL \n" );
        if(!isNullorEmpty(preSkillLevel)){
            sb.append( " INNER JOIN TM_SKILL_TO_PREREQ_SKILL PS \n" +
                    "  ON  PS.SKILL_LEVEL = SL.SKILL_LEVEL \n" +
                    "  AND SL.BUSINESS_UNIT = PS.BUSINESS_UNIT \n" +
                    "  AND PS.PREREQ_SKILL like :preSkillLevel \n" );
        }
        sb.append(" WHERE 1=1 ");
        if(!isNullorEmpty(skillLevel)){
            if(skillLevel.contains("%") || skillLevel.contains("_")){
                sb.append(" AND (SL.SKILL_LEVEL like :skillLevel) \n" );
            }
            else{
                sb.append(" AND (SL.SKILL_LEVEL = :skillLevel) \n" );
            }
        }
        if(!isNullorEmpty(skillDesc)){
            if(skillDesc.contains("%") || skillDesc.contains("_")){
                sb.append(" AND (SL.SKILL_DESC like :skillDesc) \n" );
            }
            else{
                sb.append(" AND (SL.SKILL_DESC = :skillDesc) \n" );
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
        if (limit > 0) {
            query.setMaxResults(limit);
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
         sb.append("SELECT p.SKILL_LEVEL, p.BUSINESS_UNIT, p.PREREQ_SKILL, p.ORIG_BUSINESS_UNIT, p.TM_SKILL_TO_PREREQ_SKILL_PK,\n" +
                    "       s.SKILL_DESC\n" +
                    "  FROM TM_SKILL_TO_PREREQ_SKILL  p\n" +
                    "       LEFT JOIN G_INSP_SKILL_LEVEL s\n" +
                    "           ON     (p.PREREQ_SKILL = s.SKILL_LEVEL)\n" +
                    "              AND (s.BUSINESS_UNIT IN (:businessUnitList))\n" +
                    " WHERE (p.SKILL_LEVEL = :skillLevel) AND (p.BUSINESS_UNIT = :businessUnit)");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameterList("businessUnitList", businessUnitList);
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
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("skillLevel", skillLevel));
        List<TmSkillToCourseTemplate> response = cr.list();  
        return response;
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
            session.save(gInspSkillLevelAudit);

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
    
    public List<GInspSkillLevelAudit> getInspSkillLevelHistoryList(String skillLevel, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GInspSkillLevelAudit.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("skillLevel", skillLevel));
        List<GInspSkillLevelAudit> response = cr.list();  
        return response;
    }
    
    public SkillRelationRecordsListResponseDTO getSkillRelationList(long pisn, String masterBusinessUnit, String businessUnit, String loginId){
         StringBuilder sb = new StringBuilder( 1024 );
         sb.append("SELECT G_SKILLS_TO_EMP.SKILL_LEVEL,\n" +
                    "         G_SKILLS_TO_EMP.LOGINID,\n" +
                    "         G_SKILLS_TO_EMP.BUSINESS_UNIT,\n" +
                    "         G_SKILLS_TO_EMP.DATE_SKILL_OBTAINED,\n" +
                    "         G_SKILLS_TO_EMP.DATE_SKILL_EXPIRES,\n" +
                    "         G_SKILLS_TO_EMP.R_STATUS,\n" +
                    "         G_SKILLS_TO_EMP.REVISION,\n" +
                    "         G_SKILLS_TO_EMP.DATE_EXTENDED,\n" +
                    "         G_SKILLS_TO_EMP.REASON_MODIFIED,\n" +
                    "         G_SKILLS_TO_EMP.DATE_MODIFIED,\n" +
                    "         G_SKILLS_TO_EMP.WHO_MODIFIED,\n" +
                    "         G_SKILLS_TO_EMP.TEST_SCORE,\n" +
                    "         G_SKILLS_TO_EMP.DATE_TESTED,\n" +
                    "         G_SKILLS_TO_EMP.TEST_RESULT,\n" +
                    "         G_SKILLS_TO_EMP.SKILL_REL_MTSN,\n" +
                    "         G_SKILLS_TO_EMP.ATTACHMENT_GRP,\n" +
                    "         G_SKILLS_TO_EMP.NEXT_ESC_DATE,\n" +
                    "         G_SKILLS_TO_EMP.LAST_ESC_LOGINID,\n" +
                    "         G_SKILLS_TO_EMP.PISN,\n" +
                    "         G_SKILLS_TO_EMP.SKILL_REQ,\n" +
                    "         G_SKILLS_TO_EMP.COURSE_OF_STUDY,\n" +
                    "         G_SKILLS_TO_EMP.SCHOOL_NAME,\n" +
                    "         G_SKILLS_TO_EMP.DATE_ATTENDED,\n" +
                    "         G_SKILLS_TO_EMP.DOCUMENT_ACHIEVED,\n" +
                    "         G_SKILLS_TO_EMP.DESIGNATION_ACHIEVED,\n" +
                    "         G_SKILLS_TO_EMP.ESCSN,\n" +
                    "         G_SKILLS_TO_EMP.ORIG_BUSINESS_UNIT,\n" +
                    "         G_SKILLS_TO_EMP.G_SKILLS_TO_EMP_PK,\n" +
                    "         G_INSP_SKILL_LEVEL.SKILL_DESC,\n" +
                    "         G_INSP_SKILL_LEVEL.APPLIES_TO_AM,\n" +
                    "         G_INSP_SKILL_LEVEL.APPLIES_TO_CA,\n" +
                    "         G_INSP_SKILL_LEVEL.APPLIES_TO_GT,\n" +
                    "         G_INSP_SKILL_LEVEL.APPLIES_TO_IP,\n" +
                    "         G_INSP_SKILL_LEVEL.APPLIES_TO_RI,\n" +
                    "         G_INSP_SKILL_LEVEL.APPLIES_TO_SN,\n" +
                    "         G_INSP_SKILL_LEVEL.APPLIES_TO_TM,\n" +
                    "         G_INSP_SKILL_LEVEL.APPLIES_TO_NC,\n" +
                    "         G_INSP_SKILL_LEVEL.FREQUENCY_TYPE ,\n" +
                    "         G_INSP_SKILL_LEVEL.TESTING_REQ, \n" +
                    "         G_INSP_SKILL_LEVEL.CLASSES_REQ, \n" +
                    "         G_INSP_SKILL_LEVEL.GRADE_REQ, \n" +
                    "         G_INSP_SKILL_LEVEL.CERTIFICATE_REQ \n" +
                    "    FROM G_SKILLS_TO_EMP G_SKILLS_TO_EMP\n" +
                    "         LEFT JOIN G_INSP_SKILL_LEVEL G_INSP_SKILL_LEVEL\n" +
                    "             ON     (G_SKILLS_TO_EMP.SKILL_LEVEL =\n" +
                    "                         G_INSP_SKILL_LEVEL.SKILL_LEVEL)\n" +
                    "                AND (G_INSP_SKILL_LEVEL.BUSINESS_UNIT IN\n" +
                    "                         (G_SKILLS_TO_EMP.BUSINESS_UNIT, :masterBusinessUnit))\n" +
                    "   WHERE     (G_SKILLS_TO_EMP.PISN = :pisn )\n");
                if(!isNullorEmpty(loginId)){
                    sb.append(" AND G_SKILLS_TO_EMP.LOGINID = :loginId \n");
                }
                sb.append("         AND G_SKILLS_TO_EMP.BUSINESS_UNIT = :businessUnit \n" +
                    "         AND (G_SKILLS_TO_EMP.R_STATUS = 'A')\n");
                   // "ORDER BY G_SKILLS_TO_EMP.SKILL_REQ DESC, G_SKILLS_TO_EMP.DATE_MODIFIED DESC");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("masterBusinessUnit", masterBusinessUnit);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("pisn", pisn);
        if(!isNullorEmpty(loginId)){
            query.setParameter("loginId", loginId);
        }
        List<Object[]> resList = query.list();  
        List<SkillRelationRecord> recordList = new ArrayList<>();
        for(Object[] element: resList){
            SkillRelationRecord receord = new SkillRelationRecord(element); //QARBON --> G_SKILLS_TO_EMP
            recordList.add(receord);
        }
        SkillRelationRecordsListResponseDTO response = new SkillRelationRecordsListResponseDTO();
        response.setSkillRealtionList(recordList);
        return response;
    }

    public List<PersonnelToSkillRelationDTO> getPersonnelToSkillRelationByBu(String businessUnit) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append(" SELECT\n");
        sb.append(" TM_PERSONNEL.PISN,\n");
        sb.append(" TM_PERSONNEL.PERSONNEL_ID,\n");
        sb.append(" TM_PERSONNEL.EMAIL,\n");
        sb.append(" TM_PERSONNEL.FIRSTNAME,\n");
        sb.append(" TM_PERSONNEL.LASTNAME, \n");
        sb.append(" G_SKILLS_TO_EMP.LOGINID,\n");
        sb.append(" G_SKILLS_TO_EMP.SKILL_LEVEL,\n");
        sb.append(" G_SKILLS_TO_EMP.DATE_SKILL_EXPIRES,\n");
        sb.append(" G_SKILLS_TO_EMP.BUSINESS_UNIT,\n");
        sb.append(" TM_PERSONNEL_BUM.SUPERVISOR,\n");
        sb.append(" G_SKILLS_TO_EMP.NEXT_ESC_DATE,\n");
        sb.append(" G_SKILLS_TO_EMP.G_SKILLS_TO_EMP_PK,\n");
        sb.append(" G_SKILLS_TO_EMP.LAST_ESC_LOGINID\n");
        sb.append(" FROM\n");
        sb.append(" G_SKILLS_TO_EMP\n");
        sb.append(" LEFT JOIN TM_PERSONNEL ON\n");
        sb.append(" TM_PERSONNEL.PISN = G_SKILLS_TO_EMP.PISN\n");
        sb.append(" AND TM_PERSONNEL.LOGINID = G_SKILLS_TO_EMP.LOGINID\n");
        sb.append(" LEFT JOIN TM_PERSONNEL_BUM ON\n");
        sb.append(" TM_PERSONNEL.PISN = TM_PERSONNEL_BUM.PISN\n");
        sb.append(" WHERE\n");
        sb.append(" G_SKILLS_TO_EMP.BUSINESS_UNIT = :businessUnit\n");
        sb.append("AND G_SKILLS_TO_EMP.R_STATUS = 'A'\n");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("businessUnit", businessUnit);

        List<Object[]> resList = query.list();

        List<PersonnelToSkillRelationDTO> recordList = new ArrayList<>();

        for(Object[] element : resList) {
            PersonnelToSkillRelationDTO personnelToSkillRelation = new PersonnelToSkillRelationDTO();
            personnelToSkillRelation.setPisn(element[0] != null? ((Number)element[0]).longValue() : 0);
            personnelToSkillRelation.setPersonnelId((String)element[1]);
            personnelToSkillRelation.setEmail((String) element[2]);
            personnelToSkillRelation.setFirstName((String) element[3]);
            personnelToSkillRelation.setLastName((String) element[4]);
            personnelToSkillRelation.setLoginId((String) element[5]);
            personnelToSkillRelation.setSkillLevel((String) element[6]);
            personnelToSkillRelation.setDateSkillExpires((Date) element[7]);
            personnelToSkillRelation.setBusinessUnit((String) element[8]);
            personnelToSkillRelation.setSupervisor((String) element[9]);
            personnelToSkillRelation.setNextEscDate((Date) element[10]);
            personnelToSkillRelation.setgSkillsToEmpPk(element[11] != null ? ((Number) element[11]).longValue() : 0);
            personnelToSkillRelation.setLastEscLoginId((String) element[12]);
            recordList.add(personnelToSkillRelation);
        }

        return recordList;
    }

    public List<GSkillsToEmp> getTmPersonnelToSkillRelList(long pisn, String businessUnit, String loginId){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GSkillsToEmp.class);
        cr.add(Restrictions.eq("pisn", pisn));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        if(!isNullorEmpty(loginId)){
            cr.add(Restrictions.eq("loginid", loginId));
        }
        List<GSkillsToEmp> response = cr.list();  
        return response;
    }
    
    public boolean deletePersonnelToSkillRelRecord(GSkillsToEmp gSkillsToEmp){
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        boolean isSuccess = false;
        try{
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);
            session.delete(gSkillsToEmp);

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
    
    public boolean saveOrUpdatePersonnelToSkillLevel(GSkillsToEmp gSkillsToEmp, boolean isNew){
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        boolean isSuccess = false;
        try{
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);
            GSkillsToEmpHist gSkillsToEmpHist = new GSkillsToEmpHist();
            org.springframework.beans.BeanUtils.copyProperties(gSkillsToEmp, gSkillsToEmpHist);

            if(isNew){
                session.save(gSkillsToEmp);
            }
            else{
                session.update(gSkillsToEmp);
            }
            session.save(gSkillsToEmpHist);
            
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
    
    public boolean updateMutiplePersonnelToSkillRecords(List<GSkillsToEmp> skillToEmpList, List<GSkillsToEmpHist> histList){
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        boolean isSuccess = false;
        try{
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);
            
            for(GSkillsToEmp skillToEmp :skillToEmpList){
                GSkillsToEmpHist gSkillsToEmpHist = new GSkillsToEmpHist();
                org.springframework.beans.BeanUtils.copyProperties(skillToEmp, gSkillsToEmpHist);
                session.update(skillToEmp);
            }
            
            for(GSkillsToEmpHist skillToEmpHistRec :histList){
                session.update(skillToEmpHistRec);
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
    
    public SkillsTestResultsResponseDTO getSkillToTestResultList(long pisn, String businessUnit, String skillLevel){
         StringBuilder sb = new StringBuilder( 1024 );
         sb.append("SELECT T.SKILL_LEVEL, T.PISN, T.BUSINESS_UNIT, T.CLASS_SCHEDULE_SN, T.COURSE_ID, T.DATE_CLASS_TAKEN, T.INSTRUCTOR_ID, T.DATE_TEST_RESULT_ENTERED,\n" +
                        " T.WHO_ENTERED_TEST_RESULT, T.TEST_CONSUMED, T.REFRESHER_COURSE_ONLY, T.TEST_SCORE, T.DATE_TESTED, T.TEST_RESULTS, T.G_SKILLS_TO_EMP_TEST_PK,\n" +
                        " C.COURSE_DESC AS DESCRIPTION, S.TRAINING_CLASS_SN AS CLASS_ID\n" +
                        "    FROM G_SKILLS_TO_EMP_TEST T\n" +
                        "         LEFT JOIN TM_COURSE_TEMPLATES C\n" +
                        "             ON T.COURSE_ID = C.COURSE_ID AND T.BUSINESS_UNIT = C.BUSINESS_UNIT\n" +
                        "         LEFT JOIN TM_CLASS_SCHEDULE S\n" +
                        "             ON     S.CLASS_SCHEDULE_SN = T.CLASS_SCHEDULE_SN\n" +
                        "                AND S.BUSINESS_UNIT = T.BUSINESS_UNIT\n" +
                        "   WHERE T.SKILL_LEVEL = :skillLevel AND T.PISN = :pisn AND T.BUSINESS_UNIT = :businessUnit \n" +
                        "ORDER BY T.DATE_TEST_RESULT_ENTERED DESC");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("pisn", pisn);
        query.setParameter("skillLevel", skillLevel);
        List<Object[]> resList = query.list();  
        List<SkillToEmpTestRecord> recordList = new ArrayList<>();
        for(Object[] element: resList){
            SkillToEmpTestRecord receord = new SkillToEmpTestRecord(element);   //QARBON -->G_SKILLS_TO_EMP_TEST
            recordList.add(receord);
        }
        SkillsTestResultsResponseDTO response = new SkillsTestResultsResponseDTO();
        response.setSkillTestResultList(recordList);
        return response;
    }
    
    public List<GSkillsToEmpHist> getSkillstoEmpRelHist(long pisn, String businessUnit, String skillLevel){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GSkillsToEmpHist.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("skillLevel", skillLevel));
        cr.add(Restrictions.eq("pisn", pisn));
        List<GSkillsToEmpHist> response = cr.list();  
        return response;
    }

    public GSkillsToEmp getSkillstoEmpRelByMaxRevision(long pisn, String skillLevel, String loginid, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        long maxRevision = getMaxRevisionOfSkillstoEmpRel(session, pisn, skillLevel, loginid, businessUnit);

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "pisn", pisn));
        conditions.add(new QueryCondition(ConditionType.EQ, "skillLevel", skillLevel));
        if(!isNullorEmpty(loginid)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginid));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "loginid", loginid));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "revision", maxRevision));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(GSkillsToEmp.class, conditions);
    }

    public long getMaxRevisionOfSkillstoEmpRel(Session session, long pisn, String skillLevel, String loginid, String businessUnit) {
        StringBuilder sql = new StringBuilder();
        sql.append("SELECT MAX(REVISION) AS MAXREV FROM G_SKILLS_TO_EMP WHERE PISN = :pisn AND SKILL_LEVEL = :skillLevel\n");
        if(!isNullorEmpty(loginid)) {
            sql.append("AND LOGINID = :loginid \n");
        } else {
            sql.append("AND LOGINID IS NULL \n");
        }
        sql.append("AND BUSINESS_UNIT = :businessUnit \n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addScalar("MAXREV", StandardBasicTypes.LONG);
        query.setParameter("pisn", pisn);
        query.setParameter("skillLevel", skillLevel);
        if(!isNullorEmpty(loginid)) {
            query.setParameter("loginid", loginid);
        }
        query.setParameter("businessUnit", businessUnit);
        Long res = (Long)query.uniqueResult();
        long max = (res == null) ? 0 : res;
        return max;
    }

    public GSkillsToEmpTest getSkillToTestResult(long pisn, String skillLevel, long classScheduleSn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "pisn", pisn));
        conditions.add(new QueryCondition(ConditionType.EQ, "skillLevel", skillLevel));
        conditions.add(new QueryCondition(ConditionType.EQ, "classScheduleSn", classScheduleSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(GSkillsToEmpTest.class, conditions);
    }
    public List<GSkillsToEmp> getSkillLevelRelationListByLoginId(String loginId, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList(GSkillsToEmp.class, conditions);
    }

    public <T, M> List<T> getSkillLevelRelData(List<M> fieldValues, List<String> businessUnitList, String field, Class<T> className) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, field, fieldValues));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(className, conditions);
    }

    public <T> void deleteSkillLevelRelData(String businessUnit, String skillLevel, String typeField, Class<T> className) {
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, typeField, skillLevel));
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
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
