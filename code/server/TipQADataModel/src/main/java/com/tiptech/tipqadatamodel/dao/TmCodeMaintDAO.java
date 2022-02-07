// LINT_TAG 7CA1A2074948D73B6862603D8E1D2E3D2FFB1C24246DB5964ED5C5B080C7CA7E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GInspSkillClass;
import com.tiptech.tipqadatamodel.domain.TmCourseTemplates;
import com.tiptech.tipqadatamodel.domain.TmJobCode;
import com.tiptech.tipqadatamodel.domain.TmPersonnel;
import com.tiptech.tipqadatamodel.domain.TmPersonnelClass;
import com.tiptech.tipqadatamodel.domain.TmPersonnelType;
import com.tiptech.tipqadatamodel.domain.TmRoomSetup;
import com.tiptech.tipqadatamodel.domain.TmSetup;
import com.tiptech.tipqadatamodel.domain.TmSurveyFreq;
import com.tiptech.tipqadatamodel.domain.TmTrainingMethod;
import com.tiptech.tipqadatamodel.domain.TmTrainingType;
import com.tiptech.tipqadatamodel.dto.FindFormSkillPersonnelRequestDTO;
import com.tiptech.tipqadatamodel.dto.SkillPersonnelDataDTO;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projection;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author rs
 */
