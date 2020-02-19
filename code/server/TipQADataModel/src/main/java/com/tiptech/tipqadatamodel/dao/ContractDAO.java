// LINT_TAG 590C0C07B0E0F98E2B5B749489FB01C5DB46CAB332CDC4E890A2A8BA5CD3D7E2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GContract;
import com.tiptech.tipqadatamodel.domain.GProgramProjectRel;
import com.tiptech.tipqadatamodel.domain.GProjectIdRel;
import com.tiptech.tipqadatamodel.dto.FindFormProjectListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetContractRequestDTO;
import com.tiptech.tipqadatamodel.util.ProjectAccess;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author lgh
 */

@Repository(value = "ContractDAO")
public class ContractDAO extends BaseDAO {
    
    @Autowired
    private ProjectAccess projectAccess;

    @Transactional
    public GContract getContract(String aContract, String businessUnit, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        return getContract(session, aContract, businessUnit, businessUnits);
    }
    
    public GContract getContract(Session session, String aContract, String businessUnit, List<String> businessUnits) {
        Criteria cr = session.createCriteria(GContract.class);
        cr.add(Restrictions.eq("contract", aContract));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        GContract gContract = null;
        List<GContract> response = cr.list();
         if (response != null && !response.isEmpty()) {
             gContract = response.get(0);
             if (response.size() > 1) {
                 for (GContract gc : response) {
                     if (businessUnit.equals(gc.getBusinessUnit())) {
                         gContract = gc;
                         break;
                     }
                 }
             }
         }
       return gContract;
    }
    
    @Transactional
    public GContract getProject(String aProject, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        return getProject(session, aProject, businessUnits);
    }
    
    public GContract getProject(Session session, String aProject, List<String> businessUnits) {
        Criteria cr = session.createCriteria(GContract.class);
        cr.add(Restrictions.eq("project", aProject));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        GContract gContract = (GContract) cr.uniqueResult();
        return gContract;
    }
    
