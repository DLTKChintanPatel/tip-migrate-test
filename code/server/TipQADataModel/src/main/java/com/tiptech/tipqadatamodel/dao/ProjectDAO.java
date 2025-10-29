// LINT_TAG 35B5008BBA9E7A437F32B093124FBB594C496E2FB59AED9D0F4F72E8088CED19
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;


import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.domain.GProject;
import com.tiptech.tipqadatamodel.domain.GProgramProjectRel;
import com.tiptech.tipqadatamodel.domain.GProjectIdRel;
import com.tiptech.tipqadatamodel.dto.FindFormProjectListRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormProjectListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetContractRequestDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.ProjectAccess;

import static com.tiptech.tipqadatamodel.util.ListUtils.isListNullOrEmpty;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

import java.util.*;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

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


        // *** NEW: Initialize like ItemDAO ***
        ObjectMapper objectMapper = new ObjectMapper();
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

        // *** NEW: Handle filtering and sorting ***
        String filterString = "";
        ArrayList<Pair<String, String>> sortOptions = new ArrayList<>();

        if (loadOptions.containsKey("sort")) {
            sortOptions = paginationUtilDAO.getSortOptions(loadOptions.get("sort"));
        }

        // *** NEW: Use custom filter parsing instead of PaginationUtilsDAO ***
        if (loadOptions.containsKey("filter")) {
            try {
                String filterOptions = loadOptions.get("filter");
                System.out.println("DEBUG: Raw filter JSON: " + filterOptions);

                JsonNode filterNode = objectMapper.readTree(filterOptions);
                System.out.println("DEBUG: Parsed JSON node: " + filterNode);

                filterString = parseFilterOptionsToSqlString(filterNode);
                System.out.println("DEBUG: Generated filter SQL: " + filterString);
            } catch (Exception e) {
                System.err.println("Error parsing filter: " + e.getMessage());
                e.printStackTrace();
                filterString = ""; // Clear on error
            }
        }

        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT GP.* FROM G_PROJECT GP " + lockString + " WHERE GP.BUSINESS_UNIT IN (:businessUnitList) AND GP.R_STATUS = 'A' ");

        //CODE ADDED FOR CHECKING CONTRACT NULL
        if (req.isFromContractFindForm()) {
            //sql.append("AND GP.CONTRACT IS NOT NULL ");
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                sql.append("AND GP.CONTRACT IS NOT NULL AND LENGTH(TRIM(GP.CONTRACT)) > 0 ");
            } else {
                sql.append("AND GP.CONTRACT IS NOT NULL AND GP.CONTRACT <> '' ");
            }
        }


        // *** NEW: Apply parsed filter (REPLACES applyJsonFilter call) ***
        if (!filterString.isEmpty()) {
            sql.append(" AND (");
            sql.append(filterString);
            sql.append(") ");
        }

        // Add all filtering conditions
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



        // Add ORDER BY to the main query only
        String mainSql = sql.toString() + " ORDER BY PROJECT ASC";


        // *** NEW: Apply dynamic filter (after all business conditions) ***
        if(!isNullorEmpty(filterString)) {
            sql.append(" AND ( \n");
            sql.append(filterString);
            sql.append(" )\n");
        }
        // *** NEW: Apply sorting using PaginationUtilsDAO (REPLACES 50+ lines of manual sorting logic) ***
        String mainSql1;
        if(isListNullOrEmpty(sortOptions)) {
            sql.append("ORDER BY GP.DATE_MODIFIED DESC \n"); // Default sort
        } else {
            for (int i = 0; i < sortOptions.size(); i++) {
                String sortSelector = sortOptions.get(i).getLeft();
                String sortOrder = sortOptions.get(i).getRight();
                Map<String, String> columnInfo = ProjectFindFromColumns.getMappedColumn(sortSelector); // *** NEW: Use internal enum ***
                sql.append(paginationUtilDAO.getSortQueryString(columnInfo, sortOrder, "GP", i == 0));
                sql.append("\n");
            }
        }

        // *** NEW: Apply pagination like ItemDAO ***
        if (req.getLoadOptions() != null && !req.getLoadOptions().containsKey("export")) {
            paginationUtilDAO.getSkipAndTakeRowQueryString(loadOptions, sql);
        }

        NativeQuery<GProject> query = session.createNativeQuery(sql.toString(), GProject.class);

        // Set parameters for main query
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

        // *** NEW: Set pagination parameters ***
        if (req.getLoadOptions() != null && !req.getLoadOptions().containsKey("export")) {
            query.setParameter("skipRows", skipRows);
            if(takeRows != null && takeRows > 0) {
                query.setParameter("takeRows", takeRows);
            }
        }

        // Execute the main query
        List<GProject> projects = query.getResultList();
        result.setProjectList(projects);

        // Only execute count query if needed
        if(req.getRequireTotalCount() != null && req.getRequireTotalCount()) {
            // Instead of using a subquery, use a completely separate count query with the same WHERE clause
            // For SQL Server, we need to avoid the ORDER BY in a subquery
            StringBuilder countSqlBuilder = new StringBuilder(512);
            countSqlBuilder.append("SELECT COUNT(*) FROM G_PROJECT GP " + lockString + " WHERE GP.BUSINESS_UNIT IN (:businessUnitList) AND GP.R_STATUS = 'A' ");

            // IMPORTANT: Add the same contract filter for the count query when fromContractFindForm is true--CODE ADDED FOR TOTALCOUNT OF CONTRACT
            if (req.isFromContractFindForm()) {
                //countSqlBuilder.append("AND GP.CONTRACT IS NOT NULL ");
                if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                    //countSqlBuilder.append("AND TRIM(GP.CONTRACT) IS NOT NULL AND TRIM(GP.CONTRACT) <> '' ");
                    countSqlBuilder.append("AND GP.CONTRACT IS NOT NULL AND LENGTH(TRIM(GP.CONTRACT)) > 0 ");
                } else {
                   // countSqlBuilder.append("AND GP.CONTRACT <> '' ");
                    countSqlBuilder.append("AND GP.CONTRACT IS NOT NULL AND GP.CONTRACT <> '' ");
                }
            }

            // Add all the same conditions again
            if(!isNullorEmpty(req.getProject())) {
                if(req.getProject().contains("%") || req.getProject().contains("_")) {
                    countSqlBuilder.append("AND GP.PROJECT LIKE :project ");
                } else {
                    countSqlBuilder.append("AND GP.PROJECT = :project ");
                }
            }

            // Add all other conditions the same as the main query but without ORDER BY
            if(!isNullorEmpty(req.getContract())) {
                if(req.getContract().contains("%") || req.getContract().contains("_")) {
                    countSqlBuilder.append("AND GP.CONTRACT LIKE :contract ");
                } else {
                    countSqlBuilder.append("AND GP.CONTRACT = :contract ");
                }
            }

            if(!isNullorEmpty(req.getPriorityRating())) {
                if(req.getPriorityRating().contains("%") || req.getPriorityRating().contains("_")) {
                    countSqlBuilder.append("AND GP.PRIORITY_RATING LIKE :priorityRating ");
                } else {
                    countSqlBuilder.append("AND GP.PRIORITY_RATING = :priorityRating ");
                }
            }

            if(!isNullorEmpty(req.getDescription())) {
                if(req.getDescription().contains("%") || req.getDescription().contains("_")) {
                    countSqlBuilder.append("AND GP.PROJECT_DESC LIKE :description ");
                } else {
                    countSqlBuilder.append("AND GP.PROJECT_DESC = :description ");
                }
            }

            if(!isNullorEmpty(req.getAppliesToFracas())) {
                if(req.getAppliesToFracas().contains("%") || req.getAppliesToFracas().contains("_")) {
                    countSqlBuilder.append("AND GP.APPLIES_TO_FRACAS LIKE :appliesToFracas ");
                } else {
                    countSqlBuilder.append("AND GP.APPLIES_TO_FRACAS = :appliesToFracas ");
                }
            }

            if(!isNullorEmpty(req.getContractType())) {
                if(req.getContractType().contains("%") || req.getContractType().contains("_")) {
                    countSqlBuilder.append("AND GP.CONTRACT_TYPE LIKE :contractType ");
                } else {
                    countSqlBuilder.append("AND GP.CONTRACT_TYPE = :contractType ");
                }
            }

            if("T".equals(req.getUseProgramToProject())) {
                countSqlBuilder.append("AND GP.PROJECT IN (SELECT DISTINCT project FROM G_PROGRAM_PROJECT_REL " + lockString + " WHERE BUSINESS_UNIT IN (:businessUnitList) ");
                if(!isNullorEmpty(req.getProgramCode())) {
                    if(req.getProgramCode().contains("%") || req.getProgramCode().contains("_")) {
                        countSqlBuilder.append("AND PROGRAM_CODE LIKE :programCode ");
                    } else {
                        countSqlBuilder.append("AND PROGRAM_CODE = :programCode ");
                    }
                }
                countSqlBuilder.append(") ");
            }

            if(!isNullorEmpty(loginId) && !isNullorEmpty(projectAccess)) {
                if("D".equals(projectAccess)) {
                    countSqlBuilder.append("AND GP.PROJECT NOT IN (SELECT DISTINCT project FROM G_PROJECT_ID_REL " + lockString + " WHERE BUSINESS_UNIT IN (:businessUnitList) AND LOGINID = :loginId) ");
                } else if("A".equals(projectAccess)) {
                    countSqlBuilder.append("AND GP.PROJECT IN (SELECT DISTINCT project FROM G_PROJECT_ID_REL " + lockString + " WHERE BUSINESS_UNIT IN (:businessUnitList) AND LOGINID = :loginId) ");
                }
            }

            // *** NEW: Apply same dynamic filter to count query ***
            if(!isNullorEmpty(filterString)) {
                countSqlBuilder.append(" AND ( \n");
                countSqlBuilder.append(filterString);
                countSqlBuilder.append(" )\n");
            }

            String countSql = countSqlBuilder.toString();
            NativeQuery<Object> countQuery = session.createNativeQuery(countSql);

            // Set the same parameters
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


            // SQL Server-safe way to get count result
            Object countResult = countQuery.getSingleResult();
            Long count = null;
            if (countResult != null) {
                if (countResult instanceof Number) {
                    count = ((Number) countResult).longValue();
                } else {
                    count = Long.valueOf(countResult.toString());
                }
            } else {
                count = 0L;
            }
            result.setTotalCount(count);
        }

        return result;
    }

    // Custom method to parse filter options to SQL string
    private String parseFilterOptionsToSqlString(JsonNode filterNode) {
        if (filterNode == null) {
            return "";
        }

        StringBuilder filterSql = new StringBuilder();

        try {
            // Check if it's an array with complex logical conditions like [condition1, "or", condition2]
            if (filterNode.isArray() && filterNode.size() >= 3) {
                // Check if the second element is a logical operator ("and" or "or")
                if (filterNode.get(1).isTextual() &&
                        (filterNode.get(1).asText().equalsIgnoreCase("and") ||
                                filterNode.get(1).asText().equalsIgnoreCase("or"))) {

                    String logicalOperator = filterNode.get(1).asText().toUpperCase();

                    // First element is a condition
                    JsonNode firstCondition = filterNode.get(0);
                    String firstSql = parseConditionNode(firstCondition);

                    // Third element is another condition
                    JsonNode secondCondition = filterNode.get(2);
                    String secondSql = parseConditionNode(secondCondition);

                    if (!isNullorEmpty(firstSql) && !isNullorEmpty(secondSql)) {
                        filterSql.append("(").append(firstSql).append(" ").append(logicalOperator).append(" ").append(secondSql).append(")");
                    }
                }
                // Check if it's a simple filter condition like [field,op,value]
                else if (filterNode.get(0).isTextual()) {
                    String field = filterNode.get(0).asText();
                    String operation = filterNode.get(1).asText();
                    String value = filterNode.get(2).asText();

                    String mappedField = mapProjectFieldToColumn(field); // *** NEW: Use project-specific mapping ***
                    filterSql.append(buildFilterCondition(mappedField, operation, value));
                }
            }
            // Check if it's a double-nested array like [[field,op,value]]
            else if (filterNode.isArray() && filterNode.size() == 1 && filterNode.get(0).isArray()) {
                JsonNode innerFilter = filterNode.get(0);
                String innerSql = parseFilterOptionsToSqlString(innerFilter);
                if (!isNullorEmpty(innerSql)) {
                    filterSql.append(innerSql);
                }
            }
        } catch (Exception e) {
            System.err.println("Error parsing filter node: " + e.getMessage());
            e.printStackTrace();
            return "";
        }

        return filterSql.toString();
    }

    // Helper method to parse a condition node
    private String parseConditionNode(JsonNode conditionNode) {
        if (conditionNode == null) {
            return "";
        }

        // If it's already an array filter condition
        if (conditionNode.isArray()) {
            // If it's a simple condition [field, op, value]
            if (conditionNode.size() >= 3 && conditionNode.get(0).isTextual()) {
                String field = conditionNode.get(0).asText();
                String operation = conditionNode.get(1).asText();
                String value = conditionNode.get(2).asText();

                String mappedField = mapProjectFieldToColumn(field); // *** NEW: Use project-specific mapping ***
                return buildFilterCondition(mappedField, operation, value);
            }
            // If it's a complex nested condition, recursively parse it
            else {
                return parseFilterOptionsToSqlString(conditionNode);
            }
        }

        // If it's another type of condition (object with selector/operation)
        return parseFilterOptionsToSqlString(conditionNode);
    }

    // *** NEW: Project-specific field mapping ***
    private String mapProjectFieldToColumn(String field) {
        switch (field.toLowerCase()) {
            case "project":
                return "GP.PROJECT";
            case "contract":
                return "GP.CONTRACT";
            case "projectdesc":
                return "GP.PROJECT_DESC";
            case "priorityrating":
                return "GP.PRIORITY_RATING";
            case "appliestofracas":
                return "GP.APPLIES_TO_FRACAS";
            case "contracttype":
                return "GP.CONTRACT_TYPE";
            case "businessunit":
                return "GP.BUSINESS_UNIT";
            case "datemodified":
                return "GP.DATE_MODIFIED";
            default:
                return "GP." + field.toUpperCase();
        }
    }

    // Helper method to build filter condition
    private String buildFilterCondition(String field, String operation, String value) {
        StringBuilder condition = new StringBuilder();

        // Escape any special characters in the value to prevent SQL injection
        value = escapeValue(value);

        switch (operation.toLowerCase()) {
            case "contains":
                //condition.append(field).append(" LIKE '%").append(value).append("%'");
                condition.append("UPPER(").append(field).append(") LIKE UPPER('%").append(value).append("%')");
                break;
            case "notcontains":
                //condition.append(field).append(" NOT LIKE '%").append(value).append("%'");
                condition.append("UPPER(").append(field).append(") NOT LIKE UPPER('%").append(value).append("%')");
                break;
            case "startswith":
                //condition.append(field).append(" LIKE '").append(value).append("%'");
                condition.append("UPPER(").append(field).append(") LIKE UPPER('").append(value).append("%')");
                break;
            case "endswith":
                //condition.append(field).append(" LIKE '%").append(value).append("'");
                condition.append("UPPER(").append(field).append(") LIKE UPPER('%").append(value).append("')");
                break;
            case "=":
            case "equals":
                //condition.append(field).append(" = '").append(value).append("'");
                condition.append("UPPER(").append(field).append(") = UPPER('").append(value).append("')");
                break;
            case "<>":
            case "!=":
            case "notequals":
                //condition.append(field).append(" <> '").append(value).append("'");
                condition.append("UPPER(").append(field).append(") <> UPPER('").append(value).append("')");
                break;
            case ">":
            case "greaterthan":
                //condition.append(field).append(" > '").append(value).append("'");
                condition.append("UPPER(").append(field).append(") > UPPER('").append(value).append("')");
                break;
            case ">=":
            case "greaterthanorequal":
                //condition.append(field).append(" >= '").append(value).append("'");
                condition.append("UPPER(").append(field).append(") >= UPPER('").append(value).append("')");
                break;
            case "<":
            case "lessthan":
                //condition.append(field).append(" < '").append(value).append("'");
                condition.append("UPPER(").append(field).append(") < UPPER('").append(value).append("')");
                break;
            case "<=":
            case "lessthanorequal":
                //condition.append(field).append(" <= '").append(value).append("'");
                condition.append("UPPER(").append(field).append(") <= UPPER('").append(value).append("')");
                break;
            case "isblank":
                condition.append("(").append(field).append(" IS NULL OR ").append(field).append(" = '')");
                break;
            case "isnotblank":
                condition.append("(").append(field).append(" IS NOT NULL AND ").append(field).append(" <> '')");
                break;
            default:
                System.err.println("Unsupported filter operation: " + operation);
                return "";
        }

        return condition.toString();
    }

    // Helper method to escape value for SQL
    private String escapeValue(String value) {
        if (value == null) {
            return "";
        }

        // Replace single quotes with two single quotes (SQL standard escaping)
        return value.replace("'", "''");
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
