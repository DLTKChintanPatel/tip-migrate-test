// LINT_TAG 35B5008BBA9E7A437F32B093124FBB594C496E2FB59AED9D0F4F72E8088CED19
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.GProject;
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
import org.hibernate.Session;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author lgh
 */

@Repository(value = "ProjectDAO")
@Transactional
public class ProjectDAO extends BaseDAO {

    @Autowired
    private ProjectAccess projectAccess;

    public GProject getContract(String aContract, String businessUnit, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        return getContract(session, aContract, businessUnit, businessUnits);
    }

    public GProject getContract(Session session, String aContract, String businessUnit, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "contract", aContract));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        GProject GProject = null;
        List<GProject> response = queryList(GProject.class, conditions, session);
        if (response != null && !response.isEmpty()) {
            GProject = response.get(0);
            if (response.size() > 1) {
                for (GProject gc : response) {
                    if (businessUnit.equals(gc.getBusinessUnit())) {
                        GProject = gc;
                        break;
                    }
                }
            }
        }
        return GProject;
    }
    
    public GProject getProject(String aProject, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        return getProject(session, aProject, businessUnits);
    }
    
    public GProject getProject(Session session, String aProject, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "project", aProject));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        GProject GProject = querySingle(session, GProject.class, conditions);
        return GProject;
    }
    
    
    public GProject getContractByProject(String aProject, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "project", aProject));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        GProject GProject = querySingle(session, GProject.class, conditions);
        return GProject;
    }
    
    
    public List<GProgramProjectRel> getProgramProjectRel(String aProject, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "project", aProject));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        List<GProgramProjectRel> gProgramProjectRels = queryList(GProgramProjectRel.class, conditions, session);
        return gProgramProjectRels;
    }
    
    
    public List<GProject> getContractList(GetContractRequestDTO request, List<String> businessUnits) {
        List<GProject> response = new ArrayList<>();
        if(request != null){
            StringBuilder sql = new StringBuilder(512);
            sql.append("SELECT *\n" +
                        "  FROM G_PROJECT\n" +
                        " WHERE  \n");
                        if(!isNullorEmpty(request.getProject())){
                            
                            if(request.getProject().contains("%") || request.getProject().contains("_")) {
                                 sql.append( " (PROJECT like :project) AND \n" );
                            } else {
                                sql.append( " (PROJECT = :project) AND \n" );
                            }                           
                        }

                        sql.append( " 1 = 1 \n" );
                        sql.append(projectAccess.createProjectSQL("PROJECT", request.getLoginId(), request.getBusinessUnit(), true) );
                        if(!isNullorEmpty(request.getContract())){
                            if(request.getContract().contains("%") || request.getContract().contains("_")) {
                                sql.append(" AND (CONTRACT LIKE :contract)\n" );
                            } else {
                                sql.append(" AND (CONTRACT = :contract)\n" );
                            }
                        }
                        if (!isNullorEmpty(request.getContractType())) {
                            sql.append(" AND (CONTRACT_TYPE = :contractType)\n");
                        }
                        if(!isNullorEmpty(request.getPriorityRating())){
                            sql.append(" AND (PRIORITY_RATING = :priorityRating)\n" );
                        }
                        if(!isNullorEmpty(request.getAppliesToFracas())){
                            sql.append(" AND (APPLIES_TO_FRACAS = :appliesToFracas)\n" );
                        }
                        if(!isNullorEmpty(request.getProjectDesc())){
                            if(request.getProjectDesc().contains("%") || request.getProjectDesc().contains("_")) {
                                sql.append(" AND (PROJECT_DESC LIKE :projectDesc)\n" );
                            } else {
                                sql.append(" AND (PROJECT_DESC = :projectDesc)\n" );
                            }
                        }
                        if(!isNull(businessUnits) && !businessUnits.isEmpty()){
                            sql.append(" AND (BUSINESS_UNIT IN :businessUnits)\n" );
                        }

                        if(!isNullorEmpty(request.getRStatus())){
                             sql.append(" AND (R_STATUS = :RStatus)");
                        }
                        else {
                            sql.append(" AND (R_STATUS = 'A')");
                        }
                       


            Session session = sessionFactory.getCurrentSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            query.addEntity(GProject.class);
            //query.setParameter("loginid", GProject.getLoginId());
            
            if(!isNullorEmpty(request.getProject())){
                query.setParameter("project", request.getProject());
            }
            if(!isNullorEmpty(request.getContract())){
                query.setParameter("contract", request.getContract());
            }
            if (!isNullorEmpty(request.getContractType())) {
                query.setParameter("contractType", request.getContractType());
            }
            if(!isNullorEmpty(request.getPriorityRating())){
                query.setParameter("priorityRating", request.getPriorityRating());
            }
            if(!isNullorEmpty(request.getAppliesToFracas())){
                query.setParameter("appliesToFracas", request.getAppliesToFracas());
            }
            if(!isNullorEmpty(request.getProjectDesc())){
                query.setParameter("projectDesc", request.getProjectDesc());
            }
            if(!isNull(businessUnits) && !businessUnits.isEmpty()){
                query.setParameterList("businessUnits", businessUnits);
            }
            if(!isNullorEmpty(request.getRStatus())){
                query.setParameter("RStatus", request.getRStatus());
            }
            
            response = query.list();
        }
        
        return response;
    }
    
    
    public List<GProject> getProjectCodesPerModule(List<String> businessUnitList, FindFormProjectListRequestDTO req, String loginId, String projectAccess){
        Session session = sessionFactory.getCurrentSession();
        
        return getProjectCodesPerModule(session, businessUnitList, req, loginId, projectAccess);
    }
    
    public List<GProject> getProjectCodesPerModule(Session session, List<String> businessUnitList, FindFormProjectListRequestDTO req, String loginId, String projectAccess){
        
        Criteria cr = session.createCriteria(GProject.class);
        
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("rStatus", "A"));
        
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
            if(req.getContractType().contains("%") || req.getContractType().contains("_")){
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
        cr.addOrder(Order.asc("project"));
        List<GProject> contractCodes = cr.list();
        
        return contractCodes;
    }
    
    public List<GProject> getContractList(String project, String contract, String priorityRating, String rStatus, List<String> businessUnitList, String loginId){
        return getContractList(null, project, contract, priorityRating, rStatus, businessUnitList, loginId);
    }
    
    public List<GProject> getContractList(Session session, String project, String contract, String priorityRating, String rStatus, List<String> businessUnitList, String loginId){
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT GP.G_PROJECT_PK, \n");
        sql.append("GP.BUSINESS_UNIT, \n");
        sql.append("GP.PROJECT, \n");
        sql.append("GP.CONTRACT, \n");
        sql.append("GP.HOST_PROJECT_ID, \n");
        sql.append("GP.PRIORITY_RATING, \n");
        sql.append("GP.USE_PROJ_MRB_APPR, \n");
        sql.append("GP.APPLIES_TO_FRACAS, \n");
        sql.append("GP.PROJECT_DESC, \n");
        sql.append("GP.CONTRACT_TYPE, \n");
        sql.append("GP.R_STATUS, \n");
        sql.append("GP.HOST_MRP_TYPE, \n");
        sql.append("GP.HOST_LAST_IMPORT_DATE, \n");
        sql.append("GP.HOST_ORGANIZATION, \n");
        sql.append("GP.WHO_MODIFIED, \n");
        sql.append("GP.DATE_MODIFIED \n");
        sql.append("FROM G_PROJECT GP \n");
        
        if(!isNullorEmpty(loginId)) {
            sql.append("LEFT JOIN GD_PROJECT_TO_LOGIN GPTL ON GP.PROJECT = GPTL.PROJECT AND GP.BUSINESS_UNIT = GPTL.BUSINESS_UNIT \n");
        }
        sql.append("WHERE GP.BUSINESS_UNIT IN ( :businessUnitList ) \n");
        if(!isNullorEmpty(project)) {
            sql.append("AND GP.PROJECT LIKE :project \n");
        }
        if(!isNullorEmpty(contract)) {
            sql.append("AND GP.CONTRACT LIKE :contract \n");
        }
        if(!isNullorEmpty(priorityRating)) {
            sql.append("AND GP.PRIORITY_RATING LIKE :priorityRating \n");
        }
        if(!isNullorEmpty(loginId)) {
            sql.append("AND GPTL.LOGINID LIKE :loginId \n");
        }
        sql.append("AND GP.R_STATUS = :rStatus");
        
        if(isNullorEmpty(rStatus)){
            rStatus = "A";
        }
        if(session == null){
            session = sessionFactory.getCurrentSession();
        }
        NativeQuery query = session.createNativeQuery(sql.toString(), GProject.class);
        query.setParameterList("businessUnitList", businessUnitList);
        if(!isNullorEmpty(project)) {
            query.setParameter("project", project);
        }
        if(!isNullorEmpty(contract)) {
            query.setParameter("contract", contract);
        }
        if(!isNullorEmpty(priorityRating)) {
            query.setParameter("priorityRating", priorityRating);
        }
        if(!isNullorEmpty(loginId)) {
            query.setParameter("loginId", loginId);
        }
        query.setParameter("rStatus", rStatus);
        
        return query.list();
    }
    
}
