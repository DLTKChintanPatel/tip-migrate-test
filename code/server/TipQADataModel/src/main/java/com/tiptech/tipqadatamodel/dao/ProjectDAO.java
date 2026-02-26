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
import com.tiptech.tipqadatamodel.dto.FindFormProjectListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetContractRequestDTO;
import com.tiptech.tipqadatamodel.dto.ParameterizedFilter;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.ProjectAccess;

import static com.tiptech.tipqadatamodel.util.ListUtils.isListNullOrEmpty;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

import java.util.*;

import static java.util.Objects.isNull;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.*;
import com.tiptech.tipqadatamodel.util.Pair;

import java.util.stream.Collectors;
import java.util.ArrayList;

/**
 *
 * @author lgh
 */

@Repository(value = "ProjectDAO")
@Transactional
public class ProjectDAO extends BaseDAO {


    @Autowired
    private ProjectAccess projectAccess;

    @Autowired
    private PaginationUtilDAO paginationUtilDAO; // *** NEW: Add this dependency ***

    // *** NEW: Internal enum for column mapping (similar to ItemDAO.ItemMasterListColumns) ***
    // Bug 2441819: Added dataType information for case-insensitive sorting support
    // Field types verified from GProject.java domain entity
    private static enum ProjectFindFromColumns {
        contract(Map.of("dbName", "G_PROJECT", "columnName1", "CONTRACT", "dataType", "string")),
        project(Map.of("dbName", "G_PROJECT", "columnName1", "PROJECT", "dataType", "string")),
        dateModified(Map.of("dbName", "G_PROJECT", "columnName1", "DATE_MODIFIED", "dataType", "date")),
        businessUnit(Map.of("dbName", "G_PROJECT", "columnName1", "BUSINESS_UNIT", "dataType", "string")),
        priorityRating(Map.of("dbName", "G_PROJECT", "columnName1", "PRIORITY_RATING", "dataType", "string")),
        projectDesc(Map.of("dbName", "G_PROJECT", "columnName1", "PROJECT_DESC", "dataType", "string")),
        appliesToFracas(Map.of("dbName", "G_PROJECT", "columnName1", "APPLIES_TO_FRACAS", "dataType", "string")),
        contractType(Map.of("dbName", "G_PROJECT", "columnName1", "CONTRACT_TYPE", "dataType", "string")),
        rStatus(Map.of("dbName", "G_PROJECT", "columnName1", "R_STATUS", "dataType", "string")),
        programCode(Map.of("dbName", "G_PROJECT", "columnName1", "PROGRAM_CODE", "dataType", "string"));

        private Map<String, String> projectListColumnIndicator;

        private ProjectFindFromColumns(Map<String, String> projectListColumnIndicator) {
            this.projectListColumnIndicator = projectListColumnIndicator;
        }

        public Map<String, String> getProjectListColumnIndicator() {
            return projectListColumnIndicator;
        }

        public static Map<String, String> getMappedColumn(String key) {
            for (ProjectFindFromColumns mapper : ProjectFindFromColumns.values()) {
                if (mapper.name().equalsIgnoreCase(key)) {
                    return mapper.getProjectListColumnIndicator();
                }
            }
            return null;
        }

        public static Map<String, Map<String, String>> toMap() {
            return Arrays.stream(values())
                    .collect(Collectors.toMap(
                            Enum::name,
                            ProjectFindFromColumns::getProjectListColumnIndicator
                    ));
        }
    }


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

