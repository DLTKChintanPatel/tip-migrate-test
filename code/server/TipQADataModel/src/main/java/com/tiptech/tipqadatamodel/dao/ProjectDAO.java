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
import java.util.regex.Matcher;
import java.util.regex.Pattern;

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

    public class ProjectPaginationResult {
        private List<GProject> projects;
        private Long totalCount;

        public List<GProject> getProjects() {
            return projects;
        }

        public void setProjects(List<GProject> projects) {
            this.projects = projects;
        }

        public Long getTotalCount() {
            return totalCount;
        }

        public void setTotalCount(Long totalCount) {
            this.totalCount = totalCount;
        }
    }

    @Autowired
    private ProjectAccess projectAccess;

    private void applyJsonFilter(StringBuilder sqlBuilder, String filterJson) {
        if (filterJson == null || filterJson.isEmpty()) {
            return;
        }

        try {
            filterJson = filterJson.replace("\\\"", "\"").replace("\\n", "");

            if (filterJson.contains("\"and\"") || filterJson.contains("\"or\"")) {
                boolean isAnd = filterJson.contains("\"and\"");
                String logicalOp = isAnd ? " AND " : " OR ";

                sqlBuilder.append("AND (");
                boolean firstCondition = true;

                // Simple case for direct equals
                if (filterJson.startsWith("[\"contract\",\"=\"")) {
                    // Handle direct filter with hard-coded fields
                    Pattern simplePattern = Pattern.compile("\\[\"([^\"]+)\",\"([^\"]+)\",\"([^\"]+)\"\\]");
                    Matcher simpleMatcher = simplePattern.matcher(filterJson);

                    if (simpleMatcher.find()) {
                        String field = simpleMatcher.group(1);
                        String operator = simpleMatcher.group(2);
                        String value = simpleMatcher.group(3);

                        String dbField = mapFieldToDbColumn(field);;
                        String sqlOp = getSqlOperator(operator, value);

                        sqlBuilder.append(dbField).append(sqlOp);
                    }
                }
                // Handle the specific format with escaped quotes
                else if (filterJson.contains("\\\"contract\\\"") || filterJson.contains("\\\"project\\\"")) {
                    // First condition pattern (with escaped quotes)
                    Pattern firstCondPattern = Pattern.compile("\\[\\\\\"([^\\\\\"]+)\\\\\",\\\\\"([^\\\\\"]+)\\\\\",\\\\\"([^\\\\\"]+)\\\\\"\\]");
                    Matcher firstCondMatcher = firstCondPattern.matcher(filterJson);

                    if (firstCondMatcher.find()) {
                        String field1 = firstCondMatcher.group(1);
                        String operator1 = firstCondMatcher.group(2);
                        String value1 = firstCondMatcher.group(3);

                        String dbField1 = field1.toUpperCase();
                        String sqlOp1 = getSqlOperator(operator1, value1);

                        sqlBuilder.append(dbField1).append(sqlOp1);
                        firstCondition = false;

                        // Second condition pattern after "and" or "or" (with escaped quotes)
                        Pattern secondCondPattern =
                                Pattern.compile("\\\\\"(and|or)\\\\\"\\\\,\\\\[\\\\\"([^\\\\\"]+)\\\\\",\\\\\"([^\\\\\"]+)\\\\\",\\\\\"([^\\\\\"]+)\\\\\"\\]");
                        Matcher secondCondMatcher = secondCondPattern.matcher(filterJson);

                        if (secondCondMatcher.find()) {
                            String field2 = secondCondMatcher.group(2);
                            String operator2 = secondCondMatcher.group(3);
                            String value2 = secondCondMatcher.group(4);

                            sqlBuilder.append(logicalOp);

                            String dbField2 = field2.toUpperCase();
                            String sqlOp2 = getSqlOperator(operator2, value2);

                            sqlBuilder.append(dbField2).append(sqlOp2);
                        }
                    }
                }
                // Regular quotes format
                else {
                    Pattern condPattern = Pattern.compile("\\[\\[\"([^\"]+)\",\"([^\"]+)\",\"([^\"]+)\"\\]\\]");
                    Matcher condMatcher = condPattern.matcher(filterJson);

                    if (condMatcher.find()) {
                        String field1 = condMatcher.group(1);
                        String operator1 = condMatcher.group(2);
                        String value1 = condMatcher.group(3);

                        String dbField1 = field1.toUpperCase();
                        String sqlOp1 = getSqlOperator(operator1, value1);

                        sqlBuilder.append(dbField1).append(sqlOp1);
                        firstCondition = false;

                        Pattern secondCondPattern = Pattern.compile("\"(and|or)\"\\,\\[\"([^\"]+)\",\"([^\"]+)\",\"([^\"]+)\"\\]");
                        Matcher secondCondMatcher = secondCondPattern.matcher(filterJson);

                        if (secondCondMatcher.find()) {
                            String field2 = secondCondMatcher.group(2);
                            String operator2 = secondCondMatcher.group(3);
                            String value2 = secondCondMatcher.group(4);

                            sqlBuilder.append(logicalOp);

                            String dbField2 = field2.toUpperCase();
                            String sqlOp2 = getSqlOperator(operator2, value2);

                            sqlBuilder.append(dbField2).append(sqlOp2);
                        }
                    } else {
                        // Fallback parsing for other formats
                        String[] parts = filterJson.split(isAnd ? "\"and\"" : "\"or\"");

                        for (String part : parts) {
                            part = part.trim();
                            if (part.isEmpty() || !part.contains("[")) continue;

                            if (!firstCondition) {
                                sqlBuilder.append(logicalOp);
                            }

                            // Extract field, operator, value
                            Pattern partPattern = Pattern.compile("\\[\"([^\"]+)\",\"([^\"]+)\",\"([^\"]+)\"\\]");
                            Matcher partMatcher = partPattern.matcher(part);

                            if (partMatcher.find()) {
                                String field = partMatcher.group(1);
                                String operator = partMatcher.group(2);
                                String value = partMatcher.group(3);

                                String dbField = mapFieldToDbColumn(field);;
                                String sqlOp = getSqlOperator(operator, value);

                                sqlBuilder.append(dbField).append(sqlOp);
                                firstCondition = false;
                            }
                        }
                    }
                }

                sqlBuilder.append(")");
            } else if (filterJson.contains("\"!\"") && filterJson.contains("<>")) {
                Pattern negPattern = Pattern.compile("\\[\"!\"\\,\\[\"([^\"]+)\",\"<>\",\"([^\"]+)\"\\]\\]");
                Matcher negMatcher = negPattern.matcher(filterJson);

                if (negMatcher.find()) {
                    String field = negMatcher.group(1);
                    String value = negMatcher.group(2);

                    String dbField = mapFieldToDbColumn(field);;
                    sqlBuilder.append("AND ").append(dbField).append(" = '").append(value.replace("'", "''")).append("' ");
                }
            } else if (filterJson.startsWith("[") && filterJson.contains(",")) {
                Pattern simplePattern = Pattern.compile("\\[\"([^\"]+)\",\"([^\"]+)\",\"([^\"]+)\"\\]");
                Matcher simpleMatcher = simplePattern.matcher(filterJson);

                if (simpleMatcher.find()) {
                    String field = simpleMatcher.group(1);
                    String operator = simpleMatcher.group(2);
                    String value = simpleMatcher.group(3);

                    String dbField = mapFieldToDbColumn(field);
                    String sqlOp = getSqlOperator(operator, value);

                    sqlBuilder.append("AND ").append(dbField).append(sqlOp);
                }
            }
        } catch (Exception e) {
            System.err.println("Error parsing filter: " + e.getMessage());
            e.printStackTrace();
        }
    }

    /**
     * Get SQL operator based on filter operator and value
     */
    private String getSqlOperator(String operator, String value) {
        value = value.replace("'", "''");

        if ("=".equals(operator)) {
            return " = '" + value + "' ";
        } else if ("<>".equals(operator)) {
            return " <> '" + value + "' ";
        } else if ("contains".equals(operator)) {
            return " LIKE '%" + value + "%' ";
        }  else if ("notcontains".equals(operator)) {
            return " NOT LIKE '%" + value + "%' ";
        } else if ("startswith".equals(operator)) {
            return " LIKE '" + value + "%' ";
        } else if ("endswith".equals(operator)) {
            return " LIKE '%" + value + "' ";
        }
        return " = '" + value + "' ";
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

    public ProjectPaginationResult getProjectCodesPerModuleWithPagination(List<String> businessUnitList,
                                                                          FindFormProjectListRequestDTO req,
                                                                          String loginId,
                                                                          String projectAccess) {
        Session session = sessionFactory.getCurrentSession();
        ProjectPaginationResult result = new ProjectPaginationResult();

        // Build the main query
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT G_PROJECT.* FROM G_PROJECT WHERE BUSINESS_UNIT IN (:businessUnitList) AND R_STATUS = 'A' ");

        //CODE ADDED FOR CHECKING CONTRACT NULL
        if (req.isFromContractFindForm()) {
            sql.append("AND CONTRACT IS NOT NULL ");
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                sql.append("AND TRIM(CONTRACT) IS NOT NULL AND TRIM(CONTRACT) <> '' ");
            } else {
                sql.append("AND CONTRACT <> '' ");
            }
        }


        //CODE ADDED FOR APPLYING FILTER IN CONTRACT TO MAIN QUERY
        if (req.getLoadOptions() != null && req.getLoadOptions().get("filter") != null) {
            try {
                String filterJson = req.getLoadOptions().get("filter");
                System.out.println("Filter JSON: " + filterJson);

                // NEW CODE - REPLACES THE OLD FILTER HANDLING
                applyJsonFilter(sql, filterJson);

            } catch (Exception e) {
                // Log error but continue with query
                System.err.println("Error parsing filter: " + e.getMessage());
                e.printStackTrace();
            }
        }

        // Add all filtering conditions
        if(!isNullorEmpty(req.getProject())) {
            if(req.getProject().contains("%") || req.getProject().contains("_")) {
                sql.append("AND PROJECT LIKE :project ");
            } else {
                sql.append("AND PROJECT = :project ");
            }
        }

        if(!isNullorEmpty(req.getContract())) {
            if(req.getContract().contains("%") || req.getContract().contains("_")) {
                sql.append("AND CONTRACT LIKE :contract ");
            } else {
                sql.append("AND CONTRACT = :contract ");
            }
        }

        if(!isNullorEmpty(req.getPriorityRating())) {
            if(req.getPriorityRating().contains("%") || req.getPriorityRating().contains("_")) {
                sql.append("AND PRIORITY_RATING LIKE :priorityRating ");
            } else {
                sql.append("AND PRIORITY_RATING = :priorityRating ");
            }
        }

        if(!isNullorEmpty(req.getDescription())) {
            if(req.getDescription().contains("%") || req.getDescription().contains("_")) {
                sql.append("AND PROJECT_DESC LIKE :description ");
            } else {
                sql.append("AND PROJECT_DESC = :description ");
            }
        }

        if(!isNullorEmpty(req.getAppliesToFracas())) {
            if(req.getAppliesToFracas().contains("%") || req.getAppliesToFracas().contains("_")) {
                sql.append("AND APPLIES_TO_FRACAS LIKE :appliesToFracas ");
            } else {
                sql.append("AND APPLIES_TO_FRACAS = :appliesToFracas ");
            }
        }

        if(!isNullorEmpty(req.getContractType())) {
            if(req.getContractType().contains("%") || req.getContractType().contains("_")) {
                sql.append("AND CONTRACT_TYPE LIKE :contractType ");
            } else {
                sql.append("AND CONTRACT_TYPE = :contractType ");
            }
        }

        if("T".equals(req.getUseProgramToProject())) {
            sql.append("AND PROJECT IN (SELECT DISTINCT project FROM G_PROGRAM_PROJECT_REL WHERE BUSINESS_UNIT IN (:businessUnitList) ");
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
                sql.append("AND PROJECT NOT IN (SELECT DISTINCT project FROM G_PROJECT_ID_REL WHERE BUSINESS_UNIT IN (:businessUnitList) AND LOGINID = :loginId) ");
            } else if("A".equals(projectAccess)) {
                sql.append("AND PROJECT IN (SELECT DISTINCT project FROM G_PROJECT_ID_REL WHERE BUSINESS_UNIT IN (:businessUnitList) AND LOGINID = :loginId) ");
            }
        }



        // Add ORDER BY to the main query only
        String mainSql = sql.toString() + " ORDER BY PROJECT ASC";

        //CODE ADDED FOR SORTING IN CONTRACT
        String defaultOrderBy = " ORDER BY DATE_MODIFIED DESC"; // Newest to oldest by default

        if (req.getLoadOptions() != null && req.getLoadOptions().get("sort") != null) {
            String sortJson = req.getLoadOptions().get("sort");
            try {
                StringBuilder orderByClause = new StringBuilder(" ORDER BY ");
                boolean firstSortField = true;

                sortJson = sortJson.replace("\\\"", "\"");

                if (sortJson.startsWith("[") && sortJson.endsWith("]")) {
                    if (sortJson.contains("\"selector\"")) {
                        int selectorStart = sortJson.indexOf("\"selector\":\"") + 12;
                        int selectorEnd = sortJson.indexOf("\"", selectorStart);
                        String field = sortJson.substring(selectorStart, selectorEnd);

                        boolean isDescending = sortJson.contains("\"desc\":true");

                        String dbField = mapFieldToDbColumn(field);

                        if (!firstSortField) {
                            orderByClause.append(", ");
                        }
                        orderByClause.append(dbField).append(isDescending ? " DESC" : " ASC");
                        firstSortField = false;
                    }
                }

                if (!firstSortField) {
                    mainSql = sql.toString() + orderByClause.toString();
                } else {
                    mainSql = sql.toString() + defaultOrderBy;
                }
            } catch (Exception e) {
                mainSql = sql.toString() + defaultOrderBy;
                System.err.println("Error parsing sort parameter: " + e.getMessage());
                e.printStackTrace();
            }
        } else {
            mainSql = sql.toString() + defaultOrderBy;
        }

        NativeQuery<GProject> query = session.createNativeQuery(mainSql, GProject.class);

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

        // Apply pagination
        if(req.getSkipRows() != null) {
            query.setFirstResult(req.getSkipRows().intValue());
        }

        if(req.getTakeRows() != null) {
            query.setMaxResults(req.getTakeRows().intValue());
        }

        // Execute the main query
        List<GProject> projects = query.getResultList();
        result.setProjects(projects);

        // Only execute count query if needed
        if(req.getRequireTotalCount() != null && req.getRequireTotalCount()) {
            // Instead of using a subquery, use a completely separate count query with the same WHERE clause
            // For SQL Server, we need to avoid the ORDER BY in a subquery
            StringBuilder countSqlBuilder = new StringBuilder(512);
            countSqlBuilder.append("SELECT COUNT(*) FROM G_PROJECT WHERE BUSINESS_UNIT IN (:businessUnitList) AND R_STATUS = 'A' ");

            // IMPORTANT: Add the same contract filter for the count query when fromContractFindForm is true--CODE ADDED FOR TOTALCOUNT OF CONTRACT
            if (req.isFromContractFindForm()) {
                countSqlBuilder.append("AND CONTRACT IS NOT NULL ");
                if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                    countSqlBuilder.append("AND TRIM(CONTRACT) IS NOT NULL AND TRIM(CONTRACT) <> '' ");
                } else {
                    countSqlBuilder.append("AND CONTRACT <> '' ");
                }
            }

            //CODE ADDED FOR APPLYING FILTER IN CONTRACT
            if (req.getLoadOptions() != null && req.getLoadOptions().get("filter") != null) {
                try {
                    String filterJson = req.getLoadOptions().get("filter");
                    System.out.println("Filter JSON in count query: " + filterJson);

                    // NEW CODE - REPLACES THE OLD FILTER HANDLING
                    applyJsonFilter(countSqlBuilder, filterJson);

                } catch (Exception e) {
                    // Log error but continue with query
                    System.err.println("Error parsing filter in count query: " + e.getMessage());
                    e.printStackTrace();
                }
            }

            // Add all the same conditions again
            if(!isNullorEmpty(req.getProject())) {
                if(req.getProject().contains("%") || req.getProject().contains("_")) {
                    countSqlBuilder.append("AND PROJECT LIKE :project ");
                } else {
                    countSqlBuilder.append("AND PROJECT = :project ");
                }
            }

            // Add all other conditions the same as the main query but without ORDER BY
            if(!isNullorEmpty(req.getContract())) {
                if(req.getContract().contains("%") || req.getContract().contains("_")) {
                    countSqlBuilder.append("AND CONTRACT LIKE :contract ");
                } else {
                    countSqlBuilder.append("AND CONTRACT = :contract ");
                }
            }

            if(!isNullorEmpty(req.getPriorityRating())) {
                if(req.getPriorityRating().contains("%") || req.getPriorityRating().contains("_")) {
                    countSqlBuilder.append("AND PRIORITY_RATING LIKE :priorityRating ");
                } else {
                    countSqlBuilder.append("AND PRIORITY_RATING = :priorityRating ");
                }
            }

            if(!isNullorEmpty(req.getDescription())) {
                if(req.getDescription().contains("%") || req.getDescription().contains("_")) {
                    countSqlBuilder.append("AND PROJECT_DESC LIKE :description ");
                } else {
                    countSqlBuilder.append("AND PROJECT_DESC = :description ");
                }
            }

            if(!isNullorEmpty(req.getAppliesToFracas())) {
                if(req.getAppliesToFracas().contains("%") || req.getAppliesToFracas().contains("_")) {
                    countSqlBuilder.append("AND APPLIES_TO_FRACAS LIKE :appliesToFracas ");
                } else {
                    countSqlBuilder.append("AND APPLIES_TO_FRACAS = :appliesToFracas ");
                }
            }

            if(!isNullorEmpty(req.getContractType())) {
                if(req.getContractType().contains("%") || req.getContractType().contains("_")) {
                    countSqlBuilder.append("AND CONTRACT_TYPE LIKE :contractType ");
                } else {
                    countSqlBuilder.append("AND CONTRACT_TYPE = :contractType ");
                }
            }

            if("T".equals(req.getUseProgramToProject())) {
                countSqlBuilder.append("AND PROJECT IN (SELECT DISTINCT project FROM G_PROGRAM_PROJECT_REL WHERE BUSINESS_UNIT IN (:businessUnitList) ");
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
                    countSqlBuilder.append("AND PROJECT NOT IN (SELECT DISTINCT project FROM G_PROJECT_ID_REL WHERE BUSINESS_UNIT IN (:businessUnitList) AND LOGINID = :loginId) ");
                } else if("A".equals(projectAccess)) {
                    countSqlBuilder.append("AND PROJECT IN (SELECT DISTINCT project FROM G_PROJECT_ID_REL WHERE BUSINESS_UNIT IN (:businessUnitList) AND LOGINID = :loginId) ");
                }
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

    private String mapFieldToDbColumn(String fieldName) {
        switch (fieldName) {
            case "dateModified":
                return "DATE_MODIFIED";
            case "contract":
                return "CONTRACT";
            case "project":
                return "PROJECT";
            case "businessUnit":
                return "BUSINESS_UNIT";
            case "priorityRating":
                return "PRIORITY_RATING";
            case "projectDesc":
                return "PROJECT_DESC";
            case "appliesToFracas":
                return "APPLIES_TO_FRACAS";
            case "contractType":
                return "CONTRACT_TYPE";
            default:
                return fieldName.toUpperCase();
        }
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