@Repository(value = "TmCodeMaintDAO")
@Transactional
public class TmCodeMaintDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public TmJobCode getJobTypeCode (String value, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(TmJobCode.class);
        cr.add(Restrictions.eq("jobCode", value));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        List<TmJobCode> tmJobCode = cr.list();
        return tmJobCode.size() > 0 ? tmJobCode.get(0) : null;
    }
    
    public List<TmJobCode> getJobTypeCodes(String jobCode, String jobCodeDesc, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(TmJobCode.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        
        if(!isNullorEmpty(RStatus)){
            cr.add(Restrictions.eq("RStatus", RStatus));
        }else{
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        
        if(!isNullorEmpty(jobCode)){
            if(jobCode.contains("%") || jobCode.contains("_")){
                cr.add(Restrictions.like("jobCode", jobCode));
            }else{
                cr.add(Restrictions.eq("jobCode", jobCode));
            }
        }
        
        if(!isNullorEmpty(jobCodeDesc)){
            if(jobCodeDesc.contains("%") || jobCodeDesc.contains("_")){
                cr.add(Restrictions.like("jobCodeDesc", jobCodeDesc));
            }else{
                cr.add(Restrictions.eq("jobCodeDesc", jobCodeDesc));
            }
        }
     
        List<TmJobCode> jobCodes = cr.list();
        
        return jobCodes;
    } 
    
    public TmPersonnelClass getPersonnelClass (String value, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(TmPersonnelClass.class);
        cr.add(Restrictions.eq("personnelClass", value));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        TmPersonnelClass tmPersonnelClass = (TmPersonnelClass) cr.uniqueResult();   
        return tmPersonnelClass;        
    }

    public List<TmPersonnelClass> getDuplicatePersonnelClassList (String value, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(TmPersonnelClass.class);
        cr.add(Restrictions.eq("personnelClass", value));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        List<TmPersonnelClass> tmPersonnelClass = cr.list();
        return tmPersonnelClass;
    }

    public List<TmPersonnelClass> getDuplicatePersonnelClass(String value, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(TmPersonnelClass.class);
        cr.add(Restrictions.eq("personnelClass", value));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        List<TmPersonnelClass> tmPersonnelClass = cr.list();
        return tmPersonnelClass;
    }
    
    public List<TmPersonnelClass> getPersonnelClassList(String personnelClass, String personnelClassDesc, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(TmPersonnelClass.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        
        if(!isNullorEmpty(RStatus)){
            cr.add(Restrictions.eq("RStatus", RStatus));
        }else{
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        
        if(!isNullorEmpty(personnelClass)){
            if(personnelClass.contains("%") || personnelClass.contains("_")){
                cr.add(Restrictions.like("personnelClass", personnelClass));
            }else{
                cr.add(Restrictions.eq("personnelClass", personnelClass));
            }
        }
        
        if(!isNullorEmpty(personnelClassDesc)){
            if(personnelClassDesc.contains("%") || personnelClassDesc.contains("_")){
                cr.add(Restrictions.like("personnelClassDesc", personnelClassDesc));
            }else{
                cr.add(Restrictions.eq("personnelClassDesc", personnelClassDesc));
            }
        }
        cr.addOrder(Order.asc("personnelClass"));
        List<TmPersonnelClass> list = cr.list();
        
        return list;
    } 
    
    public TmPersonnelType getPersonnelType (String value, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(TmPersonnelType.class);
        cr.add(Restrictions.eq("personnelType", value));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        List<TmPersonnelType> tmPersonnelType = cr.list();   
        return tmPersonnelType.size() > 0 ? tmPersonnelType.get(0) : null;        
    }

    public List<TmPersonnelType> getPersonnelTypeList (String value, List<String> businessUnitList){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "personnelType", value));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(TmPersonnelType.class, conditions);
    }
    
    public List<TmPersonnelType> getPersonnelTypeList(String personnelType, String personnelTypeDesc, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(TmPersonnelType.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        
        if(!isNullorEmpty(RStatus)){
            cr.add(Restrictions.eq("RStatus", RStatus));
        }else{
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        
        if(!isNullorEmpty(personnelType)){
            if(personnelType.contains("%") || personnelType.contains("_")){
                cr.add(Restrictions.like("personnelType", personnelType));
            }else{
                cr.add(Restrictions.eq("personnelType", personnelType));
            }
        }
        
        if(!isNullorEmpty(personnelTypeDesc)){
            if(personnelTypeDesc.contains("%") || personnelTypeDesc.contains("_")){
                cr.add(Restrictions.like("personnelTypeDesc", personnelTypeDesc));
            }else{
                cr.add(Restrictions.eq("personnelTypeDesc", personnelTypeDesc));
            }
        }
        cr.addOrder(Order.asc("personnelType"));
        List<TmPersonnelType> list = cr.list();
        
        return list;
    } 
    
    public GInspSkillClass getSkillClassification (String value, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GInspSkillClass.class);
        cr.add(Restrictions.eq("skillClass", value));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        GInspSkillClass inspSkill = (GInspSkillClass) cr.uniqueResult();   
        return inspSkill;        
    }

    public List<GInspSkillClass> getSkillClassificationList (String value, List<String> businessUnitList){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "skillClass", value));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(GInspSkillClass.class, conditions);
    }
    
    public List<GInspSkillClass> getSkillClassificationList(String skillClass, String skillClassDesc, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GInspSkillClass.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));

        if(!isNullorEmpty(RStatus)){
            cr.add(Restrictions.eq("RStatus", RStatus));
        }else{
            cr.add(Restrictions.eq("RStatus", "A"));
        }

        if(!isNullorEmpty(skillClass)){
            if(skillClass.contains("%") || skillClass.contains("_")){
                cr.add(Restrictions.like("skillClass", skillClass));
            }else{
                cr.add(Restrictions.eq("skillClass", skillClass));
            }
        }

        if(!isNullorEmpty(skillClassDesc)){
            if(skillClassDesc.contains("%") || skillClassDesc.contains("_")){
                cr.add(Restrictions.like("skillClassDesc", skillClassDesc));
            }else{
                cr.add(Restrictions.eq("skillClassDesc", skillClassDesc));
            }
        }
        cr.addOrder(Order.asc("skillClass"));
        List<GInspSkillClass> list = cr.list();

        return list;
    }

    public List<SkillPersonnelDataDTO> getSkillPersonnelList(FindFormSkillPersonnelRequestDTO request, String securityGroup) {
        Session session = sessionFactory.getCurrentSession();
        List<SkillPersonnelDataDTO> skillPersonnelList = null;
        StringBuilder sql = new StringBuilder(2048);
        if(deepSearchLoginId(request)) {
            return getLoginIdListBasedOnSecGrp(request, securityGroup, session);
        }

        sql.append("SELECT DISTINCT LOGINID,SKILL_LEVEL,BUSINESS_UNIT, \n");
        sql.append("R_STATUS,DATE_SKILL_OBTAINED,DATE_SKILL_EXPIRES \n");
        sql.append("FROM G_SKILLS_TO_EMP WHERE SKILL_LEVEL=:skillLevel AND BUSINESS_UNIT=:businessUnit AND LOGINID IS NOT NULL\n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("skillLevel", request.getSkillLevel());
        query.setParameter("businessUnit", request.getBusinessUnit());

        //Execute query and get response:
        List<Object[]> queryResult = query.list();
        skillPersonnelList = new ArrayList<>();

        for (Object[] element : queryResult) {
            SkillPersonnelDataDTO record = new SkillPersonnelDataDTO();
            record.setLoginId((String) element[0]);
            record.setSkillLevel((String) element[1]);
            record.setBusinessUnit((String) element[2]);
            record.setRstatus((String) element[3]);
            record.setDate_skill_obtained((Date) element[4]);
            record.setDate_skill_expired((Date) element[5]);
            skillPersonnelList.add(record);
        }
        return skillPersonnelList;
    }

    private boolean deepSearchLoginId(FindFormSkillPersonnelRequestDTO request) {
        return isNullorEmpty(request.getSkillLevel()) && !isNullorEmpty(request.getOperationType()) &&
                ("I".equals(request.getOperationType()) || "S".equals(request.getOperationType()) || "N".equals(request.getOperationType()));
    }

    private List<SkillPersonnelDataDTO> getLoginIdListBasedOnSecGrp(FindFormSkillPersonnelRequestDTO request, String securityGroup, Session session) {
        List<SkillPersonnelDataDTO> skillPersonnelList = new ArrayList<>();
        String sql = getSQLForLogInSearchBasedOnSfeSettingAndSecGrp(request);
        NativeQuery query = session.createNativeQuery(sql);
        query.setParameter("securityGroup", securityGroup);
        query.setParameter("businessUnit", request.getBusinessUnit());

        List<Object[]> queryResult = query.list();

        for (Object[] element : queryResult) {
            SkillPersonnelDataDTO record = new SkillPersonnelDataDTO();
            record.setLoginId((String) element[0]);
            record.setSkillLevel((String) element[1]);
            record.setBusinessUnit((String) element[2]);
            record.setRstatus((String) element[3]);
            record.setDate_skill_obtained((Date) element[4]);
            record.setDate_skill_expired((Date) element[5]);
            skillPersonnelList.add(record);
        }
        return skillPersonnelList;
    }

    private String getSQLForLogInSearchBasedOnSfeSettingAndSecGrp(FindFormSkillPersonnelRequestDTO requestDTO) {
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT DISTINCT AID.LOGINID,SKILL.SKILL_LEVEL,AID.BUSINESS_UNIT, ");
        sql.append(" SKILL.R_STATUS,SKILL.DATE_SKILL_OBTAINED,SKILL.DATE_SKILL_EXPIRES ");
        sql.append(" FROM AC_ID_SECGRP_REL AID INNER JOIN SFE_PWADMIN PWAD ");
        sql.append(" ON AID.SECURITY_GROUP = PWAD.SECURITY_GROUP AND AID.BUSINESS_UNIT = PWAD.BUSINESS_UNIT ");
        sql.append(" LEFT JOIN G_SKILLS_TO_EMP SKILL ");
        sql.append(" ON AID.LOGINID = SKILL.LOGINID AND AID.BUSINESS_UNIT = SKILL.BUSINESS_UNIT ");
        sql.append(" WHERE ");
        if("N".equals(requestDTO.getOperationType())) {
            sql.append(" PWAD.SHOP_FLOOR_MANUFACTURING = 'T' ");
        } else if("S".equals(requestDTO.getOperationType()) || "I".equals(requestDTO.getOperationType())) {
            sql.append(" PWAD.SHOP_FLOOR_INSPECTION = 'T' ");
        } else {
            sql.append(" 1=0 ");
        }
        sql.append(" AND PWAD.SECURITY_GROUP = :securityGroup AND PWAD.BUSINESS_UNIT = :businessUnit ");

        return sql.toString();
    }


    public TmSurveyFreq getSurveyFollowUp (String value, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(TmSurveyFreq.class);
        cr.add(Restrictions.eq("surveyFreq", value));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        TmSurveyFreq followUp = (TmSurveyFreq) cr.uniqueResult();   
        return followUp;        
    }

    public List<TmSurveyFreq> getSurveyFollowUpList (String value, List<String> businessUnitList){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "surveyFreq", value));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(TmSurveyFreq.class, conditions);
    }
    
    public List<TmSurveyFreq> getSurveyFollowUpList(String surveyFreq, String surveyFreqDesc, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(TmSurveyFreq.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        
        if(!isNullorEmpty(RStatus)){
            cr.add(Restrictions.eq("RStatus", RStatus));
        }else{
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        
        if(!isNullorEmpty(surveyFreq)){
            if(surveyFreq.contains("%") || surveyFreq.contains("_")){
                cr.add(Restrictions.like("surveyFreq", surveyFreq));
            }else{
                cr.add(Restrictions.eq("surveyFreq", surveyFreq));
            }
        }
        
        if(!isNullorEmpty(surveyFreqDesc)){
            if(surveyFreqDesc.contains("%") || surveyFreqDesc.contains("_")){
                cr.add(Restrictions.like("surveyFreqDesc", surveyFreqDesc));
            }else{
                cr.add(Restrictions.eq("surveyFreqDesc", surveyFreqDesc));
            }
        }
     
        List<TmSurveyFreq> list = cr.list();
        
        return list;
    } 
    
    public TmTrainingMethod getTrainingMethod (String value, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(TmTrainingMethod.class);
        cr.add(Restrictions.eq("trainingMethod", value));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        TmTrainingMethod followUp = (TmTrainingMethod) cr.uniqueResult();   
        return followUp;        
    }
    
    public List<TmTrainingMethod> getTrainingMethodList(String trainingMethod, String trainingMethodDesc, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(TmTrainingMethod.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        
        if(!isNullorEmpty(RStatus)){
            cr.add(Restrictions.eq("RStatus", RStatus));
        }
        
        if(!isNullorEmpty(trainingMethod)){
            if(trainingMethod.contains("%") || trainingMethod.contains("_")){
                cr.add(Restrictions.like("trainingMethod", trainingMethod));
            }else{
                cr.add(Restrictions.eq("trainingMethod", trainingMethod));
            }
        }
        
        if(!isNullorEmpty(trainingMethodDesc)){
            if(trainingMethodDesc.contains("%") || trainingMethodDesc.contains("_")){
                cr.add(Restrictions.like("trainingMethodDesc", trainingMethodDesc));
            }else{
                cr.add(Restrictions.eq("trainingMethodDesc", trainingMethodDesc));
            }
        }
     
        List<TmTrainingMethod> list = cr.list();
        
        return list;
    } 
    
    public TmRoomSetup getRoomSetup (String value, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(TmRoomSetup.class);
        cr.add(Restrictions.eq("roomSetup", value));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        TmRoomSetup roomSetup = (TmRoomSetup) cr.uniqueResult();   
        return roomSetup;        
    }
    
    public List<TmRoomSetup> getRoomSetupList(String roomSetup, String roomSetupDesc, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(TmRoomSetup.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        
        if(!isNullorEmpty(RStatus)){
            cr.add(Restrictions.eq("RStatus", RStatus));
        }
        
        if(!isNullorEmpty(roomSetup)){
            if(roomSetup.contains("%") || roomSetup.contains("_")){
                cr.add(Restrictions.like("roomSetup", roomSetup));
            }else{
                cr.add(Restrictions.eq("roomSetup", roomSetup));
            }
        }
        
        if(!isNullorEmpty(roomSetupDesc)){
            if(roomSetupDesc.contains("%") || roomSetupDesc.contains("_")){
                cr.add(Restrictions.like("roomSetupDesc", roomSetupDesc));
            }else{
                cr.add(Restrictions.eq("roomSetupDesc", roomSetupDesc));
            }
        }
     
        List<TmRoomSetup> list = cr.list();
        
        return list;
    } 
    
    public TmTrainingType getTrainingType (String value, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(TmTrainingType.class);
        cr.add(Restrictions.eq("trainingType", value));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        TmTrainingType trainingType = (TmTrainingType) cr.uniqueResult();   
        return trainingType;        
    }
    
    public List<TmTrainingType> getTrainingTypeList(String trainingType, String trainingTypeDesc, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(TmTrainingType.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        
        if(!isNullorEmpty(RStatus)){
            cr.add(Restrictions.eq("RStatus", RStatus));
        }
        
        if(!isNullorEmpty(trainingType)){
            if(trainingType.contains("%") || trainingType.contains("_")){
                cr.add(Restrictions.like("trainingType", trainingType));
            }else{
                cr.add(Restrictions.eq("trainingType", trainingType));
            }
        }
        
        if(!isNullorEmpty(trainingTypeDesc)){
            if(trainingTypeDesc.contains("%") || trainingTypeDesc.contains("_")){
                cr.add(Restrictions.like("trainingTypeDesc", trainingTypeDesc));
            }else{
                cr.add(Restrictions.eq("trainingTypeDesc", trainingTypeDesc));
            }
        }
        cr.addOrder(Order.asc("trainingType"));
        List<TmTrainingType> list = cr.list();
        
        return list;
    } 
    
    public List<TmSetup> getTmSetupList (String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(TmSetup.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.addOrder((Order.desc("tmsetupSn")));
        List<TmSetup> tmSetupList = cr.list(); 
        if(!isNull(tmSetupList) && tmSetupList.size() > 0){
            tmSetupList.get(0).setIsActive("A");
        }
        return tmSetupList;        
    }
    
    public TmSetup getTmSetupRecord (String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        DetachedCriteria maxRevisionQuery = DetachedCriteria.forClass(TmSetup.class);
        Projection proj = Projections.max("tmsetupSn");
        maxRevisionQuery.add(Restrictions.eq("businessUnit", businessUnit));
        maxRevisionQuery.setProjection(proj);

        Criteria cr = session.createCriteria(TmSetup.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Subqueries.propertyEq("tmsetupSn", maxRevisionQuery));
        TmSetup result = (TmSetup) cr.uniqueResult();   
        return result;
    }
    
    public void saveTmSetup(TmSetup tmSetup) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {  //This list should never be so big we need to commit in batches. 
            Date currentDate = dateUtils.getCurrentUTCDate();
            tmSetup.setRevisionDate(currentDate);
//            snSetup.setSnsetupSn(snSetup.getSnsetupSn() + 1); DDD: added in the service
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            session.saveOrUpdate( tmSetup );
            tx.commit();
//                session.flush();  //Hibernate doesn't connect to the pk generator so a flush after each save is needed.
            session.clear();
            session.close();
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }
    
    public List<TmCourseTemplates> getTmCourseTemplateList (String businessUnit, String courseId, String courseDesc, String RStatus){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(TmCourseTemplates.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        if(!isNullorEmpty(courseId)){
            if(courseId.contains("%") || courseId.contains("_")){
                cr.add(Restrictions.like("courseId", courseId));
            }
            else{
                cr.add(Restrictions.eq("courseId", courseId));
            }
        }
        
        if(!isNullorEmpty(courseDesc)){
            if(courseDesc.contains("%") || courseDesc.contains("_")){
                cr.add(Restrictions.like("courseDesc", courseDesc));
            }
            else{
                cr.add(Restrictions.eq("courseDesc", courseDesc));
            }
        }
        
        if(!isNullorEmpty(RStatus)){
            cr.add(Restrictions.eq("RStatus", RStatus));  
        }
        else{
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        cr.addOrder(Order.asc("courseId"));
        List<TmCourseTemplates> courseTemplateList = cr.list();   
        return courseTemplateList;        
    }

    public List<TmTrainingType> getTmTrainingTypeList(List<String> types, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "trainingType", types));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(TmTrainingType.class, conditions);
    }

    public List<GInspSkillClass> getGInspSkillClassList(List<String> skillClassList, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "skillClass", skillClassList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(GInspSkillClass.class, conditions);
    }

    public List<TmTrainingMethod> getTmTrainingMethodList(List<String> methodList, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "trainingMethod", methodList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(TmTrainingMethod.class, conditions);
    }

    public List<TmRoomSetup> getTmRoomSetupList(List<String> setupList, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "roomSetup", setupList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(TmRoomSetup.class, conditions);
    }

    public List<TmCourseTemplates> getTmCourseTemplatesList(List<String> courseIdList, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "courseId", courseIdList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(TmCourseTemplates.class, conditions);
    }

    public List<TmSurveyFreq> getTmSurveyFreqList(List<String> surveyFreqList, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "surveyFreq", surveyFreqList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(TmSurveyFreq.class, conditions);
    }

    public List<TmPersonnel> getTmPersonnelList(List<String> personnelIds, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "personnelId", personnelIds));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(TmPersonnel.class, conditions);
    }
}
