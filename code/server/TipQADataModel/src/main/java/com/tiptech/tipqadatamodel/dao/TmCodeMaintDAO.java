// LINT_TAG 59B717663EAFBDF2BAA5E403580D410FE23A4C13C6DAF26132F81899E2F745B6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.*;
import com.tiptech.tipqadatamodel.dto.FindFormSkillPersonnelRequestDTO;
import com.tiptech.tipqadatamodel.dto.SkillPersonnelDataDTO;
import com.tiptech.tipqadatamodel.util.Query;
import org.hibernate.*;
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

import javax.persistence.criteria.*;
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
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "jobCode", value));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        TmJobCode tmJobCode =  querySingle(session, TmJobCode.class, conditions);
        return tmJobCode;
    }

    public List<TmJobCode> getJobTypeCodes(String jobCode, String jobCodeDesc, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));

        if(!isNullorEmpty(RStatus)){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", RStatus));
        }else{
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        }

        if(!isNullorEmpty(jobCode)){
            if(jobCode.contains("%") || jobCode.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "jobCode", jobCode));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "jobCode", jobCode));
            }
        }

        if(!isNullorEmpty(jobCodeDesc)){
            if(jobCodeDesc.contains("%") || jobCodeDesc.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "jobCodeDesc", jobCodeDesc));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "jobCodeDesc", jobCodeDesc));
            }
        }

        List<TmJobCode> jobCodes = queryList(TmJobCode.class, conditions, session);

        return jobCodes;
    }

    public TmPersonnelClass getPersonnelClass (String value, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "personnelClass", value));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        TmPersonnelClass tmPersonnelClass =  querySingle(session, TmPersonnelClass.class, conditions);
        return tmPersonnelClass;
    }

    public List<TmPersonnelClass> getPersonnelClassList(String personnelClass, String personnelClassDesc, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));

        if(!isNullorEmpty(RStatus)){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", RStatus));
        }else{
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        }

        if(!isNullorEmpty(personnelClass)){
            if(personnelClass.contains("%") || personnelClass.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "personnelClass", personnelClass));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "personnelClass", personnelClass));
            }
        }

        if(!isNullorEmpty(personnelClassDesc)){
            if(personnelClassDesc.contains("%") || personnelClassDesc.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "personnelClassDesc", personnelClassDesc));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "personnelClassDesc", personnelClassDesc));
            }
        }
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "personnelClass"));
        List<TmPersonnelClass> list = queryList(TmPersonnelClass.class, conditions, orderConditions, session);

        return list;
    }

    public TmPersonnelType getPersonnelType (String value, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "personnelType", value));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        TmPersonnelType tmPersonnelType =  querySingle(session, TmPersonnelType.class, conditions);
        return tmPersonnelType;
    }

    public List<TmPersonnelType> getPersonnelTypeList(String personnelType, String personnelTypeDesc, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));

        if(!isNullorEmpty(RStatus)){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", RStatus));
        }else{
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        }

        if(!isNullorEmpty(personnelType)){
            if(personnelType.contains("%") || personnelType.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "personnelType", personnelType));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "personnelType", personnelType));
            }
        }

        if(!isNullorEmpty(personnelTypeDesc)){
            if(personnelTypeDesc.contains("%") || personnelTypeDesc.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "personnelTypeDesc", personnelTypeDesc));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "personnelTypeDesc", personnelTypeDesc));
            }
        }
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "personnelType"));
        List<TmPersonnelType> list = queryList(TmPersonnelType.class, conditions, orderConditions, session);

        return list;
    }

    public GInspSkillClass getSkillClassification (String value, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "skillClass", value));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        GInspSkillClass inspSkill =  querySingle(session, GInspSkillClass.class, conditions);
        return inspSkill;
    }

    public List<GInspSkillClass> getSkillClassificationList(String skillClass, String skillClassDesc, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));

        if(!isNullorEmpty(RStatus)){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", RStatus));
        }else{
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        }

        if(!isNullorEmpty(skillClass)){
            if(skillClass.contains("%") || skillClass.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "skillClass", skillClass));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "skillClass", skillClass));
            }
        }

        if(!isNullorEmpty(skillClassDesc)){
            if(skillClassDesc.contains("%") || skillClassDesc.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "skillClassDesc", skillClassDesc));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "skillClassDesc", skillClassDesc));
            }
        }
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "skillClass"));
        List<GInspSkillClass> list = queryList(GInspSkillClass.class, conditions, orderConditions, session);

        return list;
    }

    public List<SkillPersonnelDataDTO> getSkillPersonnelList(FindFormSkillPersonnelRequestDTO request) {
        Session session = sessionFactory.getCurrentSession();
        List<SkillPersonnelDataDTO> skillPersonnelList = null;
        int skillLevelListSize = request.getSkillLevelList() != null ? request.getSkillLevelList().size() : 0;
        StringBuilder sql = new StringBuilder(2048);
//        if(deepSearchLoginId(request)) {
//            return getLoginIdListBasedOnSecGrp(request, securityGroup, session);
//        }

        sql.append("SELECT DISTINCT G_SKILLS_TO_EMP.LOGINID, SKILL_LEVEL, G_SKILLS_TO_EMP.BUSINESS_UNIT, \n");
        sql.append("G_SKILLS_TO_EMP.R_STATUS, DATE_SKILL_OBTAINED, DATE_SKILL_EXPIRES, DATE_EXTENDED \n");
        sql.append("FROM G_SKILLS_TO_EMP \n");
        sql.append("LEFT JOIN AC_IDS ON AC_IDS.LOGINID = G_SKILLS_TO_EMP.LOGINID \n");
        sql.append("LEFT JOIN AC_IDS_BUM ON AC_IDS_BUM.LOGINID = G_SKILLS_TO_EMP.LOGINID AND AC_IDS_BUM.BUSINESS_UNIT = G_SKILLS_TO_EMP.BUSINESS_UNIT \n");
        sql.append("WHERE G_SKILLS_TO_EMP.BUSINESS_UNIT = :businessUnit AND G_SKILLS_TO_EMP.LOGINID IS NOT NULL \n");
        if (skillLevelListSize > 0) {
            sql.append("AND G_SKILLS_TO_EMP.LOGINID IN ( \n");
            sql.append(" 	SELECT STE.LOGINID FROM G_SKILLS_TO_EMP STE \n");
            sql.append(" 	WHERE STE.BUSINESS_UNIT = :businessUnit \n");
            sql.append(" 	AND STE.SKILL_LEVEL IN ( :skillLevels ) \n");
            sql.append(" 	GROUP BY STE.LOGINID \n");
            sql.append(" 	HAVING COUNT(DISTINCT STE.SKILL_LEVEL) = :skillLevelListSize \n");
            sql.append(") \n");
            sql.append("and SKILL_LEVEL in ( :skillLevels ) \n");
        }
        sql.append("AND AC_IDS_BUM.SUPERVISOR = :supervisor \n");


        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", request.getBusinessUnit());
        if (skillLevelListSize > 0) {
            query.setParameterList("skillLevels", request.getSkillLevelList());
            query.setParameter("skillLevelListSize", skillLevelListSize);
        }
        query.setParameter("supervisor", request.getSupervisor());

        //Execute query and get response:
        List<Object[]> queryResult = query.list();
        skillPersonnelList = new ArrayList<>();

        for (Object[] element : queryResult) {
            SkillPersonnelDataDTO record = new SkillPersonnelDataDTO();
            record.setLoginId((String) element[0]);
            record.setSkillLevel((String) element[1]);
            record.setBusinessUnit((String) element[2]);
            record.setRstatus((String) element[3]);
            record.setDateSkillObtained((Date) element[4]);
            record.setDateSkillExpires((Date) element[5]);
            record.setDateExtended((Date) element[6]);
            skillPersonnelList.add(record);
        }
        return skillPersonnelList;
    }

