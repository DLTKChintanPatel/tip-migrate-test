// LINT_TAG E742902CF80714284708FA9A2CB94C840E2F0D408BD03BF8C1BCF9909CB0BD4E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GInspSkillClass;
import com.tiptech.tipqadatamodel.domain.TmCourseTemplates;
import com.tiptech.tipqadatamodel.domain.TmJobCode;
import com.tiptech.tipqadatamodel.domain.TmPersonnelClass;
import com.tiptech.tipqadatamodel.domain.TmPersonnelType;
import com.tiptech.tipqadatamodel.domain.TmRoomSetup;
import com.tiptech.tipqadatamodel.domain.TmSetup;
import com.tiptech.tipqadatamodel.domain.TmSurveyFreq;
import com.tiptech.tipqadatamodel.domain.TmTrainingMethod;
import com.tiptech.tipqadatamodel.domain.TmTrainingType;
import com.tiptech.tipqadatamodel.util.StringHelper;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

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
        TmJobCode tmJobCode = (TmJobCode) cr.uniqueResult();   
        return tmJobCode;        
    }
    
    public List<TmJobCode> getJobTypeCodes(String jobCode, String jobCodeDesc, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(TmJobCode.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        
        if(!StringHelper.isNullorEmpty(RStatus)){
            cr.add(Restrictions.eq("RStatus", RStatus));
        }else{
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        
        if(!StringHelper.isNullorEmpty(jobCode)){
            if(jobCode.contains("%") || jobCode.contains("_")){
                cr.add(Restrictions.like("jobCode", jobCode));
            }else{
                cr.add(Restrictions.eq("jobCode", jobCode));
            }
        }
        
        if(!StringHelper.isNullorEmpty(jobCodeDesc)){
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
    
    public List<TmPersonnelClass> getPersonnelClassList(String personnelClass, String personnelClassDesc, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(TmPersonnelClass.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        
        if(!StringHelper.isNullorEmpty(RStatus)){
            cr.add(Restrictions.eq("RStatus", RStatus));
        }else{
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        
        if(!StringHelper.isNullorEmpty(personnelClass)){
            if(personnelClass.contains("%") || personnelClass.contains("_")){
                cr.add(Restrictions.like("personnelClass", personnelClass));
            }else{
                cr.add(Restrictions.eq("personnelClass", personnelClass));
            }
        }
        
        if(!StringHelper.isNullorEmpty(personnelClassDesc)){
            if(personnelClassDesc.contains("%") || personnelClassDesc.contains("_")){
                cr.add(Restrictions.like("personnelClassDesc", personnelClassDesc));
            }else{
                cr.add(Restrictions.eq("personnelClassDesc", personnelClassDesc));
            }
        }
     
        List<TmPersonnelClass> list = cr.list();
        
        return list;
    } 
    
    public TmPersonnelType getPersonnelType (String value, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(TmPersonnelType.class);
        cr.add(Restrictions.eq("personnelType", value));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        TmPersonnelType tmPersonnelType = (TmPersonnelType) cr.uniqueResult();   
        return tmPersonnelType;        
    }
    
    public List<TmPersonnelType> getPersonnelTypeList(String personnelType, String personnelTypeDesc, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(TmPersonnelType.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        
        if(!StringHelper.isNullorEmpty(RStatus)){
            cr.add(Restrictions.eq("RStatus", RStatus));
        }else{
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        
        if(!StringHelper.isNullorEmpty(personnelType)){
            if(personnelType.contains("%") || personnelType.contains("_")){
                cr.add(Restrictions.like("personnelType", personnelType));
            }else{
                cr.add(Restrictions.eq("personnelType", personnelType));
            }
        }
        
        if(!StringHelper.isNullorEmpty(personnelTypeDesc)){
            if(personnelTypeDesc.contains("%") || personnelTypeDesc.contains("_")){
                cr.add(Restrictions.like("personnelTypeDesc", personnelTypeDesc));
            }else{
                cr.add(Restrictions.eq("personnelTypeDesc", personnelTypeDesc));
            }
        }
     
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
    
    public List<GInspSkillClass> getSkillClassificationList(String skillClass, String skillClassDesc, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GInspSkillClass.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        
        if(!StringHelper.isNullorEmpty(RStatus)){
            cr.add(Restrictions.eq("RStatus", RStatus));
        }else{
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        
        if(!StringHelper.isNullorEmpty(skillClass)){
            if(skillClass.contains("%") || skillClass.contains("_")){
                cr.add(Restrictions.like("skillClass", skillClass));
            }else{
                cr.add(Restrictions.eq("skillClass", skillClass));
            }
        }
        
        if(!StringHelper.isNullorEmpty(skillClassDesc)){
            if(skillClassDesc.contains("%") || skillClassDesc.contains("_")){
                cr.add(Restrictions.like("skillClassDesc", skillClassDesc));
            }else{
                cr.add(Restrictions.eq("skillClassDesc", skillClassDesc));
            }
        }
     
        List<GInspSkillClass> list = cr.list();
        
        return list;
    } 
    
    public TmSurveyFreq getSurveyFollowUp (String value, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(TmSurveyFreq.class);
        cr.add(Restrictions.eq("surveyFreq", value));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        TmSurveyFreq followUp = (TmSurveyFreq) cr.uniqueResult();   
        return followUp;        
    }
    
    public List<TmSurveyFreq> getSurveyFollowUpList(String surveyFreq, String surveyFreqDesc, String RStatus, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(TmSurveyFreq.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        
        if(!StringHelper.isNullorEmpty(RStatus)){
            cr.add(Restrictions.eq("RStatus", RStatus));
        }else{
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        
        if(!StringHelper.isNullorEmpty(surveyFreq)){
            if(surveyFreq.contains("%") || surveyFreq.contains("_")){
                cr.add(Restrictions.like("surveyFreq", surveyFreq));
            }else{
                cr.add(Restrictions.eq("surveyFreq", surveyFreq));
            }
        }
        
        if(!StringHelper.isNullorEmpty(surveyFreqDesc)){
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
        
        if(!StringHelper.isNullorEmpty(RStatus)){
            cr.add(Restrictions.eq("RStatus", RStatus));
        }else{
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        
        if(!StringHelper.isNullorEmpty(trainingMethod)){
            if(trainingMethod.contains("%") || trainingMethod.contains("_")){
                cr.add(Restrictions.like("trainingMethod", trainingMethod));
            }else{
                cr.add(Restrictions.eq("trainingMethod", trainingMethod));
            }
        }
        
        if(!StringHelper.isNullorEmpty(trainingMethodDesc)){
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
        
        if(!StringHelper.isNullorEmpty(RStatus)){
            cr.add(Restrictions.eq("RStatus", RStatus));
        }else{
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        
        if(!StringHelper.isNullorEmpty(roomSetup)){
            if(roomSetup.contains("%") || roomSetup.contains("_")){
                cr.add(Restrictions.like("roomSetup", roomSetup));
            }else{
                cr.add(Restrictions.eq("roomSetup", roomSetup));
            }
        }
        
        if(!StringHelper.isNullorEmpty(roomSetupDesc)){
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
        
        if(!StringHelper.isNullorEmpty(RStatus)){
            cr.add(Restrictions.eq("RStatus", RStatus));
        }else{
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        
        if(!StringHelper.isNullorEmpty(trainingType)){
            if(trainingType.contains("%") || trainingType.contains("_")){
                cr.add(Restrictions.like("trainingType", trainingType));
            }else{
                cr.add(Restrictions.eq("trainingType", trainingType));
            }
        }
        
        if(!StringHelper.isNullorEmpty(trainingTypeDesc)){
            if(trainingTypeDesc.contains("%") || trainingTypeDesc.contains("_")){
                cr.add(Restrictions.like("trainingTypeDesc", trainingTypeDesc));
            }else{
                cr.add(Restrictions.eq("trainingTypeDesc", trainingTypeDesc));
            }
        }
     
        List<TmTrainingType> list = cr.list();
        
        return list;
    } 
    
    public List<TmSetup> getTmSetupList (String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(TmSetup.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.addOrder((Order.desc("tmsetupSn")));
        List<TmSetup> trainingType = cr.list();   
        return trainingType;        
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
        
        List<TmCourseTemplates> courseTemplateList = cr.list();   
        return courseTemplateList;        
    }
    
}
