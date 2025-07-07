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
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.ProjectAccess;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.*;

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
                    if (businessUnit.equals(gc.getBusinessUnit()) && "A".equals(gc.getrStatus())) {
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
            sql.append("SELECT G_PROJECT.*\n" +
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
                                sql.append(" AND LOWER(PROJECT_DESC) LIKE LOWER(:projectDesc)\n" );
                            } else {
                                sql.append(" AND LOWER(PROJECT_DESC) = LOWER(:projectDesc)\n" );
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
            sql.append(" ORDER BY G_PROJECT.DATE_MODIFIED DESC");
                       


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
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GProject> criteriaQuery = builder.createQuery(GProject.class);
        Root<GProject> root = criteriaQuery.from(GProject.class);
        List<Predicate> predicates = new ArrayList<>();

        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.equal(root.get("rStatus"), "A"));
        if (req.isFromContractFindForm()) {
            Expression<String> trimmedContract = builder.trim(root.get("contract"));
            predicates.add(builder.isNotNull(trimmedContract));
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                // For Oracle, explicitly check for both NULL and empty strings
                Predicate notEmptyPredicate = builder.or(
                        builder.notEqual(trimmedContract, ""),
                        builder.isNotNull(trimmedContract)
                );
                predicates.add(notEmptyPredicate);
            } else {
                predicates.add(builder.notEqual(trimmedContract, ""));
            }
        }

        if(!isNullorEmpty(req.getProject())){
            if(req.getProject().contains("%") || req.getProject().contains("_")){
                predicates.add(builder.like(root.get("project"), req.getProject()));
            }else{
                predicates.add(builder.equal(root.get("project"), req.getProject()));
            }
        }
        if(!isNullorEmpty(req.getContract())){
            if(req.getContract().contains("%") || req.getContract().contains("_")){
                predicates.add(builder.like(root.get("contract"), req.getContract()));
            }else{
                predicates.add(builder.equal(root.get("contract"), req.getContract()));
            }
        }
        
        if(!isNullorEmpty(req.getPriorityRating())){
            if(req.getPriorityRating().contains("%") || req.getPriorityRating().contains("_")){
                predicates.add(builder.like(root.get("priorityRating"), req.getPriorityRating()));
            }else{
                predicates.add(builder.equal(root.get("priorityRating"), req.getPriorityRating()));
            } 
        }
        
        if(!isNullorEmpty(req.getDescription())){            
            if(req.getDescription().contains("%") || req.getDescription().contains("_")){
                predicates.add(builder.like(root.get("projectDesc"), req.getDescription()));
            }else{
                predicates.add(builder.equal(root.get("projectDesc"), req.getDescription()));
            } 
        }

        if(!isNullorEmpty(req.getAppliesToFracas())){
            if(req.getAppliesToFracas().contains("%") || req.getAppliesToFracas().contains("_")){
                predicates.add(builder.like(root.get("appliesToFracas"), req.getAppliesToFracas()));
            }else{
                predicates.add(builder.equal(root.get("appliesToFracas"), req.getAppliesToFracas()));
            }
        }
        
        if(!isNullorEmpty(req.getContractType())){            
            if(req.getContractType().contains("%") || req.getContractType().contains("_")){
                predicates.add(builder.like(root.get("contractType"), req.getContractType()));
            }else{
                predicates.add(builder.equal(root.get("contractType"), req.getContractType()));
            } 
        }

        if ("T".equals(req.getUseProgramToProject())) {
            Subquery<String> subquery = criteriaQuery.subquery(String.class);
            Root<GProgramProjectRel> subRoot = subquery.from(GProgramProjectRel.class);
            List<Predicate> subPredicates = new ArrayList<>();
            subPredicates.add(builder.in(subRoot.get("businessUnit")).value(businessUnitList));
            if(!isNullorEmpty(req.getProgramCode())) {
                if(req.getProgramCode().contains("%") || req.getProgramCode().contains("_")) {
                    subPredicates.add(builder.like(subRoot.get("programCode"), req.getProgramCode()));
                } else {
                    subPredicates.add(builder.equal(subRoot.get("programCode"), req.getProgramCode()));
                }
            }
            subquery.select(subRoot.get("project"))
                    .where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])))
                    .groupBy(subRoot.get("project"));
            predicates.add(builder.in(root.get("project")).value(subquery));
        }

        if (!isNullorEmpty(loginId) && !isNullorEmpty(projectAccess)) {
            Subquery<String> subquery = criteriaQuery.subquery(String.class);
            Root<GProjectIdRel> subRoot = subquery.from(GProjectIdRel.class);
            List<Predicate> subPredicates = new ArrayList<>();
            subPredicates.add(builder.in(subRoot.get("businessUnit")).value(businessUnitList));
            subPredicates.add(builder.equal(subRoot.get("loginid"), loginId));
            subquery.select(subRoot.get("project"))
                    .where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])))
                    .groupBy(subRoot.get("project"));
            if ("D".equals(projectAccess)) {
                predicates.add(builder.not(builder.in(root.get("project")).value(subquery)));
            } else if ("A".equals(projectAccess)) {
                predicates.add(builder.in(root.get("project")).value(subquery));
            }          
        }

        criteriaQuery.select(root)
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])))
                .orderBy(builder.asc(root.get("project")));
        List<GProject> contractCodes = session.createQuery(criteriaQuery).getResultList();
        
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