    public FindFormProjectListResponseDTO getProjectCodesPerModuleWithPagination(List<String> businessUnitList,
                                                                          FindFormProjectListRequestDTO req,
                                                                          String loginId,
                                                                          String projectAccess) {
        Session session = sessionFactory.getCurrentSession();
        FindFormProjectListResponseDTO result = new FindFormProjectListResponseDTO();

        // Initialize pagination variables
        String lockString = "";
        String currentDate = "";
        Map<String, String> loadOptions = req.getLoadOptions();
        if (loadOptions == null) {
            loadOptions = new HashMap<>();
        }

        Long skipRows = 0L;
        Long takeRows = 0L;
        if (loadOptions != null && loadOptions.size() > 0 && !isNull(loadOptions.get("take"))) {
            takeRows = Long.parseLong(loadOptions.get("take"));
        }
        if (loadOptions != null && loadOptions.size() > 0 && !isNull(loadOptions.get("skip"))) {
            skipRows = Long.parseLong(loadOptions.get("skip"));
        }

        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            lockString = "WITH (NOLOCK)";
            currentDate = "GETDATE()";
        } else {
            currentDate = "SYSDATE";
        }

        // Handle filtering and sorting using standard PaginationUtilDAO
        String filterString = "";
        Map<String, Object> filterParams = new HashMap<>();
        ArrayList<Pair<String, String>> sortOptions = new ArrayList<>();

        if (loadOptions.containsKey("sort")) {
            sortOptions = paginationUtilDAO.getSortOptions(loadOptions.get("sort"));
        }

        // Use standard parameterized filter parsing from PaginationUtilDAO
        if (loadOptions.containsKey("filter")) {
            ParameterizedFilter filterCriteria = paginationUtilDAO.getFilterStringWithParameters(
                loadOptions.get("filter"),
                ProjectFindFromColumns.toMap()
            );
            filterString = filterCriteria.getFilterString();
            filterParams = filterCriteria.getParameters();
        }

        // Replace table name with alias in filter string - PaginationUtilDAO uses "G_PROJECT" but we use "GP" alias
        if (!filterString.isEmpty()) {
            filterString = filterString.replace("G_PROJECT.", "GP.");
        }

        // Build query using CTE pattern (like PoLineItemDAO) - COUNT(*) OVER() before pagination
        StringBuilder sql = new StringBuilder(2048);
        List<GProject> projects = new ArrayList<>();
        Long totalCount = 0L;

        // Use CTE pattern when totalCount is required (following PoLineItemDAO.java:110-235)
        if(req.getRequireTotalCount() != null && req.getRequireTotalCount()) {
            // CTE 1: Filter all matching projects - EXPLICITLY list columns for reliable index mapping
            sql.append("WITH ProjectBase AS (\n");
            sql.append("    SELECT\n");
            sql.append("        GP.G_PROJECT_PK,\n");
            sql.append("        GP.BUSINESS_UNIT,\n");
            sql.append("        GP.PROJECT,\n");
            sql.append("        GP.CONTRACT,\n");
            sql.append("        GP.HOST_PROJECT_ID,\n");
            sql.append("        GP.PRIORITY_RATING,\n");
            sql.append("        GP.USE_PROJ_MRB_APPR,\n");
            sql.append("        GP.APPLIES_TO_FRACAS,\n");
            sql.append("        GP.PROJECT_DESC,\n");
            sql.append("        GP.CONTRACT_TYPE,\n");
            sql.append("        GP.R_STATUS,\n");
            sql.append("        GP.HOST_MRP_TYPE,\n");
            sql.append("        GP.HOST_LAST_IMPORT_DATE,\n");
            sql.append("        GP.HOST_ORGANIZATION,\n");
            sql.append("        GP.WHO_MODIFIED,\n");
            sql.append("        GP.DATE_MODIFIED\n");
           // sql.append("        ,GP.PROGRAM_CODE\n");
            sql.append("    FROM G_PROJECT GP " + lockString + "\n");
            sql.append("    WHERE GP.BUSINESS_UNIT IN (:businessUnitList) AND GP.R_STATUS = 'A'\n");

            // CODE ADDED FOR CHECKING CONTRACT NULL
            if (req.isFromContractFindForm()) {
                if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                    sql.append("    AND GP.CONTRACT IS NOT NULL AND LENGTH(TRIM(GP.CONTRACT)) > 0\n");
                } else {
                    sql.append("    AND GP.CONTRACT IS NOT NULL AND GP.CONTRACT <> ''\n");
                }
            }

