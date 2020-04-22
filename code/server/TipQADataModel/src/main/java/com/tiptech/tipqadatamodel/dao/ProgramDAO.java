// LINT_TAG D072A35EA9DD0DA8690F0CAB94CAE1D2A3A342D4F009F9A4AF4AD20FC06E5149
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ChTypeToProgramCode;
import com.tiptech.tipqadatamodel.domain.GContractProgramRel;
import com.tiptech.tipqadatamodel.domain.GProgramCode;
import com.tiptech.tipqadatamodel.domain.GProjectProgramRel;
import com.tiptech.tipqadatamodel.dto.FindFormProgramListRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author mob
 */

@Repository(value = "ProgramDAO")
public class ProgramDAO extends BaseDAO {
    
    @Transactional
    public GProgramCode getProgram(String program, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GProgramCode.class);
        cr.add(Restrictions.eq("programCode", program));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        
        return (GProgramCode) cr.uniqueResult();
    }
    
    @Transactional
    public List<GProgramCode> getProgramCodesBasedOnModule(List<String> businessUnits, FindFormProgramListRequestDTO req){
        Session session = sessionFactory.getCurrentSession();
        return getProgramCodesBasedOnModule(session, businessUnits, req);
    }
    
    public List<GProgramCode> getProgramCodesBasedOnModule(Session session, List<String> businessUnits, FindFormProgramListRequestDTO req){
        
        
        Criteria cr = session.createCriteria(GProgramCode.class);
        
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));

        if ("T".equals(req.getUseContractToProgram())) {
            DetachedCriteria detachedCr = DetachedCriteria.forClass(GContractProgramRel.class);
            detachedCr.add(Restrictions.in("businessUnit", businessUnits));
            detachedCr.add(Restrictions.eq("contract", req.getContract()));
            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("programCode")));
            cr.add(Subqueries.propertyIn("programCode", detachedCr));            
        }

        if ("T".equals(req.getUseProjectToProgram())) {
            DetachedCriteria detachedCr = DetachedCriteria.forClass(GProjectProgramRel.class);
            detachedCr.add(Restrictions.in("businessUnit", businessUnits));
            detachedCr.add(Restrictions.eq("project", req.getProject()));
            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("programCode")));
            cr.add(Subqueries.propertyIn("programCode", detachedCr));            
        }
        
        if ("T".equals(req.getUseChTypeToProgram())) {
            DetachedCriteria detachedCr = DetachedCriteria.forClass(ChTypeToProgramCode.class);
            detachedCr.add(Restrictions.in("businessUnit", businessUnits));
            detachedCr.add(Restrictions.eq("chType", req.getChType()));
            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("programCode")));
            cr.add(Subqueries.propertyIn("programCode", detachedCr));            
        }
        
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
        cr.addOrder(Order.asc("programCode"));
        List<GProgramCode> programCodes = cr.list();
        
        return programCodes;
    }
    
    @Transactional
    public GProgramCode getProgramRecord(String program, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GProgramCode.class);
        cr.add(Restrictions.eq("programCode", program));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        
        return (GProgramCode) cr.uniqueResult();
    }
    
    public void updateSaveProgramCode(GProgramCode programCode, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                programCode.setRStatus("A");
                session.save(programCode);
            }
            else{
                session.update(programCode);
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
    
    @Transactional
    public List<GProgramCode> getProgramCodeList(String programCode, String programDesc, String appliesToFracas, String useAutogenTraceInRi, String useProgramMrbAppr, String rStatus, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GProgramCode.class);
        
        if(!StringHelper.isNullorEmpty(rStatus)){
            cr.add(Restrictions.eq("RStatus", rStatus));
        }else{
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        
        if(!StringHelper.isNullorEmpty(programCode)){
            if(programCode.contains("%") || programCode.contains("_")){
                cr.add(Restrictions.like("programCode", programCode));
            }else{
                cr.add(Restrictions.eq("programCode", programCode));
            }
        }
        
        if(!StringHelper.isNullorEmpty(programDesc)){
            if(programDesc.contains("%") || programDesc.contains("_")){
                cr.add(Restrictions.like("programDesc", programDesc));
            }else{
                cr.add(Restrictions.eq("programDesc", programDesc));
            }
        }
        
        if(!StringHelper.isNullorEmpty(appliesToFracas)){
            cr.add(Restrictions.eq("appliesToFracas", appliesToFracas));
        }
        
        if(!StringHelper.isNullorEmpty(useAutogenTraceInRi)){
            cr.add(Restrictions.eq("useAutogenTraceInRi", useAutogenTraceInRi));
        }
        
        if(!StringHelper.isNullorEmpty(useProgramMrbAppr)){
            cr.add(Restrictions.eq("useProgramMrbAppr", useProgramMrbAppr));
        }
        

        cr.add(Restrictions.in("businessUnit", businessUnits));
        List<GProgramCode> response = cr.list();
        return response;
    }
    
}
