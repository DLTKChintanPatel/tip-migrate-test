/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GProgramCode;
import com.tiptech.tipqadatamodel.dto.FindFormProgramListRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author mob
 */

@Repository(value = "ProgramDAO")
@Transactional
public class ProgramDAO extends BaseDAO {
    
    public GProgramCode getProgram(String program, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GProgramCode.class);
        cr.add(Restrictions.eq("programCode", program));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        
        return (GProgramCode) cr.uniqueResult();
    }
    
    public List<GProgramCode> getProgramCodesBasedOnModule(List<String> businessUnit, FindFormProgramListRequestDTO req){
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GProgramCode.class);
        
        cr.add(Restrictions.in("businessUnit", businessUnit));
        cr.add(Restrictions.eq("RStatus", "A"));;
        
        if(!StringHelper.isNullorEmpty(req.getProgramCode())){
            if(req.getProgramCode().contains("_") || req.getProgramCode().contains("%")){
                cr.add(Restrictions.like("programCode", req.getProgramCode()));
            }
            else{
                cr.add(Restrictions.eq("programCode", req.getProgramCode()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getDescription())){
            if(req.getDescription().contains("_") || req.getDescription().contains("%")){
                cr.add(Restrictions.like("programDesc", req.getDescription()));
            }
            else{
                cr.add(Restrictions.eq("programDesc", req.getDescription()));
            }
            
        }
        
        if(!StringHelper.isNullorEmpty(req.getAppliesToFracas())){
            cr.add(Restrictions.eq("appliesToFracas", req.getAppliesToFracas()));
        }
        
        List<GProgramCode> programCodes = cr.list();
        
        return programCodes;
    }
}