            // Apply parsed filter from PaginationUtilDAO
            if (!filterString.isEmpty()) {
                sql.append("    AND (");
                sql.append(filterString);
                sql.append(")\n");
            }

            // Add all filtering conditions
            if(!isNullorEmpty(req.getProject())) {
                if(req.getProject().contains("%") || req.getProject().contains("_")) {
                    sql.append("    AND GP.PROJECT LIKE :project\n");
                } else {
                    sql.append("    AND GP.PROJECT = :project\n");
                }
            }
            if(!isNullorEmpty(req.getContract())) {
                if(req.getContract().contains("%") || req.getContract().contains("_")) {
                    sql.append("    AND GP.CONTRACT LIKE :contract\n");
                } else {
                    sql.append("    AND GP.CONTRACT = :contract\n");
                }
            }
            if(!isNullorEmpty(req.getPriorityRating())) {
                if(req.getPriorityRating().contains("%") || req.getPriorityRating().contains("_")) {
                    sql.append("    AND GP.PRIORITY_RATING LIKE :priorityRating\n");
                } else {
                    sql.append("    AND GP.PRIORITY_RATING = :priorityRating\n");
                }
            }
            if(!isNullorEmpty(req.getDescription())) {
                if(req.getDescription().contains("%") || req.getDescription().contains("_")) {
                    sql.append("    AND GP.PROJECT_DESC LIKE :description\n");
                } else {
                    sql.append("    AND GP.PROJECT_DESC = :description\n");
                }
            }
            if(!isNullorEmpty(req.getAppliesToFracas())) {
                if(req.getAppliesToFracas().contains("%") || req.getAppliesToFracas().contains("_")) {
                    sql.append("    AND GP.APPLIES_TO_FRACAS LIKE :appliesToFracas\n");
                } else {
                    sql.append("    AND GP.APPLIES_TO_FRACAS = :appliesToFracas\n");
                }
            }
            if(!isNullorEmpty(req.getContractType())) {
                if(req.getContractType().contains("%") || req.getContractType().contains("_")) {
                    sql.append("    AND GP.CONTRACT_TYPE LIKE :contractType\n");
                } else {
                    sql.append("    AND GP.CONTRACT_TYPE = :contractType\n");
                }
            }
            if("T".equals(req.getUseProgramToProject())) {
                sql.append("    AND GP.PROJECT IN (SELECT DISTINCT project FROM G_PROGRAM_PROJECT_REL " + lockString + " WHERE BUSINESS_UNIT IN (:businessUnitList)");
                if(!isNullorEmpty(req.getProgramCode())) {
                    if(req.getProgramCode().contains("%") || req.getProgramCode().contains("_")) {
                        sql.append(" AND PROGRAM_CODE LIKE :programCode");
                    } else {
                        sql.append(" AND PROGRAM_CODE = :programCode");
                    }
                }
                sql.append(")\n");
            }
            if(!isNullorEmpty(loginId) && !isNullorEmpty(projectAccess)) {
                if("D".equals(projectAccess)) {
                    sql.append("    AND GP.PROJECT NOT IN (SELECT DISTINCT project FROM G_PROJECT_ID_REL " + lockString + " WHERE BUSINESS_UNIT IN (:businessUnitList) AND LOGINID = :loginId)\n");
                } else if("A".equals(projectAccess)) {
                    sql.append("    AND GP.PROJECT IN (SELECT DISTINCT project FROM G_PROJECT_ID_REL " + lockString + " WHERE BUSINESS_UNIT IN (:businessUnitList) AND LOGINID = :loginId)\n");
                }
            }

            // CTE 2: Add COUNT(*) OVER() to count ALL filtered rows before pagination
            sql.append("),\n");
            sql.append("ProjectWithCount AS (\n");
            sql.append("    SELECT\n");
            sql.append("        ProjectBase.*,\n");
            sql.append("        COUNT(*) OVER() AS TOTAL_COUNT\n");
            sql.append("    FROM ProjectBase\n");
            sql.append(")\n");

