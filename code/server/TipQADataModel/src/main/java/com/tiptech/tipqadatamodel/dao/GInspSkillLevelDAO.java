// LINT_TAG ABD9C7BF3299523E414EAEEA572D78E08E8EAC0E53E3FAE64AD5C892B0BC26FF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GInspSkillLevel;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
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
        if(!StringHelper.isNullorEmpty(module) && !StringHelper.isNullorEmpty(appliesToValue)){
            if(module.equals("IP")){
                cr.add(Restrictions.eq("appliesToIp", appliesToValue));
            }
            else if(module.equals("RI")){
                cr.add(Restrictions.eq("appliesToRi", appliesToValue));
            }
            else if(module.equals("AM")){
                cr.add(Restrictions.eq("appliesToAm", appliesToValue));
            }
            else if(module.equals("GT")){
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
}