//    private boolean deepSearchLoginId(FindFormSkillPersonnelRequestDTO request) {
//        return isNullorEmpty(request.getSkillLevel()) && !isNullorEmpty(request.getOperationType()) &&
//                ("I".equals(request.getOperationType()) || "S".equals(request.getOperationType()) || "N".equals(request.getOperationType()));
//    }
//
//    private List<SkillPersonnelDataDTO> getLoginIdListBasedOnSecGrp(FindFormSkillPersonnelRequestDTO request, String securityGroup, Session session) {
//        List<SkillPersonnelDataDTO> skillPersonnelList = new ArrayList<>();
//        String sql = getSQLForLogInSearchBasedOnSfeSettingAndSecGrp(request);
//        NativeQuery query = session.createNativeQuery(sql);
//        query.setParameter("securityGroup", securityGroup);
//        query.setParameter("businessUnit", request.getBusinessUnit());
//
//        List<Object[]> queryResult = query.list();
//
//        for (Object[] element : queryResult) {
//            SkillPersonnelDataDTO record = new SkillPersonnelDataDTO();
//            record.setLoginId((String) element[0]);
//            record.setSkillLevel((String) element[1]);
//            record.setBusinessUnit((String) element[2]);
//            record.setRstatus((String) element[3]);
//            record.setDateSkillObtained((Date) element[4]);
//            record.setDateSkillExpires((Date) element[5]);
//            skillPersonnelList.add(record);
//        }
//        return skillPersonnelList;
//    }
//
//    private String getSQLForLogInSearchBasedOnSfeSettingAndSecGrp(FindFormSkillPersonnelRequestDTO requestDTO) {
//        StringBuilder sql = new StringBuilder();
//        sql.append(" SELECT DISTINCT AID.LOGINID,SKILL.SKILL_LEVEL,AID.BUSINESS_UNIT, ");
//        sql.append(" SKILL.R_STATUS,SKILL.DATE_SKILL_OBTAINED,SKILL.DATE_SKILL_EXPIRES ");
//        sql.append(" FROM AC_ID_SECGRP_REL AID INNER JOIN SFE_PWADMIN PWAD ");
//        sql.append(" ON AID.SECURITY_GROUP = PWAD.SECURITY_GROUP AND AID.BUSINESS_UNIT = PWAD.BUSINESS_UNIT ");
//        sql.append(" LEFT JOIN G_SKILLS_TO_EMP SKILL ");
//        sql.append(" ON AID.LOGINID = SKILL.LOGINID AND AID.BUSINESS_UNIT = SKILL.BUSINESS_UNIT ");
//        sql.append(" WHERE ");
//        if("N".equals(requestDTO.getOperationType())) {
//            sql.append(" PWAD.SHOP_FLOOR_MANUFACTURING = 'T' ");
//        } else if("S".equals(requestDTO.getOperationType()) || "I".equals(requestDTO.getOperationType())) {
//            sql.append(" PWAD.SHOP_FLOOR_INSPECTION = 'T' ");
//        } else {
//            sql.append(" 1=0 ");
//        }
//        sql.append(" AND PWAD.SECURITY_GROUP = :securityGroup AND PWAD.BUSINESS_UNIT = :businessUnit ");
//
//        return sql.toString();
//    }


    public TmSurveyFreq getSurveyFollowUp (String value, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "surveyFreq", value));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        TmSurveyFreq followUp =  querySingle(session, TmSurveyFreq.class, conditions);
        return followUp;
    }

    public List<TmSurveyFreq> getSurveyFollowUpList(String surveyFreq, String surveyFreqDesc, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));

        if(!isNullorEmpty(RStatus)){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", RStatus));
        }else{
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        }

        if(!isNullorEmpty(surveyFreq)){
            if(surveyFreq.contains("%") || surveyFreq.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "surveyFreq", surveyFreq));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "surveyFreq", surveyFreq));
            }
        }

        if(!isNullorEmpty(surveyFreqDesc)){
            if(surveyFreqDesc.contains("%") || surveyFreqDesc.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "surveyFreqDesc", surveyFreqDesc));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "surveyFreqDesc", surveyFreqDesc));
            }
        }

        List<TmSurveyFreq> list = queryList(TmSurveyFreq.class, conditions, session);

        return list;
    }

    public TmTrainingMethod getTrainingMethod (String value, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "trainingMethod", value));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        TmTrainingMethod followUp =  querySingle(session, TmTrainingMethod.class, conditions);
        return followUp;
    }

    public List<TmTrainingMethod> getTrainingMethodList(String trainingMethod, String trainingMethodDesc, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));

        if(!isNullorEmpty(RStatus)){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", RStatus));
        }

        if(!isNullorEmpty(trainingMethod)){
            if(trainingMethod.contains("%") || trainingMethod.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "trainingMethod", trainingMethod));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "trainingMethod", trainingMethod));
            }
        }

        if(!isNullorEmpty(trainingMethodDesc)){
            if(trainingMethodDesc.contains("%") || trainingMethodDesc.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "trainingMethodDesc", trainingMethodDesc));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "trainingMethodDesc", trainingMethodDesc));
            }
        }

        List<TmTrainingMethod> list = queryList(TmTrainingMethod.class, conditions, session);

        return list;
    }

    public TmRoomSetup getRoomSetup (String value, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "roomSetup", value));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        TmRoomSetup roomSetup =  querySingle(session, TmRoomSetup.class, conditions);
        return roomSetup;
    }

    public List<TmRoomSetup> getRoomSetupList(String roomSetup, String roomSetupDesc, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));

        if(!isNullorEmpty(RStatus)){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", RStatus));
        }

        if(!isNullorEmpty(roomSetup)){
            if(roomSetup.contains("%") || roomSetup.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "roomSetup", roomSetup));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "roomSetup", roomSetup));
            }
        }

        if(!isNullorEmpty(roomSetupDesc)){
            if(roomSetupDesc.contains("%") || roomSetupDesc.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "roomSetupDesc", roomSetupDesc));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "roomSetupDesc", roomSetupDesc));
            }
        }

        List<TmRoomSetup> list = queryList(TmRoomSetup.class, conditions, session);

        return list;
    }

    public TmTrainingType getTrainingType (String value, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "trainingType", value));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        TmTrainingType trainingType =  querySingle(session, TmTrainingType.class, conditions);
        return trainingType;
    }

    public List<TmTrainingType> getTrainingTypeList(String trainingType, String trainingTypeDesc, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));

        if(!isNullorEmpty(RStatus)){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", RStatus));
        }

        if(!isNullorEmpty(trainingType)){
            if(trainingType.contains("%") || trainingType.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "trainingType", trainingType));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "trainingType", trainingType));
            }
        }

        if(!isNullorEmpty(trainingTypeDesc)){
            if(trainingTypeDesc.contains("%") || trainingTypeDesc.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "trainingTypeDesc", trainingTypeDesc));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "trainingTypeDesc", trainingTypeDesc));
            }
        }
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "trainingType"));
        List<TmTrainingType> list = queryList(TmTrainingType.class, conditions, orderConditions, session);

        return list;
    }

    public List<TmSetup> getTmSetupList (String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_DESC, "tmsetupSn"));
        List<TmSetup> tmSetupList = queryList(TmSetup.class, conditions, orderConditions, session);
        if(!isNull(tmSetupList) && tmSetupList.size() > 0){
            tmSetupList.get(0).setIsActive("A");
        }
        return tmSetupList;
    }

    public TmSetup getTmSetupRecord (String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<TmSetup> criteria = builder.createQuery(TmSetup.class);
        Root<TmSetup> root = criteria.from(TmSetup.class);

        Subquery<Integer> subquery = criteria.subquery(Integer.class);
        Root<TmSetup> subRoot = subquery.from(TmSetup.class);
        subquery.select(builder.max(subRoot.get("tmsetupSn"))).where(builder.equal(subRoot.get("businessUnit"), businessUnit));

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("tmsetupSn"), subquery));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        TmSetup result = session.createQuery(criteria).getSingleResult();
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
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        if(!isNullorEmpty(courseId)){
            if(courseId.contains("%") || courseId.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "courseId", courseId));
            }
            else{
                conditions.add(new QueryCondition(ConditionType.EQ, "courseId", courseId));
            }
        }

        if(!isNullorEmpty(courseDesc)){
            if(courseDesc.contains("%") || courseDesc.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "courseDesc", courseDesc));
            }
            else{
                conditions.add(new QueryCondition(ConditionType.EQ, "courseDesc", courseDesc));
            }
        }

        if(!isNullorEmpty(RStatus)){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", RStatus));
        }
        else{
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        }
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "courseId"));
        List<TmCourseTemplates> courseTemplateList = queryList(TmCourseTemplates.class, conditions, orderConditions, session);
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

    public List<TmSetup> getLatestTmSetupList(List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder( 200 );
        sb.append( " SELECT * " );
        sb.append( " FROM TM_SETUP A" );
        sb.append( " WHERE A.TMSETUP_SN = " );
        sb.append( " (SELECT MAX(B.TMSETUP_SN) " );
        sb.append( "  FROM TM_SETUP B" );
        sb.append( "  WHERE (A.BUSINESS_UNIT = B.BUSINESS_UNIT)) " );
        sb.append( " and A.BUSINESS_UNIT in ( :buList )" );

        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.addEntity( TmSetup.class );
        query.setParameterList( "buList", businessUnitList );

        List<TmSetup> tmSetupList = query.list();
        return tmSetupList;
    }
}