            // Final SELECT with pagination applied AFTER counting
            sql.append("SELECT * FROM ProjectWithCount\n");

            // Apply sorting
            if(isListNullOrEmpty(sortOptions)) {
                sql.append("ORDER BY DATE_MODIFIED DESC\n");
            } else {
                sql.append("ORDER BY ");
                for (int i = 0; i < sortOptions.size(); i++) {
                    if (i > 0) sql.append(", ");
                    String sortSelector = sortOptions.get(i).getLeft();
                    String sortOrder = sortOptions.get(i).getRight();
                    Map<String, String> columnInfo = ProjectFindFromColumns.getMappedColumn(sortSelector);
                    String columnName = columnInfo.get("columnName1");
                    sql.append(columnName).append(" ").append(sortOrder);
                }
                sql.append("\n");
            }

            // Apply pagination at the outermost level
            if (req.getLoadOptions() != null && !req.getLoadOptions().containsKey("export")) {
                paginationUtilDAO.getSkipAndTakeRowQueryString(loadOptions, sql);
            }

            // Execute CTE query with Object[] mapping (following PoLineItemDAO pattern)
            NativeQuery countQuery = session.createNativeQuery(sql.toString());

            // Set all parameters
            countQuery.setParameterList("businessUnitList", businessUnitList);

            if(!isNullorEmpty(req.getProject())) {
                countQuery.setParameter("project", req.getProject());
            }
            if(!isNullorEmpty(req.getContract())) {
                countQuery.setParameter("contract", req.getContract());
            }
            if(!isNullorEmpty(req.getPriorityRating())) {
                countQuery.setParameter("priorityRating", req.getPriorityRating());
            }
            if(!isNullorEmpty(req.getDescription())) {
                countQuery.setParameter("description", req.getDescription());
            }
            if(!isNullorEmpty(req.getAppliesToFracas())) {
                countQuery.setParameter("appliesToFracas", req.getAppliesToFracas());
            }
            if(!isNullorEmpty(req.getContractType())) {
                countQuery.setParameter("contractType", req.getContractType());
            }
            if("T".equals(req.getUseProgramToProject()) && !isNullorEmpty(req.getProgramCode())) {
                countQuery.setParameter("programCode", req.getProgramCode());
            }
            if(!isNullorEmpty(loginId) && !isNullorEmpty(projectAccess) &&
               ("D".equals(projectAccess) || "A".equals(projectAccess))) {
                countQuery.setParameter("loginId", loginId);
            }

            // Set filter parameters from PaginationUtilDAO
            for (Map.Entry<String, Object> entry : filterParams.entrySet()) {
                countQuery.setParameter(entry.getKey(), entry.getValue());
            }

            // Set pagination parameters
            if (req.getLoadOptions() != null && !req.getLoadOptions().containsKey("export")) {
                countQuery.setParameter("skipRows", skipRows);
                if(takeRows != null && takeRows > 0) {
                    countQuery.setParameter("takeRows", takeRows);
                }
            }

            // Execute query and process results - following PoLineItemDAO.java:323-349 pattern
            List<Object[]> queryResult = countQuery.list();