    @Transactional
    public GContract getContractByProject(String aProject, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GContract.class);
        cr.add(Restrictions.eq("project", aProject));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        GContract gContract = (GContract) cr.uniqueResult();
        return gContract;
    }
    
    @Transactional
    public List<GProgramProjectRel> getProgramProjectRel(String aProject, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GProgramProjectRel.class);
        
        cr.add(Restrictions.eq("project", aProject));
        cr.add(Restrictions.in("businessUnit", businessUnits));        

        List<GProgramProjectRel> gProgramProjectRels = cr.list();
        return gProgramProjectRels;
    }
    
    @Transactional
    public List<GContract> getContractList(GetContractRequestDTO gContract, List<String> businessUnits) {
        List<GContract> response = new ArrayList<>();
        if(gContract != null){
            StringBuilder sql = new StringBuilder(512);
            sql.append("SELECT *\n" +
                        "  FROM G_CONTRACT\n" +
                        " WHERE  \n");
                        if(!isNullorEmpty(gContract.getProject())){
                            
                            if(gContract.getProject().contains("%") || gContract.getProject().contains("_")) {
                                 sql.append( " (PROJECT like :project) AND \n" );
                            } else {
                                sql.append( " (PROJECT = :project) AND \n" );
                            }                           
                        }
                        sql.append( " 1 = 1 \n" );
                        sql.append(projectAccess.createProjectSQL("PROJECT", gContract.getLoginId(), gContract.getBusinessUnit(), true) );
                        if(!isNullorEmpty(gContract.getContract())){
                            if(gContract.getContract().contains("%") || gContract.getContract().contains("_")) {
                                sql.append(" AND (CONTRACT LIKE :contract)\n" );
                            } else {
                                sql.append(" AND (CONTRACT = :contract)\n" );
                            }
                        }
                        if(!isNullorEmpty(gContract.getPriorityRating())){
                            sql.append(" AND (PRIORITY_RATING = :priorityRating)\n" );
                        }
                        if(!isNullorEmpty(gContract.getAppliesToFracas())){
                            sql.append(" AND (APPLIES_TO_FRACAS = :appliesToFracas)\n" );
                        }
                        if(!isNullorEmpty(gContract.getProjectDesc())){
                            if(gContract.getProjectDesc().contains("%") || gContract.getProjectDesc().contains("_")) {
                                sql.append(" AND (PROJECT_DESC LIKE :projectDesc)\n" );
                            } else {
                                sql.append(" AND (PROJECT_DESC = :projectDesc)\n" );
                            }
                        }
                        if(!isNull(businessUnits) && !businessUnits.isEmpty()){
                            sql.append(" AND (BUSINESS_UNIT IN :businessUnits)\n" );
                        }

                        if(!isNullorEmpty(gContract.getRStatus())){
                             sql.append(" AND (R_STATUS = :RStatus)");
                        }
                        else {
                            sql.append(" AND (R_STATUS = 'A')");
                        }
                       


            Session session = sessionFactory.getCurrentSession();
            SQLQuery query = session.createSQLQuery(sql.toString());
            query.addEntity(GContract.class);
//            query.setParameter("loginid", gContract.getLoginId());
            
            if(!isNullorEmpty(gContract.getProject())){
                query.setParameter("project", gContract.getProject());
            }
            if(!isNullorEmpty(gContract.getContract())){
                query.setParameter("contract", gContract.getContract());
            }
            if(!isNullorEmpty(gContract.getPriorityRating())){
                query.setParameter("priorityRating", gContract.getPriorityRating());
            }
            if(!isNullorEmpty(gContract.getAppliesToFracas())){
                query.setParameter("appliesToFracas", gContract.getAppliesToFracas());
            }
            if(!isNullorEmpty(gContract.getProjectDesc())){
                query.setParameter("projectDesc", gContract.getProjectDesc());
            }
            if(!isNull(businessUnits) && !businessUnits.isEmpty()){
                query.setParameterList("businessUnits", businessUnits);
            }
            if(!isNullorEmpty(gContract.getRStatus())){
                query.setParameter("RStatus", gContract.getRStatus());
            }
            
            response = query.list();
        }
        
        return response;
    }
    
    @Transactional
    public List<GContract> getProjectCodesPerModule(List<String> businessUnitList, FindFormProjectListRequestDTO req, String loginId, String projectAccess){
        Session session = sessionFactory.getCurrentSession();
        
        return getProjectCodesPerModule(session, businessUnitList, req, loginId, projectAccess);
    }
    
    public List<GContract> getProjectCodesPerModule(Session session, List<String> businessUnitList, FindFormProjectListRequestDTO req, String loginId, String projectAccess){
        
        Criteria cr = session.createCriteria(GContract.class);
        
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        
        if(!isNullorEmpty(req.getProject())){
            if(req.getProject().contains("%") || req.getProject().contains("_")){
                cr.add(Restrictions.like("project", req.getProject()));
            }else{
                cr.add(Restrictions.eq("project", req.getProject()));
            }
        }
        if(!isNullorEmpty(req.getContract())){
            if(req.getContract().contains("%") || req.getContract().contains("_")){
                cr.add(Restrictions.like("contract", req.getContract()));
            }else{
                cr.add(Restrictions.eq("contract", req.getContract()));
            }
        }
        
        if(!isNullorEmpty(req.getPriorityRating())){
            if(req.getPriorityRating().contains("%") || req.getPriorityRating().contains("_")){
                cr.add(Restrictions.like("priorityRating", req.getPriorityRating()));
            }else{
                cr.add(Restrictions.eq("priorityRating", req.getPriorityRating()));
            } 
        }
        
        if(!isNullorEmpty(req.getDescription())){            
            if(req.getDescription().contains("%") || req.getDescription().contains("_")){
                cr.add(Restrictions.like("projectDesc", req.getDescription()));
            }else{
                cr.add(Restrictions.eq("projectDesc", req.getDescription()));
            } 
        }

        if(!isNullorEmpty(req.getAppliesToFracas())){
            if(req.getAppliesToFracas().contains("%") || req.getAppliesToFracas().contains("_")){
                cr.add(Restrictions.like("appliesToFracas", req.getAppliesToFracas()));
            }else{
                cr.add(Restrictions.eq("appliesToFracas", req.getAppliesToFracas()));
            }
        }
        
        if(!isNullorEmpty(req.getContractType())){            
            if(req.getDescription().contains("%") || req.getDescription().contains("_")){
                cr.add(Restrictions.like("contractType", req.getContractType()));
            }else{
                cr.add(Restrictions.eq("contractType", req.getContractType()));
            } 
        }

        if ("T".equals(req.getUseProgramToProject())) {
            DetachedCriteria detachedCr = DetachedCriteria.forClass(GProgramProjectRel.class);
            detachedCr.add(Restrictions.in("businessUnit", businessUnitList));
            if(!isNullorEmpty(req.getProgramCode())) {
                if(req.getProgramCode().contains("%") || req.getProgramCode().contains("_")) {
                    detachedCr.add(Restrictions.like("programCode", req.getProgramCode()));
                } else {
            detachedCr.add(Restrictions.eq("programCode", req.getProgramCode()));
                }
            }
            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("project")));
            cr.add(Subqueries.propertyIn("project", detachedCr));            
        }

        if (!isNullorEmpty(loginId) && !isNullorEmpty(projectAccess)) {
            DetachedCriteria detachedCr = DetachedCriteria.forClass(GProjectIdRel.class);
            detachedCr.add(Restrictions.in("businessUnit", businessUnitList));
            detachedCr.add(Restrictions.eq("loginid", loginId));
            
            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("project")));
            if ("D".equals(projectAccess)) {
                cr.add(Subqueries.propertyNotIn("project", detachedCr));
            } else if ("A".equals(projectAccess)) {
                cr.add(Subqueries.propertyIn("project", detachedCr));  
            }          
        } 
        
        List<GContract> contractCodes = cr.list();
        
        return contractCodes;
    }
    
    @Transactional
    public List<GContract> getContractList(String project, String contract, String priorityRating, String rStatus, List<String> businessUnitList){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        
        if(!isNullorEmpty(project)){
            conditions.add(new QueryCondition((ConditionType.LIKE), "project", project));
        }
        
        if(!isNullorEmpty(contract)){
            conditions.add(new QueryCondition((ConditionType.LIKE), "contract", contract));
        }
        
        if(!isNullorEmpty(priorityRating)){
            conditions.add(new QueryCondition((ConditionType.LIKE), "priorityRating", priorityRating));
        }
        
        if(isNullorEmpty(rStatus)){
            rStatus = "A";
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        
        List<GContract> response = queryList(GContract.class, conditions);
        return response;
    }
    
    public Boolean updateSaveContract(GContract contract, Boolean isNewRecord) throws Exception{
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                contract.setRStatus("A");
                session.save(contract);
            }
            else{
                session.update(contract);
            }

            tx.commit();
            session.close();
            response = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        return response;
    }
    
}
