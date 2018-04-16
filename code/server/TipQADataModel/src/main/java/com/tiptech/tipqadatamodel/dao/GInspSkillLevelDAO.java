/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GInspSkillLevel;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author rs
 */
@Repository(value = "GInspSkillLevelDAO")
@Transactional
public class GInspSkillLevelDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GInspSkillLevel> getSkillLevelList(List<String> businessUnits, String moduleType, String skillLevel, String skillDesc, String trainingTypeCode, String trainingType, String skillClass){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GInspSkillLevel.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        if(!StringHelper.isNullorEmpty(moduleType)){
            switch (moduleType){
                case "RI":
                    cr.add(Restrictions.eq("appliesToRi", "T"));
                    break;
                case "IP":
                    cr.add(Restrictions.eq("appliesToIp", "T"));
                    break;
                case "GT":
                    cr.add(Restrictions.eq("appliesToGt", "T"));
                    break;
                case "AM":
                    cr.add(Restrictions.eq("appliesToAm", "T"));
                    break;
                case "SN":
                    cr.add(Restrictions.eq("appliesToSn", "T"));
                    break;
                case "TM":
                    cr.add(Restrictions.eq("appliesToTm", "T"));
                    break;
                case "NC":
                    cr.add(Restrictions.eq("appliesToNc", "T"));
                    break;
                case "CA":
                    cr.add(Restrictions.eq("appliesToCa", "T"));
                    break;
                default:
                    break;
            }
        }
        if(!StringHelper.isNullorEmpty(skillLevel)){
           if(skillLevel.contains("%") || skillLevel.contains("_")){
               cr.add(Restrictions.like("skillLevel", skillLevel));
           }else{
               cr.add(Restrictions.eq("skillLevel", skillLevel));
           }
        }
        if(!StringHelper.isNullorEmpty(skillDesc)){
           if(skillDesc.contains("%") || skillDesc.contains("_")){
               cr.add(Restrictions.like("skillDesc", skillDesc));
           }else{
               cr.add(Restrictions.eq("skillDesc", skillDesc));
           }
        }
        if(!StringHelper.isNullorEmpty(trainingTypeCode)){
           if(trainingTypeCode.contains("%") || trainingTypeCode.contains("_")){
               cr.add(Restrictions.like("trainingTypeCode", trainingTypeCode));
           }else{
               cr.add(Restrictions.eq("trainingTypeCode", trainingTypeCode));
           }
        }
        if(!StringHelper.isNullorEmpty(trainingType)){
           if(trainingType.contains("%") || trainingType.contains("_")){
               cr.add(Restrictions.like("trainingType", trainingType));
           }else{
               cr.add(Restrictions.eq("trainingType", trainingType));
           }
        }
        if(!StringHelper.isNullorEmpty(skillClass)){
           if(skillClass.contains("%") || skillClass.contains("_")){
               cr.add(Restrictions.like("skillClass", skillClass));
           }else{
               cr.add(Restrictions.eq("skillClass", skillClass));
           }
        }
        List<GInspSkillLevel> skillLevelList = cr.list();
        return skillLevelList;
    }
    
}