            for(Object[] item : queryResult) {
                GProject project = new GProject();
                // Map columns in explicit order from CTE (NOT SELECT *)
                // Column order matches ProjectBase CTE definition
                int idx = 0;
                // Index 0: G_PROJECT_PK
                project.setgProjectPK(item[idx] != null ? ((Number) item[idx]).longValue() : 0);
                idx++;
                // Index 1-15: All other columns in CTE order
                project.setBusinessUnit((String) item[idx++]);          // Index 1
                project.setProject((String) item[idx++]);               // Index 2
                project.setContract((String) item[idx++]);              // Index 3
                project.setHostProjectId(item[idx] != null ? ((Number) item[idx]).longValue() : null);  // Index 4
                idx++;
                project.setPriorityRating((String) item[idx++]);        // Index 5
                project.setUseProjMrbAppr((String) item[idx++]);        // Index 6
                project.setAppliesToFracas((String) item[idx++]);       // Index 7
                project.setProjectDesc((String) item[idx++]);           // Index 8
                project.setContractType((String) item[idx++]);          // Index 9
                project.setrStatus((String) item[idx++]);               // Index 10
                project.setHostMrpType((String) item[idx++]);           // Index 11
                project.setHostLastImportDate(item[idx] != null ? (Date) item[idx] : null);  // Index 12
                idx++;
                project.setHostOrganization((String) item[idx++]);      // Index 13
                project.setWhoModified((String) item[idx++]);           // Index 14
                project.setDateModified(item[idx] != null ? (Date) item[idx] : null);  // Index 15
                idx++;
               // project.setProgramCode((String) item[idx++]);           // If uncommented, would be Index 16

                // Get total count from the last column - Index 16: TOTAL_COUNT (since PROGRAM_CODE excluded)
                if (totalCount == 0 && item.length > idx) {
                    totalCount = ((Number) item[idx]).longValue();
                }

                projects.add(project);
            }

        } else {
            // When count not required, simple query without CTE
            sql.append("SELECT GP.* FROM G_PROJECT GP " + lockString + " WHERE GP.BUSINESS_UNIT IN (:businessUnitList) AND GP.R_STATUS = 'A' ");

            if (req.isFromContractFindForm()) {
                if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                    sql.append("AND GP.CONTRACT IS NOT NULL AND LENGTH(TRIM(GP.CONTRACT)) > 0 ");
                } else {
                    sql.append("AND GP.CONTRACT IS NOT NULL AND GP.CONTRACT <> '' ");
                }
            }
            if (!filterString.isEmpty()) {
                sql.append(" AND (");
                sql.append(filterString);
                sql.append(") ");
            }
            if(!isNullorEmpty(req.getProject())) {
                if(req.getProject().contains("%") || req.getProject().contains("_")) {
                    sql.append("AND GP.PROJECT LIKE :project ");
                } else {
                    sql.append("AND GP.PROJECT = :project ");
                }
            }
            if(!isNullorEmpty(req.getContract())) {
                if(req.getContract().contains("%") || req.getContract().contains("_")) {
                    sql.append("AND GP.CONTRACT LIKE :contract ");
                } else {
                    sql.append("AND GP.CONTRACT = :contract ");
                }
            }
            if(!isNullorEmpty(req.getPriorityRating())) {
                if(req.getPriorityRating().contains("%") || req.getPriorityRating().contains("_")) {
                    sql.append("AND GP.PRIORITY_RATING LIKE :priorityRating ");
                } else {
                    sql.append("AND GP.PRIORITY_RATING = :priorityRating ");
                }
            }
            if(!isNullorEmpty(req.getDescription())) {
                if(req.getDescription().contains("%") || req.getDescription().contains("_")) {
                    sql.append("AND GP.PROJECT_DESC LIKE :description ");
                } else {
                    sql.append("AND GP.PROJECT_DESC = :description ");
                }
            }
            if(!isNullorEmpty(req.getAppliesToFracas())) {
                if(req.getAppliesToFracas().contains("%") || req.getAppliesToFracas().contains("_")) {
                    sql.append("AND GP.APPLIES_TO_FRACAS LIKE :appliesToFracas ");
                } else {
                    sql.append("AND GP.APPLIES_TO_FRACAS = :appliesToFracas ");
                }
            }
            if(!isNullorEmpty(req.getContractType())) {
                if(req.getContractType().contains("%") || req.getContractType().contains("_")) {
                    sql.append("AND GP.CONTRACT_TYPE LIKE :contractType ");
                } else {
                    sql.append("AND GP.CONTRACT_TYPE = :contractType ");
                }
            }
            if("T".equals(req.getUseProgramToProject())) {
                sql.append("AND GP.PROJECT IN (SELECT DISTINCT project FROM G_PROGRAM_PROJECT_REL " + lockString + " WHERE BUSINESS_UNIT IN (:businessUnitList) ");
                if(!isNullorEmpty(req.getProgramCode())) {
                    if(req.getProgramCode().contains("%") || req.getProgramCode().contains("_")) {
                        sql.append("AND PROGRAM_CODE LIKE :programCode ");
                    } else {
                        sql.append("AND PROGRAM_CODE = :programCode ");
                    }
                }
                sql.append(") ");
            }
            if(!isNullorEmpty(loginId) && !isNullorEmpty(projectAccess)) {
                if("D".equals(projectAccess)) {
                    sql.append("AND GP.PROJECT NOT IN (SELECT DISTINCT project FROM G_PROJECT_ID_REL " + lockString + " WHERE BUSINESS_UNIT IN (:businessUnitList) AND LOGINID = :loginId) ");
                } else if("A".equals(projectAccess)) {
                    sql.append("AND GP.PROJECT IN (SELECT DISTINCT project FROM G_PROJECT_ID_REL " + lockString + " WHERE BUSINESS_UNIT IN (:businessUnitList) AND LOGINID = :loginId) ");
                }
            }

            // Apply sorting
            if(isListNullOrEmpty(sortOptions)) {
                sql.append("ORDER BY GP.DATE_MODIFIED DESC \n");
            } else {
                for (int i = 0; i < sortOptions.size(); i++) {
                    String sortSelector = sortOptions.get(i).getLeft();
                    String sortOrder = sortOptions.get(i).getRight();
                    Map<String, String> columnInfo = ProjectFindFromColumns.getMappedColumn(sortSelector);
                    sql.append(paginationUtilDAO.getSortQueryString(columnInfo, sortOrder, "GP", i == 0));
                    sql.append("\n");
                }
            }

            // Apply pagination
            if (req.getLoadOptions() != null && !req.getLoadOptions().containsKey("export")) {
                paginationUtilDAO.getSkipAndTakeRowQueryString(loadOptions, sql);
            }

            // Execute simple query with typed mapping
            NativeQuery<GProject> query = session.createNativeQuery(sql.toString(), GProject.class);

            // Set parameters
            query.setParameterList("businessUnitList", businessUnitList);

            if(!isNullorEmpty(req.getProject())) {
                query.setParameter("project", req.getProject());
            }
            if(!isNullorEmpty(req.getContract())) {
                query.setParameter("contract", req.getContract());
            }
            if(!isNullorEmpty(req.getPriorityRating())) {
                query.setParameter("priorityRating", req.getPriorityRating());
            }
            if(!isNullorEmpty(req.getDescription())) {
                query.setParameter("description", req.getDescription());
            }
            if(!isNullorEmpty(req.getAppliesToFracas())) {
                query.setParameter("appliesToFracas", req.getAppliesToFracas());
            }
            if(!isNullorEmpty(req.getContractType())) {
                query.setParameter("contractType", req.getContractType());
            }
            if("T".equals(req.getUseProgramToProject()) && !isNullorEmpty(req.getProgramCode())) {
                query.setParameter("programCode", req.getProgramCode());
            }
            if(!isNullorEmpty(loginId) && !isNullorEmpty(projectAccess) &&
               ("D".equals(projectAccess) || "A".equals(projectAccess))) {
                query.setParameter("loginId", loginId);
            }

            // Set filter parameters from PaginationUtilDAO
            for (Map.Entry<String, Object> entry : filterParams.entrySet()) {
                query.setParameter(entry.getKey(), entry.getValue());
            }

            // Set pagination parameters
            if (req.getLoadOptions() != null && !req.getLoadOptions().containsKey("export")) {
                query.setParameter("skipRows", skipRows);
                if(takeRows != null && takeRows > 0) {
                    query.setParameter("takeRows", takeRows);
                }
            }

            // Execute and get results
            projects = query.getResultList();
        }

        // Set total count if it was retrieved
        result.setTotalCount(totalCount);
        result.setProjectList(projects);

        return result;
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
