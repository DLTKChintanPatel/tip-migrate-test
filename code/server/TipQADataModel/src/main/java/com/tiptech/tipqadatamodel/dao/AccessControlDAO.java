// LINT_TAG 49FFADBCCA67410B5777AED9F586A002D451F233F9240CF76908428FBDB7788
package com.tiptech.tipqadatamodel.dao;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.domain.AcExportClassification;
import com.tiptech.tipqadatamodel.domain.AcGtAccess;
import com.tiptech.tipqadatamodel.domain.AcIdAssociation;
import com.tiptech.tipqadatamodel.domain.AcIdAssociationAudit;
import com.tiptech.tipqadatamodel.domain.AcIdCountryCodeRel;
import com.tiptech.tipqadatamodel.domain.AcIdCountryCodeRelAudit;
import com.tiptech.tipqadatamodel.domain.AcIdSecgrpRel;
import com.tiptech.tipqadatamodel.domain.AcIdSecgrpRelAudit;
import com.tiptech.tipqadatamodel.domain.AcIdSupplierRel;
import com.tiptech.tipqadatamodel.domain.AcIdSupplierRelAudit;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.AcIdsAudit;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.AcIdsBumAudit;
import com.tiptech.tipqadatamodel.domain.AcIdsBumAuditExt;
import com.tiptech.tipqadatamodel.domain.AcIdsBumExt;
import com.tiptech.tipqadatamodel.domain.AcModuleAccess;
import com.tiptech.tipqadatamodel.domain.AcPersonnelTitle;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GCountryCode;
import com.tiptech.tipqadatamodel.domain.GDepartments;
import com.tiptech.tipqadatamodel.domain.GMotd;
import com.tiptech.tipqadatamodel.domain.GMotdExt;
import com.tiptech.tipqadatamodel.domain.GMotdLastRead;
import com.tiptech.tipqadatamodel.domain.GProgramCodeRel;
import com.tiptech.tipqadatamodel.domain.GProjectIdRel;
import com.tiptech.tipqadatamodel.domain.GProjectIdRelAudit;
import com.tiptech.tipqadatamodel.domain.TmWorkShift;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.AcIdCountryCodeRelAuditDTO;
import com.tiptech.tipqadatamodel.dto.AcIdsDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdExportLicenseDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdMassUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdSecurityGroupDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdSupplierAccessBusinessUnitDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdSupplierAccessDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdSupplierAccessHistoryDTO;
import com.tiptech.tipqadatamodel.dto.MassDocReassignQueryRespObj;
import com.tiptech.tipqadatamodel.dto.MassDocReassignQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.MotdLastReadResponseDTO;
import com.tiptech.tipqadatamodel.dto.ProgramCodeAccessBusinessUnitDTO;
import com.tiptech.tipqadatamodel.dto.ProgramCodeAccessHistoryDTO;
import com.tiptech.tipqadatamodel.dto.ProgramCodeAccessLoginIdDTO;
import com.tiptech.tipqadatamodel.dto.ProjectAccessBusinessUnitDTO;
import com.tiptech.tipqadatamodel.dto.ProjectAccessLoginIdDTO;
import com.tiptech.tipqadatamodel.dto.SaveLoginIdSecurityGroupDTO;
import com.tiptech.tipqadatamodel.dto.SaveLoginIdSecurityGroupListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SaveLoginIdSecurityGroupRequest;
import com.tiptech.tipqadatamodel.dto.SecurityGroupAllBusinessUnitsDTO;
import com.tiptech.tipqadatamodel.dto.SecurityGroupAuditTrailDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Join;
import jakarta.persistence.criteria.Order;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;

import java.io.IOException;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.*;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.StringHelper.denull;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Repository(value = "AccessControlDAO")
@Transactional
public class AccessControlDAO extends BaseDAO {

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    BusinessUnitDAO businessUnitDAO;

    @Autowired
    PaginationUtilDAO paginationUtilDAO;

    private final class IS_DEFAULT {
        public static final String TRUE = "T";
        public static final String FALSE = "F";
    }

    public final class RECORD_STATUS {
        public static final String ADDED = "ADDED";
        public static final String REMOVED = "REMOVED";
        public static final String MODIFIED = "MODIFIED";
    }
    private static enum LoginIdListColumns {
        loginId(Map.of("dbName", "AC_IDS", "columnName1", "LOGINID")),
        businessUnit(Map.of("dbName", "AC_IDS_BUM", "columnName1", "BUSINESS_UNIT")),
        firstName(Map.of("dbName", "AC_IDS", "columnName1", "FIRSTNAME")),
        lastName(Map.of("dbName", "AC_IDS", "columnName1", "LASTNAME")),
        dfltBusinessUnit(Map.of("dbName", "AC_IDS", "columnName1", "DFLT_BUSINESS_UNIT")),
        departmentNum(Map.of("dbName", "AC_IDS_BUM", "columnName1", "DEPT_NUM")),
        supervisor(Map.of("dbName", "AC_IDS_BUM", "columnName1", "SUPERVISOR")),
        inspStampId(Map.of("dbName", "AC_IDS", "columnName1", "INSP_STAMP_ID")),
        restrictAccessToCustomer(Map.of("dbName", "AC_IDS_BUM", "columnName1", "RESTRICT_CUSTOMER")),
        customerName(Map.of("dbName", "G_CUSTOMER", "columnName1", "CUSTOMER_NAME")),
        lastLoggedInDate(Map.of("dbName", "AC_IDS", "columnName1", "LAST_LOGGED_IN_DATE")),
        failedLogins(Map.of("dbName", "AC_IDS", "columnName1", "FAILED_LOGINS")),
        forceChangeNextLogin(Map.of("dbName", "AC_IDS", "columnName1", "CHG_PW_NEXT_LOGIN")),
        partBuyer(Map.of("dbName", "AC_IDS", "columnName1", "PART_BUYER")),
        partPlanner(Map.of("dbName", "AC_IDS", "columnName1", "PART_PLANNER")),
        loginIdAlias(Map.of("dbName", "AC_IDS", "columnName1", "LOGINID_ALIAS")),
        personnelId(Map.of("dbName", "AC_IDS", "columnName1", "PERSONNEL_ID")),
        workShift(Map.of("dbName", "AC_IDS_BUM", "columnName1", "WORK_SHIFT")),
        showPartCost(Map.of("dbName", "AC_IDS_BUM", "columnName1", "SHOW_PART_COST")),
        printPartCost(Map.of("dbName", "AC_IDS_BUM", "columnName1", "PRINT_PART_COST")),
        rStatus(Map.of("dbName", "AC_IDS", "columnName1", "R_STATUS")),
        email(Map.of("dbName", "AC_IDS", "columnName1", "EMAIL")),
        phone(Map.of("dbName", "AC_IDS", "columnName1", "PHONE")),
        lastLogon(Map.of("dbName", "AC_IDS", "columnName1", "LAST_LOGON")),
        passwordDate(Map.of("dbName", "AC_IDS", "columnName1", "PASSWORD_DATE")),
        expiryDate(Map.of("dbName", "AC_IDS", "columnName1", "EXPIRY_DATE")),
        empId(Map.of("dbName", "TM_PERSONNEL", "columnName1", "EMPID"));

        private Map<String, String> loginIdListColumnIndicator;

        private LoginIdListColumns(Map<String, String> loginIdListColumnIndicator) {
            this.loginIdListColumnIndicator = loginIdListColumnIndicator;
        }

        public Map<String, String> getLoginIdListColumnIndicator() {
            return loginIdListColumnIndicator;
        }

        public static String getMappedColumnSql(String key) {
            // First try direct match
            for (LoginIdListColumns mapper : LoginIdListColumns.values()) {
                if (mapper.name().equalsIgnoreCase(key)) {
                    Map<String, String> columnInfo = mapper.getLoginIdListColumnIndicator();
                    return columnInfo.get("dbName") + "." + columnInfo.get("columnName1");
                }
            }

            // Try with camelCase to snake_case conversion
            String snakeCaseKey = camelToSnake(key);
            for (LoginIdListColumns mapper : LoginIdListColumns.values()) {
                if (camelToSnake(mapper.name()).equalsIgnoreCase(snakeCaseKey)) {
                    Map<String, String> columnInfo = mapper.getLoginIdListColumnIndicator();
                    return columnInfo.get("dbName") + "." + columnInfo.get("columnName1");
                }
            }

            // Default fallback
            logger.warn("No column mapping found for field: " + key + ". Using default.");
            return "AC_IDS." + key.toUpperCase();
        }

        // Helper method to convert camelCase to snake_case
        private static String camelToSnake(String str) {
            // Regular Expression
            String regex = "([a-z])([A-Z]+)";
            // Replacement string
            String replacement = "$1_$2";
            // Replace the pattern and convert to lowercase
            return str.replaceAll(regex, replacement).toLowerCase();
        }
    }
    public List<LoginIdDTO> getLoginIdQueryResult(LoginIdQueryRequestDTO request, int limit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT AC_IDS.AC_IDS_PK, AC_IDS.LOGINID, AC_IDS_BUM.BUSINESS_UNIT, AC_IDS.FIRSTNAME, AC_IDS.LASTNAME, AC_IDS.DFLT_BUSINESS_UNIT, AC_IDS_BUM.DEPT_NUM,")
                .append(" AC_IDS_BUM.SUPERVISOR, AC_IDS.INSP_STAMP_ID, AC_IDS_BUM.RESTRICT_CUSTOMER, G_CUSTOMER.CUSTOMER_NAME, AC_IDS.LAST_LOGGED_IN_DATE, AC_IDS.FAILED_LOGINS,")
                .append(" AC_IDS.CHG_PW_NEXT_LOGIN, AC_IDS.PART_BUYER, AC_IDS.PART_PLANNER, AC_IDS.LOGINID_ALIAS, AC_IDS.PERSONNEL_ID, AC_IDS_BUM.WORK_SHIFT, ")
                .append(" AC_IDS_BUM.SHOW_PART_COST, AC_IDS_BUM.PRINT_PART_COST, AC_IDS.R_STATUS ")
                .append(" FROM AC_IDS ")
                .append(" LEFT OUTER JOIN AC_IDS_BUM ON AC_IDS.LOGINID = AC_IDS_BUM.LOGINID ")
                .append(" LEFT OUTER JOIN G_CUSTOMER ON AC_IDS_BUM.RESTRICT_CUSTOMER = G_CUSTOMER.CUSTOMER_NUMBER ")
                .append(" AND AC_IDS_BUM.BUSINESS_UNIT = G_CUSTOMER.BUSINESS_UNIT")
                .append(" WHERE ")
                .append(" (1 = 1) ");

        if(!isNullorEmpty(request.getSecurityGroupId())) {
            sql.append(" AND (AC_IDS.LOGINID IN (SELECT LOGINID FROM AC_ID_SECGRP_REL WHERE (SECURITY_GROUP like :securityGroupId)");

            if (isNullorEmpty(request.getAccesToBusinessUnit())) {
                sql.append("))");
            } else {
                sql.append("  AND (BUSINESS_UNIT like :accesToBusinessUnit)))");
            }
        }

        if (!isNullorEmpty(request.getCountryCodeId())) {
            sql.append(" AND (AC_IDS.LOGINID IN (SELECT LOGINID FROM AC_ID_COUNTRY_CODE_REL WHERE (COUNTRY_CODE like :countryCodeId)))");
        }

        if (!isNullorEmpty(request.getProject())) {
            sql.append(" AND (AC_IDS.LOGINID IN (SELECT LOGINID FROM G_PROJECT_ID_REL WHERE ");
            if(request.getProject().contains("%") || request.getProject().contains("_")){
                sql.append("(PROJECT like :project)");
            }
            else{
                sql.append("(PROJECT = :project)");
            }

            if (isNullorEmpty(request.getAccesToBusinessUnit())) {
                sql.append("))");
            } else {
                sql.append("  AND (BUSINESS_UNIT like :accesToBusinessUnit)))");
            }
        }

        if (!isNullorEmpty(request.getSupplier())) {
            sql.append(" AND (AC_IDS.LOGINID IN (SELECT LOGINID FROM AC_ID_SUPPLIER_REL WHERE (SUPPLIER_NUMBER like :supplier)))");
        }

        if (!isNullorEmpty(request.getSiteCode())) {
            sql.append(" AND (AC_IDS.LOGINID IN (SELECT LOGINID FROM AC_ID_SUPPLIER_REL WHERE (SITE_CODE like :siteCode)))");
        }

        if (!isNullorEmpty(request.getAccesToBusinessUnit())) {
            sql.append(" AND (AC_IDS_BUM.BUSINESS_UNIT like :accesToBusinessUnit)");
        }

        if (!isNullorEmpty(request.getDfltBusinessUnit())) {
            sql.append(" AND (AC_IDS.DFLT_BUSINESS_UNIT like :dfltBusinessUnit)");
        }

        if (!isNullorEmpty(request.getLoginid())) {
            sql.append(" AND (AC_IDS.LOGINID like :loginid)");
        }

        if (!isNullorEmpty(request.getFirstname())) {
            sql.append(" AND (UPPER(AC_IDS.FIRSTNAME) like UPPER(:firstname))");
        }

        if (!isNullorEmpty(request.getLastname())) {
            sql.append(" AND (UPPER(AC_IDS.LASTNAME) like UPPER(:lastname))");
        }

        if (request.getDepartmentNumber() != null) {
            sql.append(" AND (AC_IDS_BUM.DEPT_NUM like :departmentNumber)");
        }

        if (!isNullorEmpty(request.getSupervisorId())) {
            sql.append(" AND (AC_IDS_BUM.SUPERVISOR like :supervisorId)");
        }

        if (!isNullorEmpty(request.getRestrictAccessToCustomer())) {
            sql.append(" AND (AC_IDS_BUM.RESTRICT_CUSTOMER like :restrictAccessToCustomer)");
        }

        if (!isNullorEmpty(request.getInspStampId())) {
            sql.append(" AND (AC_IDS.INSP_STAMP_ID like :inspStampId)");
        }

        if (!isNullorEmpty(request.getEmail())) {
            sql.append(" AND (AC_IDS.EMAIL like :email)");
        }

        if (!isNullorEmpty(request.getLoginidAlias())) {
            sql.append(" AND (AC_IDS.LOGINID_ALIAS like :loginidAlias)");
        }

        if (request.getLastLoggedInDateFrom() != null) {
            sql.append(" AND (AC_IDS.LAST_LOGGED_IN_DATE >= :lastLoggedInDateFrom)");
        }

        if (request.getLastLoggedInDateTo() != null) {
            sql.append(" AND (AC_IDS.LAST_LOGGED_IN_DATE < :lastLoggedInDateTo)");
        }

        if (request.getFailedLogins() != null) {
            sql.append(" AND (AC_IDS.FAILED_LOGINS = :failedLogins)");
        }

        if (!isNullorEmpty(request.getPersonnelId())) {
            sql.append(" AND (AC_IDS.PERSONNEL_ID like :personnelId)");
        }

        if (!isNullorEmpty(request.getrStatus())) {
            sql.append(" AND (AC_IDS.R_STATUS = :rStatus)");
        }
        //TWJ-7626-Requirement-3
        if(!isNullorEmpty(request.getrStatus()) && "A".equals(request.getrStatus()) && isNullorEmpty((request.getAccesToBusinessUnit()))) {
            sql.append(" AND (AC_IDS_BUM.ALLOW_BU_ACCESS = 'T')");
        }
        //sql.append(" AND (AC_IDS_BUM.ALLOW_BU_ACCESS = 'T')");

        //sql.append(" ORDER BY AC_IDS.LOGINID");


        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery(sql.toString());

        if (!isNullorEmpty(request.getrStatus())) {
            query.setParameter("rStatus", request.getrStatus());

        }

        if (!isNullorEmpty(request.getSecurityGroupId())) {
            query.setParameter("securityGroupId", request.getSecurityGroupId());
        }

        if (!isNullorEmpty(request.getAccesToBusinessUnit())) {
            query.setParameter("accesToBusinessUnit", request.getAccesToBusinessUnit());
        }

        if (!isNullorEmpty(request.getCountryCodeId())) {
            query.setParameter("countryCodeId", request.getCountryCodeId());
        }

        if (!isNullorEmpty(request.getProject())) {
            query.setParameter("project", request.getProject());
        }

        if (!isNullorEmpty(request.getSupplier())) {
            query.setParameter("supplier", request.getSupplier());
        }

        if (!isNullorEmpty(request.getSiteCode())) {
            query.setParameter("siteCode", request.getSiteCode());
        }

        if (!isNullorEmpty(request.getDfltBusinessUnit())) {
            query.setParameter("dfltBusinessUnit", request.getDfltBusinessUnit());
        }

        if (!isNullorEmpty(request.getLoginid())) {
            query.setParameter("loginid", request.getLoginid());
        }

        if (!isNullorEmpty(request.getFirstname())) {
            query.setParameter("firstname", request.getFirstname().trim());
        }

        if (!isNullorEmpty(request.getLastname())) {
            query.setParameter("lastname", request.getLastname().trim());
        }

        if (!isNullorEmpty(request.getDepartmentNumber())) {
            query.setParameter("departmentNumber", request.getDepartmentNumber());
        }

        if (!isNullorEmpty(request.getSupervisorId())) {
            query.setParameter("supervisorId", request.getSupervisorId());
        }

        if (!isNullorEmpty(request.getRestrictAccessToCustomer())) {
            query.setParameter("restrictAccessToCustomer", request.getRestrictAccessToCustomer());
        }

        if (!isNullorEmpty(request.getInspStampId())) {
            query.setParameter("inspStampId", request.getInspStampId());
        }

        if (!isNullorEmpty(request.getEmail())) {
            query.setParameter("email", request.getEmail());
        }

        if (!isNullorEmpty(request.getLoginidAlias())) {
            query.setParameter("loginidAlias", request.getLoginidAlias());
        }

        if (request.getLastLoggedInDateFrom() != null) {
            query.setParameter("lastLoggedInDateFrom", request.getLastLoggedInDateFrom());
        }

        if (request.getLastLoggedInDateTo() != null) {
            query.setParameter("lastLoggedInDateTo", request.getLastLoggedInDateTo());
        }

        if (request.getFailedLogins() != null) {
            query.setParameter("failedLogins", request.getFailedLogins());
        }

        if (!isNullorEmpty(request.getPersonnelId())) {
            query.setParameter("personnelId", request.getPersonnelId());
        }
        if (limit > 0) {
            query.setMaxResults(limit);
        }

        List<Object[]> queryResult = query.list();
        List<LoginIdDTO> response = new ArrayList();
        for (Object[] element : queryResult) {
            LoginIdDTO record = new LoginIdDTO(element);
            response.add(record);
        }

        return response;
    }
//new enhance code
public Map<Long, List<LoginIdDTO>> getLoginIdListQueryResultWithPagination(LoginIdQueryRequestDTO request) {
    Map<Long, List<LoginIdDTO>> result = new HashMap<>();
    List<LoginIdDTO> loginIdDTOs = new ArrayList<>();
    Long totalCount = 0L;

    try {
        StringBuilder sql = new StringBuilder(2048);
        ObjectMapper objectMapper = new ObjectMapper();
        String lockString = "";
        String filterString = "";
        String currentDate = "";

        Map<String, String> loadOptions = request.getLoadOptions();
        if (loadOptions == null) {
            loadOptions = new HashMap<>();
        }

        // Get pagination parameters from loadOptions
        Long skipRows = Long.parseLong(loadOptions.getOrDefault("skip", "0"));
        Long takeRows = Long.parseLong(loadOptions.getOrDefault("take", "20"));
        boolean requireTotalCount = Boolean.parseBoolean(loadOptions.getOrDefault("requireTotalCount", "false"));
        boolean usePagination = (loadOptions.containsKey("skip") || loadOptions.containsKey("take")) &&
                (request.getExportingData() == null || !request.getExportingData());

        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            lockString = "WITH (NOLOCK)";
            currentDate = "GETDATE()";
        } else {
            currentDate = "SYSDATE";
        }

        sql.append(" SELECT AC_IDS.AC_IDS_PK, AC_IDS.LOGINID, AC_IDS_BUM.BUSINESS_UNIT, AC_IDS.FIRSTNAME, AC_IDS.LASTNAME, AC_IDS.DFLT_BUSINESS_UNIT, AC_IDS_BUM.DEPT_NUM,")
                        .append(" AC_IDS_BUM.SUPERVISOR, AC_IDS.INSP_STAMP_ID, AC_IDS_BUM.RESTRICT_CUSTOMER, G_CUSTOMER.CUSTOMER_NAME, AC_IDS.LAST_LOGGED_IN_DATE, AC_IDS.FAILED_LOGINS,")
                                        .append(" AC_IDS.CHG_PW_NEXT_LOGIN, AC_IDS.PART_BUYER, AC_IDS.PART_PLANNER, AC_IDS.LOGINID_ALIAS, AC_IDS.PERSONNEL_ID, AC_IDS_BUM.WORK_SHIFT, ")
                                                        .append(" AC_IDS_BUM.SHOW_PART_COST, AC_IDS_BUM.PRINT_PART_COST, AC_IDS.R_STATUS ")
                                                        .append(" FROM AC_IDS ").append(lockString)
                                                        .append(" LEFT OUTER JOIN AC_IDS_BUM ").append(lockString).append(" ON AC_IDS.LOGINID = AC_IDS_BUM.LOGINID ")
                                                        .append(" LEFT OUTER JOIN G_CUSTOMER ").append(lockString).append(" ON AC_IDS_BUM.RESTRICT_CUSTOMER = G_CUSTOMER.CUSTOMER_NUMBER ")
                                                        .append(" AND AC_IDS_BUM.BUSINESS_UNIT = G_CUSTOMER.BUSINESS_UNIT")
                                                        .append(" WHERE ")
                                                        .append(" (1 = 1) ");

        if (!isNullorEmpty(request.getSecurityGroupId())) {
            sql.append(" AND (AC_IDS.LOGINID IN (SELECT LOGINID FROM AC_ID_SECGRP_REL ").append(lockString).append(" WHERE (SECURITY_GROUP like:securityGroupId)");

            if (isNullorEmpty(request.getAccesToBusinessUnit())) {
                sql.append("))");
            } else {
                sql.append("  AND (BUSINESS_UNIT like :accesToBusinessUnit)))");
            }
        }

        if (!isNullorEmpty(request.getCountryCodeId())) {
            sql.append(" AND (AC_IDS.LOGINID IN (SELECT LOGINID FROM AC_ID_COUNTRY_CODE_REL ").append(lockString).append(" WHERE (COUNTRY_CODE like:countryCodeId)))");
        }

        if (!isNullorEmpty(request.getProject())) {
            sql.append(" AND (AC_IDS.LOGINID IN (SELECT LOGINID FROM G_PROJECT_ID_REL ").append(lockString).append(" WHERE ");
            if (request.getProject().contains("%") || request.getProject().contains("_")) {
                sql.append("(PROJECT like :project)");
            } else {
                sql.append("(PROJECT = :project)");
            }

            if (isNullorEmpty(request.getAccesToBusinessUnit())) {
                sql.append("))");
            } else {
                sql.append("  AND (BUSINESS_UNIT like :accesToBusinessUnit)))");
            }
        }

        if (!isNullorEmpty(request.getSupplier())) {
            sql.append(" AND (AC_IDS.LOGINID IN (SELECT LOGINID FROM AC_ID_SUPPLIER_REL ").append(lockString).append(" WHERE (SUPPLIER_NUMBER like:supplier)))");
        }

        if (!isNullorEmpty(request.getSiteCode())) {
            sql.append(" AND (AC_IDS.LOGINID IN (SELECT LOGINID FROM AC_ID_SUPPLIER_REL ").append(lockString).append(" WHERE (SITE_CODE like:siteCode)))");
        }

        if (!isNullorEmpty(request.getAccesToBusinessUnit())) {
            sql.append(" AND (AC_IDS_BUM.BUSINESS_UNIT like :accesToBusinessUnit)");
        }

        if (!isNullorEmpty(request.getDfltBusinessUnit())) {
            sql.append(" AND (AC_IDS.DFLT_BUSINESS_UNIT like :dfltBusinessUnit)");
        }

        if (!isNullorEmpty(request.getLoginid())) {
            sql.append(" AND (AC_IDS.LOGINID like :loginid)");
        }

        if (!isNullorEmpty(request.getFirstname())) {
            sql.append(" AND (UPPER(AC_IDS.FIRSTNAME) like UPPER(:firstname))");
        }

        if (!isNullorEmpty(request.getLastname())) {
            sql.append(" AND (UPPER(AC_IDS.LASTNAME) like UPPER(:lastname))");
        }

        if (request.getDepartmentNumber() != null) {
            sql.append(" AND (AC_IDS_BUM.DEPT_NUM like :departmentNumber)");
        }

        if (!isNullorEmpty(request.getSupervisorId())) {
            sql.append(" AND (AC_IDS_BUM.SUPERVISOR like :supervisorId)");
        }

        if (!isNullorEmpty(request.getRestrictAccessToCustomer())) {
            sql.append(" AND (AC_IDS_BUM.RESTRICT_CUSTOMER like :restrictAccessToCustomer)");
        }

        if (!isNullorEmpty(request.getInspStampId())) {
            sql.append(" AND (AC_IDS.INSP_STAMP_ID like :inspStampId)");
        }

        if (!isNullorEmpty(request.getEmail())) {
            sql.append(" AND (AC_IDS.EMAIL like :email)");
        }

        if (!isNullorEmpty(request.getLoginidAlias())) {
            sql.append(" AND (AC_IDS.LOGINID_ALIAS like :loginidAlias)");
        }

        if (request.getLastLoggedInDateFrom() != null) {
            sql.append(" AND (AC_IDS.LAST_LOGGED_IN_DATE >= :lastLoggedInDateFrom)");
        }

        if (request.getLastLoggedInDateTo() != null) {
            sql.append(" AND (AC_IDS.LAST_LOGGED_IN_DATE < :lastLoggedInDateTo)");
        }

        if (request.getFailedLogins() != null) {
            sql.append(" AND (AC_IDS.FAILED_LOGINS = :failedLogins)");
        }

        if (!isNullorEmpty(request.getPersonnelId())) {
            sql.append(" AND (AC_IDS.PERSONNEL_ID like :personnelId)");
        }

        if (!isNullorEmpty(request.getrStatus())) {
            sql.append(" AND (AC_IDS.R_STATUS = :rStatus)");
        }

        // TWJ-7626-Requirement-3
        if (!isNullorEmpty(request.getrStatus()) && "A".equals(request.getrStatus()) && isNullorEmpty((request.getAccesToBusinessUnit()))) {
            sql.append(" AND (AC_IDS_BUM.ALLOW_BU_ACCESS = 'T')");
        }

        // Add filter from loadOptions if present
        if (loadOptions.containsKey("filter")) {
            try {
                JsonNode rootNode = objectMapper.readTree(loadOptions.get("filter"));
                filterString = parseFilterOptionsToSqlString(rootNode);
                if (!isNullorEmpty(filterString)) {
                    sql.append(" AND ").append(filterString);
                }
            } catch (IOException e) {
                logger.error("Error parsing filter options", e);
            }
        }

        // Save SQL without ORDER BY for count query
        String sqlForCount = sql.toString();

        // Add sorting
        ArrayList<Pair<String, String>> sortOptions = new ArrayList<>();
        if (loadOptions.containsKey("sort")) {
            sortOptions = paginationUtilDAO.getSortOptions(loadOptions.get("sort"));
        }

        if (!sortOptions.isEmpty()) {
            sql.append(" ORDER BY ");
            for (int i = 0; i < sortOptions.size(); i++) {
                if (i > 0) {
                    sql.append(", ");
                }
                String sortSelector = sortOptions.get(i).getLeft();
                String sortOrder = sortOptions.get(i).getRight();
                String selectoString = LoginIdListColumns.getMappedColumnSql(sortSelector);
                sql.append(selectoString).append(" ").append(sortOrder);
            }
        } else {
            sql.append(" ORDER BY AC_IDS.AC_IDS_PK DESC");
        }

        Session session = sessionFactory.getCurrentSession();

        // Get total count if required - USING SQL WITHOUT ORDER BY
        if (requireTotalCount && (request.getExportingData() == null || !request.getExportingData())) {
            String countSql = "SELECT COUNT(*) FROM (" + sqlForCount + ") countQuery";
            NativeQuery countQuery = session.createNativeQuery(countSql);

            // Set all the parameters for the count query
            setQueryParameters(countQuery, request);
            totalCount = ((Number) countQuery.uniqueResult()).longValue();
        }

        // Apply SQL-level pagination if requested
        if (usePagination && takeRows > 0) {
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                sql.append(" OFFSET ").append(skipRows).append(" ROWS FETCH NEXT ").append(takeRows).append(" ROWS ONLY");
            } else {
                // Oracle pagination
                String baseSql = sql.toString();
                sql = new StringBuilder("SELECT * FROM (SELECT PAGED.*, ROWNUM AS RNUM FROM (")
                        .append(baseSql)
                        .append(") PAGED WHERE ROWNUM <= ").append(skipRows + takeRows)
                        .append(") WHERE RNUM > ").append(skipRows);
            }
        }
        // Create and execute the final query
        NativeQuery query = session.createNativeQuery(sql.toString());
        setQueryParameters(query, request);

        List<Object[]> queryResult = query.list();
        for (Object[] element : queryResult) {
            LoginIdDTO record = new LoginIdDTO(element);
            loginIdDTOs.add(record);
        }
        if (request.getExportingData() != null && request.getExportingData()) {
            totalCount = (long) loginIdDTOs.size();
        }
    } catch (Exception e) {
        logger.error("Error in getLoginIdListQueryResultWithPagination: ", e);
    }

    result.put(totalCount, loginIdDTOs);
    return result;
}

    // Custom method to parse filter options to SQL string
    private String parseFilterOptionsToSqlString(JsonNode filterNode) {
        if (filterNode == null) {
            return null;
        }

        StringBuilder filterSql = new StringBuilder();

        try {
            // Check if it's an array with complex logical conditions like [condition1, "or", condition2, "or", condition3, ...]
            if (filterNode.isArray() && filterNode.size() >= 3) {
                // Check if the second element is a logical operator ("and" or "or")
                if (filterNode.get(1).isTextual() &&
                        (filterNode.get(1).asText().equalsIgnoreCase("and") ||
                                filterNode.get(1).asText().equalsIgnoreCase("or"))) {

                    String logicalOperator = filterNode.get(1).asText().toUpperCase();
                    filterSql.append("(");

                    // Parse all conditions in the chained OR/AND structure
                    for (int i = 0; i < filterNode.size(); i += 2) {
                        if (i > 0) {
                            filterSql.append(" ").append(logicalOperator).append(" ");
                        }
                        
                        JsonNode condition = filterNode.get(i);
                        String conditionSql = parseConditionNode(condition);
                        
                        if (!isNullorEmpty(conditionSql)) {
                            filterSql.append(conditionSql);
                        }
                    }
                    
                    filterSql.append(")");
                }
                // Check if it's a simple filter condition like [field,op,value]
                else if (filterNode.get(0).isTextual()) {
                    String field = filterNode.get(0).asText();
                    String operation = filterNode.get(1).asText();
                    String value = filterNode.get(2).asText();

                    String mappedField = LoginIdListColumns.getMappedColumnSql(field);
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
            // Handle 'and' operator
            else if (filterNode.has("and") && filterNode.get("and").isArray()) {
                JsonNode andArray = filterNode.get("and");
                filterSql.append("(");
                for (int i = 0; i < andArray.size(); i++) {
                    if (i > 0) {
                        filterSql.append(" AND ");
                    }
                    String subFilter = parseFilterOptionsToSqlString(andArray.get(i));
                    if (!isNullorEmpty(subFilter)) {
                        filterSql.append(subFilter);
                    }
                }
                filterSql.append(")");
            }
            // Handle 'or' operator
            else if (filterNode.has("or") && filterNode.get("or").isArray()) {
                JsonNode orArray = filterNode.get("or");
                filterSql.append("(");
                for (int i = 0; i < orArray.size(); i++) {
                    if (i > 0) {
                        filterSql.append(" OR ");
                    }
                    String subFilter = parseFilterOptionsToSqlString(orArray.get(i));
                    if (!isNullorEmpty(subFilter)) {
                        filterSql.append(subFilter);
                    }
                }
                filterSql.append(")");
            }
            // Handle single filter with selector/operation/value
            else if (filterNode.has("selector") && filterNode.has("operation")) {
                String field = filterNode.get("selector").asText();
                String operation = filterNode.get("operation").asText();
                String value = "";

                if (filterNode.has("value")) {
                    value = filterNode.get("value").isNull() ? "" : filterNode.get("value").asText();
                }

                String mappedField = LoginIdListColumns.getMappedColumnSql(field);
                filterSql.append(buildFilterCondition(mappedField, operation, value));
            }
        } catch (Exception e) {
            logger.error("Error parsing filter node: " + e.getMessage(), e);
            return null;
        }

        return filterSql.toString();
    }

    // Helper method to parse a condition node
    private String parseConditionNode(JsonNode conditionNode) {
        if (conditionNode == null) {
            return null;
        }

        // If it's already an array filter condition
        if (conditionNode.isArray()) {
            // If it's a simple condition [field, op, value]
            if (conditionNode.size() >= 3 && conditionNode.get(0).isTextual()) {
                String field = conditionNode.get(0).asText();
                String operation = conditionNode.get(1).asText();
                String value = conditionNode.get(2).asText();

                String mappedField = LoginIdListColumns.getMappedColumnSql(field);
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

    // Helper method to build filter condition
    private String buildFilterCondition(String field, String operation, String value) {
        StringBuilder condition = new StringBuilder();

        // Escape any special characters in the value to prevent SQL injection
        value = escapeValue(value);

        switch (operation.toLowerCase()) {
            case "contains":
                condition.append(field).append(" LIKE '%").append(value).append("%'");
                break;
            case "notcontains":
                condition.append(field).append(" NOT LIKE '%").append(value).append("%'");
                break;
            case "startswith":
                condition.append(field).append(" LIKE '").append(value).append("%'");
                break;
            case "endswith":
                condition.append(field).append(" LIKE '%").append(value).append("'");
                break;
            case "=":
            case "equals":
                condition.append(field).append(" = '").append(value).append("'");
                break;
            case "<>":
            case "!=":
            case "notequals":
                condition.append(field).append(" <> '").append(value).append("'");
                break;
            case ">":
            case "greaterthan":
                condition.append(field).append(" > '").append(value).append("'");
                break;
            case ">=":
            case "greaterthanorequal":
                condition.append(field).append(" >= '").append(value).append("'");
                break;
            case "<":
            case "lessthan":
                condition.append(field).append(" < '").append(value).append("'");
                break;
            case "<=":
            case "lessthanorequal":
                condition.append(field).append(" <= '").append(value).append("'");
                break;
            case "isblank":
                condition.append("(").append(field).append(" IS NULL OR ").append(field).append(" = '')");
                break;
            case "isnotblank":
                condition.append("(").append(field).append(" IS NOT NULL AND ").append(field).append(" <> '')");
                break;
            default:
                logger.warn("Unsupported filter operation: " + operation);
                return null;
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

    // Helper method to set all query parameters
    private void setQueryParameters(NativeQuery query, LoginIdQueryRequestDTO request) {
        if (!isNullorEmpty(request.getrStatus())) {
            query.setParameter("rStatus", request.getrStatus());
        }

        if (!isNullorEmpty(request.getSecurityGroupId())) {
            query.setParameter("securityGroupId", request.getSecurityGroupId());
        }

        if (!isNullorEmpty(request.getAccesToBusinessUnit())) {
            query.setParameter("accesToBusinessUnit", request.getAccesToBusinessUnit());
        }

        if (!isNullorEmpty(request.getCountryCodeId())) {
            query.setParameter("countryCodeId", request.getCountryCodeId());
        }

        if (!isNullorEmpty(request.getProject())) {
            query.setParameter("project", request.getProject());
        }

        if (!isNullorEmpty(request.getSupplier())) {
            query.setParameter("supplier", request.getSupplier());
        }

        if (!isNullorEmpty(request.getSiteCode())) {
            query.setParameter("siteCode", request.getSiteCode());
        }

        if (!isNullorEmpty(request.getDfltBusinessUnit())) {
            query.setParameter("dfltBusinessUnit", request.getDfltBusinessUnit());
        }

        if (!isNullorEmpty(request.getLoginid())) {
            query.setParameter("loginid", request.getLoginid());
        }

        if (!isNullorEmpty(request.getFirstname())) {
            query.setParameter("firstname", request.getFirstname().trim());
        }

        if (!isNullorEmpty(request.getLastname())) {
            query.setParameter("lastname", request.getLastname().trim());
        }

        if (!isNullorEmpty(request.getDepartmentNumber())) {
            query.setParameter("departmentNumber", request.getDepartmentNumber());
        }

        if (!isNullorEmpty(request.getSupervisorId())) {
            query.setParameter("supervisorId", request.getSupervisorId());
        }

        if (!isNullorEmpty(request.getRestrictAccessToCustomer())) {
            query.setParameter("restrictAccessToCustomer", request.getRestrictAccessToCustomer());
        }

        if (!isNullorEmpty(request.getInspStampId())) {
            query.setParameter("inspStampId", request.getInspStampId());
        }

        if (!isNullorEmpty(request.getEmail())) {
            query.setParameter("email", request.getEmail());
        }

        if (!isNullorEmpty(request.getLoginidAlias())) {
            query.setParameter("loginidAlias", request.getLoginidAlias());
        }

        if (request.getLastLoggedInDateFrom() != null) {
            query.setParameter("lastLoggedInDateFrom", request.getLastLoggedInDateFrom());
        }

        if (request.getLastLoggedInDateTo() != null) {
            query.setParameter("lastLoggedInDateTo", request.getLastLoggedInDateTo());
        }

        if (request.getFailedLogins() != null) {
            query.setParameter("failedLogins", request.getFailedLogins());
        }

        if (!isNullorEmpty(request.getPersonnelId())) {
            query.setParameter("personnelId", request.getPersonnelId());
        }

    }

    //old working code,.
//    public Map<Long, List<LoginIdDTO>> getLoginIdListQueryResultWithPagination(LoginIdQueryRequestDTO request) {
//        Map<Long, List<LoginIdDTO>> result = new HashMap<>();
//        Long totalCount = 0L;
//
//        // Get pagination parameters from loadOptions
//        Map<String, String> loadOptions = request.getLoadOptions();
//        Long skipRows = 0L;
//        Long takeRows = 0L; // Default to no limit
//        boolean requireTotalCount = false;
//        boolean usePagination = false;
//
//        if (loadOptions != null) {
//            // Check if pagination is explicitly requested
//            if (loadOptions.containsKey("skip") || loadOptions.containsKey("take")) {
//                usePagination = true;
//                skipRows = Long.parseLong(loadOptions.getOrDefault("skip", "0"));
//                takeRows = Long.parseLong(loadOptions.getOrDefault("take", "20"));
//            }
//            requireTotalCount = Boolean.parseBoolean(loadOptions.getOrDefault("requireTotalCount", "false"));
//        }
//
//        StringBuilder sql = new StringBuilder(2048);
//        sql.append(" SELECT AC_IDS.AC_IDS_PK, AC_IDS.LOGINID, AC_IDS_BUM.BUSINESS_UNIT, AC_IDS.FIRSTNAME, AC_IDS.LASTNAME, AC_IDS.DFLT_BUSINESS_UNIT, AC_IDS_BUM.DEPT_NUM,")
//                        .append(" AC_IDS_BUM.SUPERVISOR, AC_IDS.INSP_STAMP_ID, AC_IDS_BUM.RESTRICT_CUSTOMER, G_CUSTOMER.CUSTOMER_NAME, AC_IDS.LAST_LOGGED_IN_DATE, AC_IDS.FAILED_LOGINS,")
//                                        .append(" AC_IDS.CHG_PW_NEXT_LOGIN, AC_IDS.PART_BUYER, AC_IDS.PART_PLANNER, AC_IDS.LOGINID_ALIAS, AC_IDS.PERSONNEL_ID, AC_IDS_BUM.WORK_SHIFT, ")
//                                                        .append(" AC_IDS_BUM.SHOW_PART_COST, AC_IDS_BUM.PRINT_PART_COST, AC_IDS.R_STATUS ")
//                                                        .append(" FROM AC_IDS ")
//                                                        .append(" LEFT OUTER JOIN AC_IDS_BUM ON AC_IDS.LOGINID = AC_IDS_BUM.LOGINID ")
//                                                        .append(" LEFT OUTER JOIN G_CUSTOMER ON AC_IDS_BUM.RESTRICT_CUSTOMER = G_CUSTOMER.CUSTOMER_NUMBER ")
//                                                        .append(" AND AC_IDS_BUM.BUSINESS_UNIT = G_CUSTOMER.BUSINESS_UNIT")
//                                                        .append(" WHERE ")
//                                                        .append(" (1 = 1) ");
//
//        if(!isNullorEmpty(request.getSecurityGroupId())) {
//            sql.append(" AND (AC_IDS.LOGINID IN (SELECT LOGINID FROM AC_ID_SECGRP_REL WHERE (SECURITY_GROUP like :securityGroupId)");
//
//            if (isNullorEmpty(request.getAccesToBusinessUnit())) {
//                sql.append("))");
//            } else {
//                sql.append("  AND (BUSINESS_UNIT like :accesToBusinessUnit)))");
//            }
//        }
//
//        if (!isNullorEmpty(request.getCountryCodeId())) {
//            sql.append(" AND (AC_IDS.LOGINID IN (SELECT LOGINID FROM AC_ID_COUNTRY_CODE_REL WHERE (COUNTRY_CODE like :countryCodeId)))");
//        }
//
//        if (!isNullorEmpty(request.getProject())) {
//            sql.append(" AND (AC_IDS.LOGINID IN (SELECT LOGINID FROM G_PROJECT_ID_REL WHERE ");
//            if(request.getProject().contains("%") || request.getProject().contains("_")){
//                sql.append("(PROJECT like :project)");
//            }
//            else{
//                sql.append("(PROJECT = :project)");
//            }
//
//            if (isNullorEmpty(request.getAccesToBusinessUnit())) {
//                sql.append("))");
//            } else {
//                sql.append("  AND (BUSINESS_UNIT like :accesToBusinessUnit)))");
//            }
//        }
//
//        if (!isNullorEmpty(request.getSupplier())) {
//            sql.append(" AND (AC_IDS.LOGINID IN (SELECT LOGINID FROM AC_ID_SUPPLIER_REL WHERE (SUPPLIER_NUMBER like :supplier)))");
//        }
//
//        if (!isNullorEmpty(request.getSiteCode())) {
//            sql.append(" AND (AC_IDS.LOGINID IN (SELECT LOGINID FROM AC_ID_SUPPLIER_REL WHERE (SITE_CODE like :siteCode)))");
//        }
//
//        if (!isNullorEmpty(request.getAccesToBusinessUnit())) {
//            sql.append(" AND (AC_IDS_BUM.BUSINESS_UNIT like :accesToBusinessUnit)");
//        }
//
//        if (!isNullorEmpty(request.getDfltBusinessUnit())) {
//            sql.append(" AND (AC_IDS.DFLT_BUSINESS_UNIT like :dfltBusinessUnit)");
//        }
//
//        if (!isNullorEmpty(request.getLoginid())) {
//            sql.append(" AND (AC_IDS.LOGINID like :loginid)");
//        }
//
//        if (!isNullorEmpty(request.getFirstname())) {
//            sql.append(" AND (UPPER(AC_IDS.FIRSTNAME) like UPPER(:firstname))");
//        }
//
//        if (!isNullorEmpty(request.getLastname())) {
//            sql.append(" AND (UPPER(AC_IDS.LASTNAME) like UPPER(:lastname))");
//        }
//
//        if (request.getDepartmentNumber() != null) {
//            sql.append(" AND (AC_IDS_BUM.DEPT_NUM like :departmentNumber)");
//        }
//
//        if (!isNullorEmpty(request.getSupervisorId())) {
//            sql.append(" AND (AC_IDS_BUM.SUPERVISOR like :supervisorId)");
//        }
//
//        if (!isNullorEmpty(request.getRestrictAccessToCustomer())) {
//            sql.append(" AND (AC_IDS_BUM.RESTRICT_CUSTOMER like :restrictAccessToCustomer)");
//        }
//
//        if (!isNullorEmpty(request.getInspStampId())) {
//            sql.append(" AND (AC_IDS.INSP_STAMP_ID like :inspStampId)");
//        }
//
//        if (!isNullorEmpty(request.getEmail())) {
//            sql.append(" AND (AC_IDS.EMAIL like :email)");
//        }
//
//        if (!isNullorEmpty(request.getLoginidAlias())) {
//            sql.append(" AND (AC_IDS.LOGINID_ALIAS like :loginidAlias)");
//        }
//
//        if (request.getLastLoggedInDateFrom() != null) {
//            sql.append(" AND (AC_IDS.LAST_LOGGED_IN_DATE >= :lastLoggedInDateFrom)");
//        }
//
//        if (request.getLastLoggedInDateTo() != null) {
//            sql.append(" AND (AC_IDS.LAST_LOGGED_IN_DATE < :lastLoggedInDateTo)");
//        }
//
//        if (request.getFailedLogins() != null) {
//            sql.append(" AND (AC_IDS.FAILED_LOGINS = :failedLogins)");
//        }
//
//        if (!isNullorEmpty(request.getPersonnelId())) {
//            sql.append(" AND (AC_IDS.PERSONNEL_ID like :personnelId)");
//        }
//
//        if (!isNullorEmpty(request.getrStatus())) {
//            sql.append(" AND (AC_IDS.R_STATUS = :rStatus)");
//        }
//        //TWJ-7626-Requirement-3
//        if(!isNullorEmpty(request.getrStatus()) && "A".equals(request.getrStatus()) && isNullorEmpty((request.getAccesToBusinessUnit()))) {
//            sql.append(" AND (AC_IDS_BUM.ALLOW_BU_ACCESS = 'T')");
//        }
//
//        // Add filter from loadOptions if present
//        if (loadOptions != null && loadOptions.containsKey("filter")) {
//            try {
//                String filterString = loadOptions.get("filter");
//                logger.debug("Processing filter: " + filterString);
//
//                ObjectMapper objectMapper = new ObjectMapper();
//                JsonNode filterNode = objectMapper.readTree(filterString);
//
//                // Handle different filter formats
//                if (filterNode.isArray()) {
//                    // Check if it's a double-nested array like [[field,op,value]]
//                    if (filterNode.size() == 1 && filterNode.get(0).isArray() && filterNode.get(0).size() >= 3) {
//                        logger.debug("Detected double-nested filter array format");
//                        // Extract the inner array for processing
//                        JsonNode innerFilter = filterNode.get(0);
//                        String field = innerFilter.get(0).asText();
//                        String operation = innerFilter.get(1).asText();
//                        String value = innerFilter.get(2).asText();
//
//                        String filterCondition = buildFilterCondition(field, operation, value);
//                        if (!isNullorEmpty(filterCondition)) {
//                            sql.append(" AND ").append(filterCondition);
//                            logger.debug("Applied filter condition: " + filterCondition);
//                        }
//                    }
//                    // Check if it's a simple array like [field,op,value]
//                    else if (filterNode.size() >= 3 && filterNode.get(0).isTextual()) {
//                        logger.debug("Detected simple filter array format");
//                        String field = filterNode.get(0).asText();
//                        String operation = filterNode.get(1).asText();
//                        String value = filterNode.get(2).asText();
//
//                        String filterCondition = buildFilterCondition(field, operation, value);
//                        if (!isNullorEmpty(filterCondition)) {
//                            sql.append(" AND ").append(filterCondition);
//                            logger.debug("Applied filter condition: " + filterCondition);
//                        }
//                    }
//                    // Handle complex filters with AND/OR
//                    else if (filterNode.size() > 0 &&
//                            (filterNode.get(0).asText().equals("and") || filterNode.get(0).asText().equals("or"))) {
//                        logger.debug("Detected complex filter with AND/OR");
//                        String filterCondition = parseComplexFilter(filterNode);
//                        if (!isNullorEmpty(filterCondition)) {
//                            sql.append(" AND ").append(filterCondition);
//                            logger.debug("Applied complex filter condition: " + filterCondition);
//                        }
//                    } else {
//                        logger.warn("Unrecognized filter format: " + filterString);
//                    }
//                } else {
//                    logger.warn("Filter is not an array: " + filterString);
//                }
//            } catch (Exception e) {
//                logger.error("Error parsing filter option: " + e.getMessage(), e);
//            }
//        }
//
//        // Save SQL without ORDER BY for count query
//        String sqlForCount = sql.toString();
//
//        // Add sorting
//        if (loadOptions != null && loadOptions.containsKey("sort")) {
//            try {
//                ObjectMapper objectMapper = new ObjectMapper();
//                JsonNode sortNode = objectMapper.readTree(loadOptions.get("sort"));
//                if (sortNode.isArray() && sortNode.size() > 0) {
//                    sql.append(" ORDER BY ");
//                    for (int i = 0; i < sortNode.size(); i++) {
//                        if (i > 0) sql.append(", ");
//                        String field = sortNode.get(i).get("selector").asText();
//                        String direction = sortNode.get(i).get("desc").asBoolean() ? "DESC" : "ASC";
//                        sql.append(field).append(" ").append(direction);
//                    }
//                } else {
//                    sql.append(" ORDER BY AC_IDS.LOGINID");
//                }
//            } catch (Exception e) {
//                logger.error("Error parsing sort options", e);
//                sql.append(" ORDER BY AC_IDS.LOGINID");
//            }
//        } else {
//            sql.append(" ORDER BY AC_IDS.LOGINID");
//        }
//
//        Session session = sessionFactory.getCurrentSession();
//
//        // Get total count if required - USING SQL WITHOUT ORDER BY
//        if (requireTotalCount) {
//            String countSql = "SELECT COUNT(*) FROM (" + sqlForCount + ") AS countQuery";
//            NativeQuery countQuery = session.createNativeQuery(countSql);
//
//            // Set all the parameters for the count query
//            setQueryParameters(countQuery, request);
//
//            totalCount = ((Number) countQuery.uniqueResult()).longValue();
//        }
//
//        // Only apply SQL-level pagination if pagination is explicitly requested
//        if (usePagination && takeRows > 0) {
//            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
//                sql.append(" OFFSET ").append(skipRows).append(" ROWS FETCH NEXT ").append(takeRows).append(" ROWS ONLY");
//            } else {
//                // Oracle pagination
//                sql = new StringBuilder("SELECT * FROM (SELECT ROWNUM AS RNUM, PAGED.* FROM (")
//                        .append(sql.toString())
//                        .append(") PAGED WHERE ROWNUM <= ").append(skipRows + takeRows)
//                        .append(") WHERE RNUM > ").append(skipRows);
//            }
//        }
//
//        // Create and execute the final query
//        NativeQuery query = session.createNativeQuery(sql.toString());
//        setQueryParameters(query, request);
//
//        List<Object[]> queryResult = query.list();
//        List<LoginIdDTO> response = new ArrayList<>();
//        for (Object[] element : queryResult) {
//            LoginIdDTO record = new LoginIdDTO(element);
//            response.add(record);
//        }
//
//        result.put(totalCount, response);
//        return result;
//    }
//
//    // Helper method to build filter condition
//    private String buildFilterCondition(String field, String operation, String value) {
//        StringBuilder condition = new StringBuilder();
//
//        // Determine the correct table for the field
//        String qualifiedField = qualifyColumnName(field);
//
//        // Check for special SQL characters in the value and escape them
//        value = escapeStringForSql(value);
//
//        switch (operation.toLowerCase()) {
//            case "contains":
//                condition.append(qualifiedField).append(" LIKE '%").append(value).append("%'");
//                break;
//            case "notcontains":
//                condition.append(qualifiedField).append(" NOT LIKE '%").append(value).append("%'");
//                break;
//            case "startswith":
//                condition.append(qualifiedField).append(" LIKE '").append(value).append("%'");
//                break;
//            case "endswith":
//                condition.append(qualifiedField).append(" LIKE '%").append(value).append("'");
//                break;
//            case "=":
//            case "equals":
//                condition.append(qualifiedField).append(" = '").append(value).append("'");
//                break;
//            case "<>":
//            case "!=":
//            case "notequals":
//                condition.append(qualifiedField).append(" <> '").append(value).append("'");
//                break;
//            case ">":
//            case "greaterthan":
//                condition.append(qualifiedField).append(" > '").append(value).append("'");
//                break;
//            case ">=":
//            case "greaterthanorequal":
//                condition.append(qualifiedField).append(" >= '").append(value).append("'");
//                break;
//            case "<":
//            case "lessthan":
//                condition.append(qualifiedField).append(" < '").append(value).append("'");
//                break;
//            case "<=":
//            case "lessthanorequal":
//                condition.append(qualifiedField).append(" <= '").append(value).append("'");
//                break;
//            case "isblank":
//                condition.append("(").append(qualifiedField).append(" IS NULL OR ").append(qualifiedField).append(" = '')");
//                break;
//            case "isnotblank":
//                condition.append("(").append(qualifiedField).append(" IS NOT NULL AND ").append(qualifiedField).append(" <> '')");
//                break;
//            default:
//                logger.warn("Unsupported filter operation: " + operation);
//                return null;
//        }
//
//        return condition.toString();
//    }
//
//    // Helper method to escape string values for SQL to prevent SQL injection
//    private String escapeStringForSql(String value) {
//        if (value == null) {
//            return "";
//        }
//
//        // Replace single quotes with two single quotes (SQL standard escaping)
//        return value.replace("'", "''");
//    }
//
//    // Helper method to fully qualify column names to avoid ambiguity
//    private String qualifyColumnName(String field) {
//        // Add table prefix to known field names to avoid ambiguity
//        switch (field.toLowerCase()) {
//            case "loginid":
//                return "AC_IDS.LOGINID";
//            case "business_unit":
//                return "AC_IDS_BUM.BUSINESS_UNIT";
//            case "firstname":
//                return "AC_IDS.FIRSTNAME";
//            case "lastname":
//                return "AC_IDS.LASTNAME";
//            case "dflt_business_unit":
//                return "AC_IDS.DFLT_BUSINESS_UNIT";
//            case "dept_num":
//                return "AC_IDS_BUM.DEPT_NUM";
//            case "supervisor":
//                return "AC_IDS_BUM.SUPERVISOR";
//            case "insp_stamp_id":
//                return "AC_IDS.INSP_STAMP_ID";
//            case "restrict_customer":
//                return "AC_IDS_BUM.RESTRICT_CUSTOMER";
//            case "customer_name":
//                return "G_CUSTOMER.CUSTOMER_NAME";
//            case "last_logged_in_date":
//                return "AC_IDS.LAST_LOGGED_IN_DATE";
//            case "failed_logins":
//                return "AC_IDS.FAILED_LOGINS";
//            case "chg_pw_next_login":
//                return "AC_IDS.CHG_PW_NEXT_LOGIN";
//            case "part_buyer":
//                return "AC_IDS.PART_BUYER";
//            case "part_planner":
//                return "AC_IDS.PART_PLANNER";
//            case "loginid_alias":
//                return "AC_IDS.LOGINID_ALIAS";
//            case "personnel_id":
//                return "AC_IDS.PERSONNEL_ID";
//            case "work_shift":
//                return "AC_IDS_BUM.WORK_SHIFT";
//            case "show_part_cost":
//                return "AC_IDS_BUM.SHOW_PART_COST";
//            case "print_part_cost":
//                return "AC_IDS_BUM.PRINT_PART_COST";
//            case "r_status":
//                return "AC_IDS.R_STATUS";
//            case "email":
//                return "AC_IDS.EMAIL";
//            case "phone":
//                return "AC_IDS.PHONE";
//            case "last_logon":
//                return "AC_IDS.LAST_LOGON";
//            case "password_date":
//                return "AC_IDS.PASSWORD_DATE";
//            case "expiry_date":
//                return "AC_IDS.EXPIRY_DATE";
//            case "empid":
//                return "TM_PERSONNEL.EMPID";
//            default:
//                // For fields not explicitly listed, default to AC_IDS table as a best guess
//                logger.warn("Unrecognized field in filter: " + field + ". Defaulting to AC_IDS table.");
//                return "AC_IDS." + field;
//        }
//    }
//
//    // Helper method to parse complex filters with AND/OR
//    private String parseComplexFilter(JsonNode filterNode) {
//        if (!filterNode.isArray() || filterNode.size() < 2) {
//            return null;
//        }
//
//        String operator = filterNode.get(0).asText().toLowerCase();
//        StringBuilder result = new StringBuilder("(");
//
//        for (int i = 1; i < filterNode.size(); i++) {
//            JsonNode condition = filterNode.get(i);
//
//            if (i > 1) {
//                result.append(" ").append(operator.toUpperCase()).append(" ");
//            }
//
//            if (condition.isArray() && condition.size() >= 3) {
//                // Simple condition: ["field", "operation", "value"]
//                String field = condition.get(0).asText();
//                String operation = condition.get(1).asText();
//                String value = condition.get(2).asText();
//
//                String filterCondition = buildFilterCondition(field, operation, value);
//                if (!isNullorEmpty(filterCondition)) {
//                    result.append(filterCondition);
//                }
//            }
//            else if (condition.isArray() && condition.size() > 0 &&
//                    (condition.get(0).asText().equals("and") || condition.get(0).asText().equals("or"))) {
//                // Nested condition: ["and"|"or", [...], [...], ...]
//                String nestedCondition = parseComplexFilter(condition);
//                if (!isNullorEmpty(nestedCondition)) {
//                    result.append(nestedCondition);
//                }
//            }
//        }
//
//        result.append(")");
//        return result.toString();
//    }
//
//    // Helper method to set all query parameters
//    private void setQueryParameters(NativeQuery query, LoginIdQueryRequestDTO request) {
//        if (!isNullorEmpty(request.getrStatus())) {
//            query.setParameter("rStatus", request.getrStatus());
//        }
//
//        if (!isNullorEmpty(request.getSecurityGroupId())) {
//            query.setParameter("securityGroupId", request.getSecurityGroupId());
//        }
//
//        if (!isNullorEmpty(request.getAccesToBusinessUnit())) {
//            query.setParameter("accesToBusinessUnit", request.getAccesToBusinessUnit());
//        }
//
//        if (!isNullorEmpty(request.getCountryCodeId())) {
//            query.setParameter("countryCodeId", request.getCountryCodeId());
//        }
//
//        if (!isNullorEmpty(request.getProject())) {
//            query.setParameter("project", request.getProject());
//        }
//
//        if (!isNullorEmpty(request.getSupplier())) {
//            query.setParameter("supplier", request.getSupplier());
//        }
//
//        if (!isNullorEmpty(request.getSiteCode())) {
//            query.setParameter("siteCode", request.getSiteCode());
//        }
//
//        if (!isNullorEmpty(request.getDfltBusinessUnit())) {
//            query.setParameter("dfltBusinessUnit", request.getDfltBusinessUnit());
//        }
//
//        if (!isNullorEmpty(request.getLoginid())) {
//            query.setParameter("loginid", request.getLoginid());
//        }
//
//        if (!isNullorEmpty(request.getFirstname())) {
//            query.setParameter("firstname", request.getFirstname().trim());
//        }
//
//        if (!isNullorEmpty(request.getLastname())) {
//            query.setParameter("lastname", request.getLastname().trim());
//        }
//
//        if (!isNullorEmpty(request.getDepartmentNumber())) {
//            query.setParameter("departmentNumber", request.getDepartmentNumber());
//        }
//
//        if (!isNullorEmpty(request.getSupervisorId())) {
//            query.setParameter("supervisorId", request.getSupervisorId());
//        }
//
//        if (!isNullorEmpty(request.getRestrictAccessToCustomer())) {
//            query.setParameter("restrictAccessToCustomer", request.getRestrictAccessToCustomer());
//        }
//
//        if (!isNullorEmpty(request.getInspStampId())) {
//            query.setParameter("inspStampId", request.getInspStampId());
//        }
//
//        if (!isNullorEmpty(request.getEmail())) {
//            query.setParameter("email", request.getEmail());
//        }
//
//        if (!isNullorEmpty(request.getLoginidAlias())) {
//            query.setParameter("loginidAlias", request.getLoginidAlias());
//        }
//
//        if (request.getLastLoggedInDateFrom() != null) {
//            query.setParameter("lastLoggedInDateFrom", request.getLastLoggedInDateFrom());
//        }
//
//        if (request.getLastLoggedInDateTo() != null) {
//            query.setParameter("lastLoggedInDateTo", request.getLastLoggedInDateTo());
//        }
//
//        if (request.getFailedLogins() != null) {
//            query.setParameter("failedLogins", request.getFailedLogins());
//        }
//
//        if (!isNullorEmpty(request.getPersonnelId())) {
//            query.setParameter("personnelId", request.getPersonnelId());
//        }
//    }
    public List<LoginIdSupplierAccessDTO> getLoginIdSupplierAccess(
            String loginid, String businessUnit, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder();

        sql.append(" SELECT AISR.AC_ID_SUPPLIER_REL_PK, AISR.SUPPLIER_NUMBER, GV.V_NAME, ");
        sql.append(" AISR.SITE_CODE, AISR.IS_DEFAULT, AISR.WHO_MODIFIED, AISR.DATE_MODIFIED ");
        sql.append(" FROM AC_ID_SUPPLIER_REL AISR ");
        sql.append(" LEFT JOIN G_VENDOR GV ON (AISR.SUPPLIER_NUMBER = GV.V_NUMBER) ");
        sql.append(" AND (GV.BUSINESS_UNIT IN (:businessUnitList)) ");
        sql.append(" WHERE AISR.LOGINID = :loginid ");
        sql.append(" AND AISR.BUSINESS_UNIT = :businessUnit");
        sql.append(" ORDER BY AISR.SUPPLIER_NUMBER ASC ");

        Session session = sessionFactory.getCurrentSession();


        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("loginid", loginid);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("businessUnitList", businessUnitList);

        List<Object[]> resultList = query.list();

        List<LoginIdSupplierAccessDTO> result = resultList
                .stream()
                .map(loginIdSupplierSingleResult -> new LoginIdSupplierAccessDTO(loginIdSupplierSingleResult))
                .collect(Collectors.toList());

        return result;

    }

    public LoginIdSupplierAccessDTO saveLoginIdSupplierAccess
            (String loginid, String businessUnit, String supplier, String siteCode, String whoModified, String isDefault) throws Exception {
        boolean isFirst = isFirstSupplierAccess(loginid, businessUnit);

        if (isFirst && (!isDefault.equals(IS_DEFAULT.TRUE))) {
            throw new IllegalStateException("First supplier access must be default");
        }
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(businessUnit);
        String defaultSiteCode =  gBusinessUnit.getDefaultSiteCode();

        AcIdSupplierRel acIdSupplierRel = new AcIdSupplierRel();
        acIdSupplierRel.setLoginid(loginid);
        acIdSupplierRel.setSupplierNumber(supplier);
        acIdSupplierRel.setSiteCode((siteCode == null || siteCode.isEmpty())? ((defaultSiteCode == null || defaultSiteCode.isEmpty()) ? "N/A" : defaultSiteCode) : siteCode);
        acIdSupplierRel.setBusinessUnit(businessUnit);
        acIdSupplierRel.setIsDefault(isDefault);
        acIdSupplierRel.setDateModified(dateUtils.getCurrentUTCDate());
        acIdSupplierRel.setWhoModified(whoModified);
        acIdSupplierRel.setRecordStatus(RECORD_STATUS.ADDED);

        AcIdSupplierRelAudit acIdSupplierRelAudit = new AcIdSupplierRelAudit(acIdSupplierRel);

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(acIdSupplierRel);
            // updateAcIdSupplierAudit(supplier, businessUnit);

            if (!isFirst && isDefault.equals(IS_DEFAULT.TRUE)) {
                clearDefaultSupplierAccess(loginid, businessUnit, whoModified, session);
            }
            session.save(acIdSupplierRelAudit);
            tx.commit();
            session.close();
        } catch (IllegalArgumentException e) {
            tx.rollback();
            session.close();
            Exception exception = new Exception(e);
            throw exception;
        } finally {
            session.close();
        }

        LoginIdSupplierAccessDTO response = new LoginIdSupplierAccessDTO();
        response.setAcIdSupplierRelPk(new BigDecimal(acIdSupplierRel.getaCIdSupplierRelPk()));
        response.setSupplier(acIdSupplierRel.getSupplierNumber());
        response.setSiteCode(acIdSupplierRel.getSiteCode());
        response.setDateModified(acIdSupplierRel.getDateModified());
        response.setWhoModified(acIdSupplierRel.getWhoModified());
        response.setIsDefault(acIdSupplierRel.getIsDefault());

        return response;
    }

    private boolean isFirstSupplierAccess(String loginid, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"loginid", loginid));
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));

        return queryList(AcIdSupplierRel.class, conditions).size() == 0;
    }

    public void deleteLoginIdSupplierAccess(Long acIdSupplierRelPk, String whoModified) throws Exception {
        AcIdSupplierRel acIdSupplierRel = getAcIdSupplierRelByPk(acIdSupplierRelPk);
        AcIdSupplierRelAudit acIdSupplierRelAudit = new AcIdSupplierRelAudit(acIdSupplierRel);

        acIdSupplierRelAudit.setRecordStatus(RECORD_STATUS.REMOVED);
        acIdSupplierRelAudit.setWhoModified(whoModified);
        acIdSupplierRelAudit.setDateModified(dateUtils.getCurrentUTCDate());

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.delete(acIdSupplierRel);
            session.saveOrUpdate(acIdSupplierRelAudit);
            tx.commit();
            session.close();
        } catch (IllegalArgumentException e) {
            tx.rollback();
            session.close();
            Exception exception = new Exception(e);
            throw exception;
        } finally {
            session.close();
        }
    }

    private AcIdSupplierRel getAcIdSupplierRelByPk(Long acIdSupplierRelPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"aCIdSupplierRelPk", acIdSupplierRelPk));
        AcIdSupplierRel acIdSupplierRel =  queryList(AcIdSupplierRel.class, conditions).get(0);
        return acIdSupplierRel;
    }

    public List<LoginIdSupplierAccessHistoryDTO> getLoginIdSupplierAccessHistory
            (String loginid, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder();

        sql.append(" SELECT SRA.DATE_MODIFIED, SRA.WHO_MODIFIED, SRA.SUPPLIER_NUMBER, ");
        sql.append(" GV.V_NAME, SRA.SITE_CODE, SRA.RECORD_STATUS ");
        sql.append(" FROM AC_ID_SUPPLIER_REL_AUDIT SRA, G_VENDOR GV ");
        sql.append(" WHERE (SRA.SUPPLIER_NUMBER = GV.V_NUMBER) ");
        sql.append(" AND (SRA.BUSINESS_UNIT IN (:businessUnitList)) ");
        sql.append(" AND (SRA.LOGINID = :loginid) ");
        sql.append(" ORDER BY SRA.DATE_MODIFIED ");

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("loginid", loginid);
        query.setParameterList("businessUnitList", businessUnitList);

        List<Object[]> resultList = query.list();

        List<LoginIdSupplierAccessHistoryDTO> result = resultList
                .stream()
                .map(loginIdSupplierAccessHistory -> new LoginIdSupplierAccessHistoryDTO(
                        loginIdSupplierAccessHistory
                ))
                .collect(Collectors.toList());

        return result;
    }

    public List<LoginIdSupplierAccessBusinessUnitDTO> getLoginIdSupplierAccessAllBusinessUnits
            (String loginid, List<String> businessUnitList) throws Exception {
        StringBuilder sql = new StringBuilder();

        sql.append(" SELECT REL.BUSINESS_UNIT, BUM.ALLOW_BU_ACCESS, REL.LOGINID, ");
        sql.append(" REL.SUPPLIER_NUMBER, GV.V_NAME, REL.SITE_CODE ");
        sql.append(" FROM AC_ID_SUPPLIER_REL REL, G_VENDOR GV, AC_IDS_BUM BUM ");
        sql.append(" WHERE (REL.SUPPLIER_NUMBER = GV.V_NUMBER) ");
        sql.append(" AND (REL.LOGINID = :loginid) ");
        sql.append(" AND (REL.BUSINESS_UNIT = GV.BUSINESS_UNIT) ");
        sql.append(" AND (BUM.BUSINESS_UNIT = REL.BUSINESS_UNIT) ");
//        sql.append(" AND (BUM.ALLOW_BU_ACCESS = 'T'");
        sql.append(" AND (BUM.LOGINID = :loginid) ");

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("loginid", loginid);
//        query.setParameterList("businessUnitList", businessUnitList);

        List<Object[]> resultList = query.list();

        List<LoginIdSupplierAccessBusinessUnitDTO> result = resultList
                .stream()
                .map(businessUnitRow -> new LoginIdSupplierAccessBusinessUnitDTO(businessUnitRow))
                .collect(Collectors.toList());

        return result;
    }

    private void clearDefaultSupplierAccess
            (String loginid, String businessUnit, String whoModified, Session session) throws Exception {
        AcIdSupplierRel acIdSupplierRel = getDefaultAcIdSupplierRel(loginid, businessUnit, session);
        acIdSupplierRel.setWhoModified(whoModified);
        acIdSupplierRel.setDateModified(dateUtils.getCurrentUTCDate());
        acIdSupplierRel.setRecordStatus(RECORD_STATUS.MODIFIED);
        acIdSupplierRel.setIsDefault(IS_DEFAULT.FALSE);

        AcIdSupplierRelAudit acIdSupplierRelAudit = new AcIdSupplierRelAudit(acIdSupplierRel);

        session.saveOrUpdate(acIdSupplierRel);
        session.saveOrUpdate(acIdSupplierRelAudit);
    }

    private AcIdSupplierRel getDefaultAcIdSupplierRel(String loginid, String businessUnit, Session session) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"loginid", loginid));
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ,"isDefault", IS_DEFAULT.TRUE));
        List<AcIdSupplierRel> response = queryList(AcIdSupplierRel.class, conditions, session);
        if(response != null && response.size() > 0) {
            return response.get(0);
        }
        return  null;
    }

    public void setDefaultLoginIdSupplierAccess
            (String loginid, String businessUnit, Long acIdSupplierRelPk, String whoModified) throws Exception {
        AcIdSupplierRel acIdSupplierRel = getAcIdSupplierRelByPk(acIdSupplierRelPk);
        acIdSupplierRel.setIsDefault(IS_DEFAULT.TRUE);
        acIdSupplierRel.setRecordStatus(RECORD_STATUS.MODIFIED);
        acIdSupplierRel.setWhoModified(whoModified);
        acIdSupplierRel.setDateModified(dateUtils.getCurrentUTCDate());

        AcIdSupplierRelAudit acIdSupplierRelAudit = new AcIdSupplierRelAudit(acIdSupplierRel);

        Session session = sessionFactory.openSession();

        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            clearDefaultSupplierAccess(loginid, businessUnit, whoModified, session);
            session.saveOrUpdate(acIdSupplierRel);
            session.saveOrUpdate(acIdSupplierRelAudit);
            tx.commit();
            session.close();
        } catch (IllegalArgumentException e) {
            tx.rollback();
            session.close();
            Exception exception = new Exception(e);
            throw exception;
        } finally {
            session.close();
        }
    }

    public List<AcIdSupplierRel> getAcidDmSupplierRel(String loginId, String businessUnit, Boolean siteCodeEnabled, Long dmsn) {
        StringBuilder sql = new StringBuilder();

        sql.append(" SELECT AC.* \n");
        sql.append(" FROM AC_ID_SUPPLIER_REL AC \n");
        if (siteCodeEnabled) {
            sql.append(" INNER JOIN G_DM_VENDOR_REL DM ON AC.SUPPLIER_NUMBER = DM.SUPPLIER AND AC.SITE_CODE = DM.SITE_CODE AND AC.BUSINESS_UNIT = DM.BUSINESS_UNIT \n");
        } else {
            sql.append(" INNER JOIN G_DM_VENDOR_REL DM ON AC.SUPPLIER_NUMBER = DM.SUPPLIER AND AC.BUSINESS_UNIT = DM.BUSINESS_UNIT \n");
        }
        sql.append(" WHERE AC.BUSINESS_UNIT = :businessUnit \n");
        sql.append(" AND AC.LOGINID = :loginId \n");
        sql.append(" AND DM.DMSN = :dmsn \n");

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(AcIdSupplierRel.class);

        query.setParameter("businessUnit", businessUnit);
        query.setParameter("loginId", loginId);
        query.setParameter("dmsn", dmsn);
        List<AcIdSupplierRel> acIdSupplierRelList = new java.util.ArrayList<>();
        for(Object obj : query.list()) {
            acIdSupplierRelList.add((AcIdSupplierRel)obj);
        }

        return acIdSupplierRelList;
    }

    public List<AcIdSupplierRel> getAcidDmSupplierRelSupplierDetails(String loginId, String businessUnit, Boolean siteCodeEnabled, Long dmsn) {
        StringBuilder sql = new StringBuilder();

        sql.append(" SELECT AC.SUPPLIER_NUMBER, AC.SITE_CODE \n");
        sql.append(" FROM AC_ID_SUPPLIER_REL AC \n");
        if (siteCodeEnabled) {
            sql.append(" INNER JOIN G_DM_VENDOR_REL DM ON AC.SUPPLIER_NUMBER = DM.SUPPLIER AND AC.SITE_CODE = DM.SITE_CODE AND AC.BUSINESS_UNIT = DM.BUSINESS_UNIT \n");
        } else {
            sql.append(" INNER JOIN G_DM_VENDOR_REL DM ON AC.SUPPLIER_NUMBER = DM.SUPPLIER AND AC.BUSINESS_UNIT = DM.BUSINESS_UNIT \n");
        }
        sql.append(" WHERE AC.BUSINESS_UNIT = :businessUnit \n");
        sql.append(" AND AC.LOGINID = :loginId \n");
        sql.append(" AND DM.DMSN = :dmsn \n");

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("businessUnit", businessUnit);
        query.setParameter("loginId", loginId);
        query.setParameter("dmsn", dmsn);
        List<AcIdSupplierRel> acIdSupplierRelList = new java.util.ArrayList<>();
        List<Object[]> records = query.list();
        if(records != null && records.size() > 0){
            for(Object[] obj : records) {
                AcIdSupplierRel acIdSupplierRel = new AcIdSupplierRel();
                acIdSupplierRel.setSupplierNumber((String) obj[0]);
                acIdSupplierRel.setSiteCode((String) obj[1]);
                acIdSupplierRelList.add(acIdSupplierRel);
            }
        }


        return acIdSupplierRelList;
    }

    public List<SecurityGroupAllBusinessUnitsDTO> getLoginIdSecurityGroupListAllBusinessUnitsData(String loginid){
        StringBuilder sql = new StringBuilder();

        sql.append(" SELECT REL.BUSINESS_UNIT, BUM.ALLOW_BU_ACCESS, REL.SECURITY_GROUP, AC.SECURITY_DESC ");
        sql.append(" FROM AC_ID_SECGRP_REL REL, AC_SECURITY_GROUP AC, AC_IDS_BUM BUM ");
        sql.append(" WHERE REL.SECURITY_GROUP = AC.SECURITY_GROUP ");
        sql.append(" AND REL.LOGINID = :LOGINID ");
        sql.append(" AND REL.BUSINESS_UNIT = AC.BUSINESS_UNIT ");
        sql.append(" AND BUM.BUSINESS_UNIT = REL.BUSINESS_UNIT ");
        sql.append(" AND BUM.LOGINID = :LOGINID ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("LOGINID", loginid);
        List<SecurityGroupAllBusinessUnitsDTO> allBusinessUnits = new ArrayList<SecurityGroupAllBusinessUnitsDTO>();

        List<Object[]> resultList = query.list();
        for(Object[] element: resultList) {
            SecurityGroupAllBusinessUnitsDTO record = new SecurityGroupAllBusinessUnitsDTO(element);
            allBusinessUnits.add(record);
        }
        return allBusinessUnits;
    }

    public List<SecurityGroupAuditTrailDTO> getLoginIdSecurityGroupListAuditTrailData(String loginid, String businessUnit){
        StringBuilder sql = new StringBuilder();

        sql.append(" SELECT a.WHO_MODIFIED, a.DATE_MODIFIED, a.SECURITY_GROUP, s.SECURITY_DESC, a.ALLOW_MAINTAIN_PUBLIC_GRIDS, a.RECORD_STATUS ");
        sql.append(" FROM AC_ID_SECGRP_REL_AUDIT a, AC_SECURITY_GROUP s ");
        sql.append(" WHERE a.SECURITY_GROUP = s.SECURITY_GROUP ");
        sql.append(" AND a.BUSINESS_UNIT = s.BUSINESS_UNIT ");
        sql.append(" AND a.BUSINESS_UNIT = :BUSINESS_UNIT ");
        sql.append(" AND a.LOGINID = :LOGINID ");
        sql.append(" ORDER BY a.DATE_MODIFIED ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("LOGINID", loginid);
        query.setParameter("BUSINESS_UNIT", businessUnit);

        List<SecurityGroupAuditTrailDTO> auditTrail = new ArrayList<SecurityGroupAuditTrailDTO>();

        List<Object[]> resultList = query.list();
        for(Object[] element: resultList) {
            SecurityGroupAuditTrailDTO record = new SecurityGroupAuditTrailDTO(element);
            auditTrail.add(record);
        }
        return auditTrail;
    }

    public List<LoginIdSecurityGroupDTO> getLoginIdSecurityGroupListData(String loginid, String businessUnit){
        StringBuilder sql = new StringBuilder();

        sql.append(" SELECT a.WHO_MODIFIED, a.DATE_MODIFIED, a.SECURITY_GROUP, s.SECURITY_DESC, a.ALLOW_MAINTAIN_PUBLIC_GRIDS, a.AC_ID_SECGRP_REL_PK, a.BUSINESS_UNIT, a.LOGINID, s.AC_SECURITY_GROUP_PK, a.PRIMARY_SEC_GROUP ");
        sql.append(" FROM AC_ID_SECGRP_REL a, AC_SECURITY_GROUP s ");
        sql.append(" WHERE a.SECURITY_GROUP = s.SECURITY_GROUP ");
        sql.append(" AND a.BUSINESS_UNIT = s.BUSINESS_UNIT ");
        sql.append(" AND a.BUSINESS_UNIT = :BUSINESS_UNIT ");
        sql.append(" AND a.LOGINID = :LOGINID ");
        sql.append(" ORDER BY a.DATE_MODIFIED ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("LOGINID", loginid);
        query.setParameter("BUSINESS_UNIT", businessUnit);

        List<LoginIdSecurityGroupDTO> securityGroupList = new ArrayList<LoginIdSecurityGroupDTO>();

        List<Object[]> resultList = query.list();
        for(Object[] element: resultList) {
            LoginIdSecurityGroupDTO record = new LoginIdSecurityGroupDTO(element);
            securityGroupList.add(record);
        }
        return securityGroupList;
    }

    public SaveLoginIdSecurityGroupListResponseDTO saveLoginIdSecurityGroupListData(SaveLoginIdSecurityGroupRequest request) {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        SaveLoginIdSecurityGroupListResponseDTO response = new SaveLoginIdSecurityGroupListResponseDTO();
        try {
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);

            List<SaveLoginIdSecurityGroupDTO> responseInsertedSecurityGroups = new ArrayList<SaveLoginIdSecurityGroupDTO>();
            List<SaveLoginIdSecurityGroupDTO> responseUpdatedSecurityGroups = new ArrayList<SaveLoginIdSecurityGroupDTO>();

            List<AcIdSecgrpRel> deletedSecurityGroups = request.getDeletedSecurityGroups();
            for(AcIdSecgrpRel group : deletedSecurityGroups){
                AcIdSecgrpRelAudit audit = new AcIdSecgrpRelAudit();
                PropertyHelper.copyProperties(group, audit, PropertyHelper.getNullPropertyNames(group));
                audit.setAcIdSecgrpRelAuditPk(0);
                audit.setRecordStatus("REMOVED");
                session.delete(group);
                session.save(audit);
            }

            List<AcIdSecgrpRel> insertedSecurityGroups = request.getInsertedSecurityGroups();
            for(AcIdSecgrpRel group : insertedSecurityGroups){
                if(!isNullorEmpty(group.getLoginid())) {
                    AcIdSecgrpRelAudit audit = new AcIdSecgrpRelAudit();
                    SaveLoginIdSecurityGroupDTO responseGroup = new SaveLoginIdSecurityGroupDTO();
                    PropertyHelper.copyProperties(group, audit, PropertyHelper.getNullPropertyNames(group));
                    group.setAcIdSecgrpRelPk(0);
                    audit.setAcIdSecgrpRelAuditPk(0);
                    audit.setRecordStatus("ADDED");
                    group.setRecordStatus("ADDED");
                    session.save(group);
                    session.save(audit);
                    responseGroup.setAcIdSecgrpRelPk(group.getAcIdSecgrpRelPk() + 1);
                    responseGroup.setDateModified(group.getDateModified());
                    responseGroup.setWhoModified(group.getWhoModified());
                    responseInsertedSecurityGroups.add(responseGroup);
                }
            }

            List<AcIdSecgrpRel> updatedSecurityGroups = request.getUpdatedSecurityGroups();
            for(AcIdSecgrpRel group : updatedSecurityGroups){
                AcIdSecgrpRelAudit audit = new AcIdSecgrpRelAudit();
                SaveLoginIdSecurityGroupDTO responseGroup = new SaveLoginIdSecurityGroupDTO();
                PropertyHelper.copyProperties(group, audit, PropertyHelper.getNullPropertyNames(group));
                audit.setAcIdSecgrpRelAuditPk(0);
                audit.setRecordStatus("MODIFIED");
                group.setRecordStatus("MODIFIED");
                session.update(group);
                session.save(audit);
                responseGroup.setAcIdSecgrpRelPk(group.getAcIdSecgrpRelPk());
                responseGroup.setDateModified(group.getDateModified());
                responseGroup.setWhoModified(group.getWhoModified());
                responseUpdatedSecurityGroups.add(responseGroup);
            }

            transaction.commit();
            session.close();
            response.setInsertedSecurityGroups(responseInsertedSecurityGroups);
            response.setUpdatedSecurityGroups(responseUpdatedSecurityGroups);
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }

            session.close();
            throw e;
        }
        return response;
    }

    public boolean saveLoginIdSecurityGroupData(AcIdSecgrpRel request) {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        boolean response = false;
        transaction = session.beginTransaction();
        try {
            transaction.setTimeout(1000);

            AcIdSecgrpRelAudit audit = new AcIdSecgrpRelAudit();
            PropertyHelper.copyProperties(request, audit, PropertyHelper.getNullPropertyNames(request));
            session.save(request);
            session.save(audit);
            response = true;
            transaction.commit();
            session.close();
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }
            response = false;
            session.close();
            throw e;
        }
        return response;
    }

    public List<LoginIdExportLicenseDTO> getLoginIdExportLicenseList(String loginid, String businessUnit, String masterBusinessUnit) {
        StringBuilder sql = new StringBuilder();

        sql.append(" SELECT EXPORT_LICENSE, EXPORT_LICENSE_DESC, BUSINESS_UNIT ");
        sql.append(" FROM AC_EXPORT_LICENSE ");
        sql.append(" WHERE BUSINESS_UNIT IN (:businessUnit, :masterBusinessUnit) ");
        sql.append(" AND R_STATUS = :rstatus ");
        sql.append(" AND (EXPORT_DATE_VALID IS NULL OR EXPORT_DATE_VALID >= :datevalid) ");
        sql.append(" AND (ELSN IN (SELECT ELSN FROM AC_EXPORT_LICENSE_DETAIL " );
        sql.append(" WHERE ((LOGINID = :loginid) OR (COUNTRY_CODE IN (SELECT " );
        sql.append(" COUNTRY_CODE FROM AC_ID_COUNTRY_CODE_REL WHERE LOGINID = :loginid))) ");
        sql.append(" AND BUSINESS_UNIT IN (:businessUnit, :masterBusinessUnit)))");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("loginid", loginid);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("masterBusinessUnit", masterBusinessUnit);
        query.setParameter("rstatus", "A");

        Calendar calendar = Calendar.getInstance(); // this would default to now
        query.setParameter("datevalid", calendar.getTime());

        List<Object[]> resultList = query.list();

        List<LoginIdExportLicenseDTO> result = resultList
                .stream()
                .map(loginIdExportLicenseSingleResult -> new LoginIdExportLicenseDTO(loginIdExportLicenseSingleResult))
                .collect(Collectors.toList());

        return result;

    }

    public AcIds getLoginId(String loginid) {
        Session session = sessionFactory.getCurrentSession();
        return getLoginId(session, loginid);
    }

    public AcIds getLoginId(Session session, String loginid) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"loginid", loginid));
        AcIds acIds =  querySingle(session, AcIds.class, conditions);
        return acIds;
    }

    public List<AcIds> getLoginIdRecords(List<String> loginids) {
        Session session = sessionFactory.getCurrentSession();
        return getLoginIdRecords(session, loginids);
    }

    public List<AcIds> getLoginIdRecords(Session session, List<String> ids) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<AcIds> criteria = builder.createQuery(AcIds.class);
        Root<AcIds> root = criteria.from(AcIds.class);
        final List<Predicate> predicates = new ArrayList<>(1);
        predicates.add(builder.in(root.get("loginid")).value(ids));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<AcIds> response = session.createQuery(criteria).getResultList();
        return response;
    }

    public AcIds getLoginId(String loginid, String loginidAlias) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<GroupQueryCondition> groupQueryConditionsList = new ArrayList<>();
        QueryCondition rest1= null;
        QueryCondition rest2= null;

        if (loginid != null && loginid.trim().length() > 0) {
            rest1 =  new QueryCondition(ConditionType.EQ,"loginid", loginid);
        }
        if (loginidAlias != null && loginidAlias.trim().length() > 0) {
            rest2 =   new QueryCondition(ConditionType.EQ,"loginidAlias", loginidAlias);
        }
        if (rest1 != null && rest2 != null) {
            List<QueryCondition> conditionList = new ArrayList<>();
            conditionList.add(rest1);
            conditionList.add(rest2);
            GroupQueryCondition groupQueryCondition = new GroupQueryCondition(GroupCondtionOperationType.OR,conditionList);
            groupQueryConditionsList.add(groupQueryCondition);
        } else if (rest1 != null) {

            conditions.add( rest1);
        } else if (rest2 != null) {

            conditions.add( rest2);
        }

        AcIds acIds = querySingle(AcIds.class, conditions, groupQueryConditionsList);
        return acIds;
    }

    public List<GCountryCode> getCountryCodeByLoginId(String loginid) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT GCC.COUNTRY_CODE, GCC.COUNTRY_NAME, GCC.G_COUNTRY_CODE_PK FROM  G_COUNTRY_CODE GCC, AC_ID_COUNTRY_CODE_REL REL")
                .append(" WHERE (GCC.COUNTRY_CODE = REL.COUNTRY_CODE) and (REL.LOGINID =  :loginid )");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("loginid", loginid);
        List<Object[]> queryResult = query.list();
        List<GCountryCode> response = new ArrayList();

        for(Object[] element : queryResult) {
            GCountryCode gCountryCode = new GCountryCode();
            gCountryCode.setCountryCode((String)element[0]);
            gCountryCode.setCountryName((String)element[1]);
            gCountryCode.setGCountryCodePk(((Number)element[2]).longValue());
            response.add(gCountryCode);
        }

        return response;
    }

    public AcIdsBum getAcIdsBumByLoginIdAndBusinessUnit(String loginid, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getAcIdsBumByLoginIdAndBusinessUnit(session, loginid, businessUnit);
    }

    public AcIdsBum getAcIdsBumByLoginIdAndBusinessUnit(Session session, String loginid, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN,"loginid", loginid));
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnit));
        AcIdsBum acIdsBum = querySingle(session, AcIdsBum.class, conditions);
        conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN,"loginid", loginid, "acIdsBumExtId"));
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnit, "acIdsBumExtId"));
        AcIdsBumExt acIdsBumExt = querySingle(session, AcIdsBumExt.class, conditions);

        if (acIdsBumExt!= null) {
            acIdsBum.setMdAccess(acIdsBumExt.getMdAccess());
            acIdsBum.setTcmAccess(acIdsBumExt.getTcmAccess());
            acIdsBum.setApqAccess(acIdsBumExt.getApqAccess());
            acIdsBum.setRskAccess(acIdsBumExt.getRskAccess());
            acIdsBum.setFmeAccess(acIdsBumExt.getFmeAccess());
            acIdsBum.setCmAccess(acIdsBumExt.getCmAccess());
            acIdsBum.setDmViewerOnly(acIdsBumExt.getDmViewerOnly());
            acIdsBum.setProgramCodeAccess(acIdsBumExt.getProgramCodeAccess());
        }

        return acIdsBum;
    }

    public boolean saveOrUpdateLoginId(AcIds acIds, boolean isNew) {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        boolean isSuccess = false;
        try {
            transaction = session.beginTransaction();
            transaction.setTimeout( 1000 );

            saveOrUpdateLoginId(acIds, isNew, session);

            transaction.commit();
            session.close();
            isSuccess = true;
        } catch ( Exception e ) {
            if ( transaction != null ) {
                transaction.rollback();
            }

            session.close();
            isSuccess = false;
            throw e;
        }

        return isSuccess;
    }

    public boolean saveOrUpdateLoginId(AcIds acIds, boolean isNew, Session session) {
        if ( isNew ) {
            session.save( acIds );
        } else {
            session.update( acIds );
        }

        AcIdsAudit acIdsAudit = new AcIdsAudit();
        PropertyHelper.copyProperties(acIds, acIdsAudit, PropertyHelper.getNullPropertyNames(acIds));
        acIdsAudit.setAcIdsAuditPk(0);
        session.save(acIdsAudit);

        if(acIds.getRStatus().equals("I")){
            this.deleteLoginIdApprGrpRelatedInfo(session, acIds.getLoginid());
        }
        return true;
    }

    private void deleteLoginIdApprGrpRelatedInfo(Session session, String loginId){
        StringBuilder sql = new StringBuilder();
        sql.append(" DELETE FROM G_APPR_GROUPS_TO_LOGIN_REL WHERE LOGINID = :loginId");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("loginId", loginId);
        query.executeUpdate();
    }

    public void saveLoginIdWithSecurityGroups(AcIds acIds, List<AcIdSecgrpRel> securityGroups) throws Exception {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        try {
            transaction = session.beginTransaction();
            transaction.setTimeout( 1000 );

            saveLoginIdWithSecurityGroups(acIds, securityGroups, session);

            transaction.commit();
            session.close();
        } catch ( Exception e ) {
            if ( transaction != null ) {
                transaction.rollback();
            }

            session.close();
            throw e;
        }
    }

    public void saveLoginIdWithSecurityGroups(AcIds acIds, List<AcIdSecgrpRel> securityGroups, Session session) throws Exception {
        AcIdsAudit acIdsAudit = new AcIdsAudit();
        PropertyHelper.copyProperties(acIds, acIdsAudit, PropertyHelper.getNullPropertyNames(acIds));
        acIdsAudit.setAcIdsAuditPk(0);

        session.save( acIds );
        session.save(acIdsAudit);
        saveLoginIdSecurityGroups(securityGroups, session);
    }

    public void saveLoginIdSecurityGroups(List<AcIdSecgrpRel> securityGroups, Session session) {
        if (securityGroups == null || securityGroups.size() == 0) {
            throw new IllegalArgumentException();
        }

        for(AcIdSecgrpRel group : securityGroups){
            AcIdSecgrpRelAudit audit = new AcIdSecgrpRelAudit();
            PropertyHelper.copyProperties(group, audit, PropertyHelper.getNullPropertyNames(group));
            group.setAcIdSecgrpRelPk(0);
            audit.setAcIdSecgrpRelAuditPk(0);
            audit.setRecordStatus("ADDED");
            group.setRecordStatus("ADDED");
            session.save(group);
            session.save(audit);
        }
    }

    public boolean saveOrUpdateAcIdsBum(AcIdsBum acIdsBum, boolean isNew) throws Exception {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        boolean isSuccess = false;
        try {
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);

            saveOrUpdateAcIdsBum(acIdsBum, isNew, session);

            transaction.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }

            session.close();
            isSuccess = false;
            throw e;
        }

        return isSuccess;
    }

    public boolean saveOrUpdateAcIdsBum(AcIdsBum acIdsBum, boolean isNew, Session session) throws Exception {
        if (isNew) {
            session.save(acIdsBum);
        } else {
            session.update(acIdsBum);
        }
        saveOrUpdateAcIdsBumExtTable(session, acIdsBum);

        AcIdsBumAudit acIdsBumAudit = new AcIdsBumAudit();
        PropertyHelper.copyProperties(acIdsBum, acIdsBumAudit, PropertyHelper.getNullPropertyNames(acIdsBum));
        acIdsBumAudit.setAcIdsBumAuditPk(0);
        session.save(acIdsBumAudit);
        saveAcIdsBumAuditExtTable(session, acIdsBumAudit);

        return true;
    }

    public void saveOrUpdateAcIdsBumExtTable(Session session, AcIdsBum login) throws Exception {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"loginid", login.getLoginid(), "acIdsBumExtId"));
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", login.getBusinessUnit(), "acIdsBumExtId"));
        AcIdsBumExt acIdsBumExt = querySingle(session, AcIdsBumExt.class, conditions);
        if (acIdsBumExt != null) {
            acIdsBumExt.setMdAccess(login.getMdAccess());
            acIdsBumExt.setTcmAccess(login.getTcmAccess());
            acIdsBumExt.setApqAccess(login.getApqAccess());
            acIdsBumExt.setRskAccess(login.getRskAccess());
            acIdsBumExt.setFmeAccess(login.getFmeAccess());
            acIdsBumExt.setCmAccess(login.getCmAccess());
            acIdsBumExt.setDmViewerOnly(login.getDmViewerOnly());
            acIdsBumExt.setProgramCodeAccess(login.getProgramCodeAccess() == null ? "D" : login.getProgramCodeAccess());
            session.update(acIdsBumExt);
        } else {
            acIdsBumExt = new AcIdsBumExt();
            acIdsBumExt.setLoginid(login.getLoginid());
            acIdsBumExt.setBusinessUnit(login.getBusinessUnit());
            acIdsBumExt.setMdAccess(login.getMdAccess());
            acIdsBumExt.setTcmAccess(login.getTcmAccess());
            acIdsBumExt.setApqAccess(login.getApqAccess());
            acIdsBumExt.setRskAccess(login.getRskAccess());
            acIdsBumExt.setFmeAccess(login.getFmeAccess());
            acIdsBumExt.setCmAccess(login.getCmAccess());
            acIdsBumExt.setDmViewerOnly(login.getDmViewerOnly());
            acIdsBumExt.setProgramCodeAccess(login.getProgramCodeAccess() == null ? "D" : login.getProgramCodeAccess());
            session.save(acIdsBumExt);
        }
    }

    private void saveAcIdsBumAuditExtTable(Session session, AcIdsBumAudit acIdsBumAudit) {
        AcIdsBumAuditExt bumAuditExt = new AcIdsBumAuditExt();
        bumAuditExt.setLoginid(acIdsBumAudit.getLoginid());
        bumAuditExt.setBusinessUnit(acIdsBumAudit.getBusinessUnit());
        bumAuditExt.setMdAccess(acIdsBumAudit.getMdAccess());
        bumAuditExt.setTcmAccess(acIdsBumAudit.getTcmAccess());
        bumAuditExt.setApqAccess(acIdsBumAudit.getApqAccess());
        bumAuditExt.setRskAccess(acIdsBumAudit.getRskAccess());
        bumAuditExt.setFmeAccess(acIdsBumAudit.getFmeAccess());
        bumAuditExt.setCmAccess(acIdsBumAudit.getCmAccess());
        bumAuditExt.setDmViewerOnly(acIdsBumAudit.getDmViewerOnly());
        bumAuditExt.setRevision(acIdsBumAudit.getRevision());
        bumAuditExt.setProgramCodeAccess(!isNullorEmpty(acIdsBumAudit.getProgramCodeAccess()) ?
                acIdsBumAudit.getProgramCodeAccess(): "D");
        session.save(bumAuditExt);
    }

    public boolean massUpdateAcIdsBum(LoginIdMassUpdateRequestDTO request, String revisedBy) throws Exception {
        boolean isSuccess = false;
        Session session = sessionFactory.openSession();
        Transaction transaction = null;
        try {

            List<AcIdsBum> selectedLogins = request.getSelectedLoginids();
            for (AcIdsBum login : selectedLogins) {
                transaction = session.beginTransaction();
                AcIdsBum acIdsBum = getAcIdsBumByLoginIdAndBusinessUnit(login.getLoginid(), login.getBusinessUnit());
                if(request.getDepartmentNumber() != null) {
                    acIdsBum.setDeptNum(request.getDepartmentNumber());
                }
                if(request.getSupervisor() != null) {
                    acIdsBum.setSupervisor(request.getSupervisor());
                }
                acIdsBum.setShowPartCost(request.getWhenViewingScreen());
                acIdsBum.setPrintPartCost(request.getWhenPrintingReport());

                acIdsBum.setDateRevised(dateUtils.getCurrentUTCDate());
                acIdsBum.setRevisedBy(revisedBy);
                acIdsBum.setRevision(acIdsBum.getRevision() + 1);
                AcIdsBumAudit acIdsBumAudit = new AcIdsBumAudit();
                PropertyHelper.copyProperties(acIdsBum, acIdsBumAudit, PropertyHelper.getNullPropertyNames(acIdsBum));
                acIdsBumAudit.setAcIdsBumAuditPk(0);

                session.update(acIdsBum);
                session.save(acIdsBumAudit);
                if(acIdsBum.getMdAccess() != null || acIdsBum.getTcmAccess() != null || acIdsBum.getApqAccess() != null
                        || acIdsBum.getFmeAccess() != null || acIdsBum.getCmAccess() != null || acIdsBum.getProgramCodeAccess() != null) {
                    saveOrUpdateAcIdsBumExtTable(session, acIdsBum);
                    saveAcIdsBumAuditExtTable(session, acIdsBumAudit);
                }
                transaction.commit();
                transaction = null;
            }

            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }

        return isSuccess;
    }

    public boolean addOrDeleteAcIdCountryCode(AcIdCountryCodeRel countryCode, boolean added) {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        boolean isSuccess = false;
        try {
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);

            addOrDeleteAcIdCountryCode(countryCode, added, session);

            transaction.commit();
            session.close();
            isSuccess = true;
        } catch ( Exception e ) {
            if ( transaction != null ) {
                transaction.rollback();
            }

            session.close();
            isSuccess = false;
            throw e;
        }

        return isSuccess;
    }

    public boolean addOrDeleteAcIdCountryCode(AcIdCountryCodeRel countryCode, boolean added, Session session) {
        if (added) {
            session.save(countryCode);
        } else {
            session.delete(countryCode);
        }

        AcIdCountryCodeRelAudit countryCodeAudit = new AcIdCountryCodeRelAudit();
        PropertyHelper.copyProperties(countryCode, countryCodeAudit, PropertyHelper.getNullPropertyNames(countryCode));
        countryCodeAudit.setAcIdCntryCodeRelAuditPk(0);
        session.save(countryCodeAudit);

        return true;
    }

    public AcIdCountryCodeRel getAcIdCountryCodeRelByLoginIdAndCountryCode(String loginid, String countryCode, Session session) {
        if (session == null) {
            session = sessionFactory.getCurrentSession();
        }
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"loginid", loginid));
        conditions.add(new QueryCondition(ConditionType.EQ,"countryCode", countryCode));
        AcIdCountryCodeRel acIdCountryCode = querySingle(session, AcIdCountryCodeRel.class, conditions);
        return acIdCountryCode;
    }

    public List<AcIdCountryCodeRelAuditDTO> getAcIdCountryCodeRelAuditByLoginId(String loginid) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT AC_ID_COUNTRY_CODE_REL_AUDIT.LOGINID, AC_ID_COUNTRY_CODE_REL_AUDIT.COUNTRY_CODE, AC_ID_COUNTRY_CODE_REL_AUDIT.DATE_MODIFIED, ")
                .append(" AC_ID_COUNTRY_CODE_REL_AUDIT.WHO_MODIFIED, AC_ID_COUNTRY_CODE_REL_AUDIT.RECORD_STATUS, AC_ID_COUNTRY_CODE_REL_AUDIT.AC_ID_CNTRY_CODE_REL_AUDIT_PK, ")
                .append(" G_COUNTRY_CODE.COUNTRY_NAME FROM AC_ID_COUNTRY_CODE_REL_AUDIT LEFT JOIN G_COUNTRY_CODE")
                .append(" ON (AC_ID_COUNTRY_CODE_REL_AUDIT.COUNTRY_CODE = G_COUNTRY_CODE.COUNTRY_CODE)")
                .append(" WHERE (AC_ID_COUNTRY_CODE_REL_AUDIT.LOGINID = :loginid)")
                .append(" ORDER BY AC_ID_COUNTRY_CODE_REL_AUDIT.DATE_MODIFIED, AC_ID_COUNTRY_CODE_REL_AUDIT.COUNTRY_CODE");
        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("loginid", loginid);

        List<Object[]> queryResult = query.list();
        List<AcIdCountryCodeRelAuditDTO> response = new ArrayList();
        for(Object[] element: queryResult) {
            AcIdCountryCodeRelAuditDTO record = new AcIdCountryCodeRelAuditDTO(element);
            response.add(record);
        }

        return response;
    }

    public List<AcIdsDTO> getLoginIdAuditByLoginId(String loginid) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"loginid", loginid));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_DESC, "revision"));
        List<AcIdsAudit> acIdsAuditList = queryList(AcIdsAudit.class, conditions, orderConditions);
        List<AcIdsDTO> response = new ArrayList();
        for(AcIdsAudit acIdsAudit: acIdsAuditList) {
            AcIdsDTO acIdsDTO = new AcIdsDTO();
            PropertyHelper.copyProperties(acIdsAudit, acIdsDTO, PropertyHelper.getNullPropertyNames(acIdsAudit));
            response.add(acIdsDTO);
        }
        return response;
    }

    public AcPersonnelTitle getPersonnelTitle(String personnelTitle, List<String> businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"personnelTitle", personnelTitle));
        conditions.add(new QueryCondition(ConditionType.EQ,"RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnit));

        AcPersonnelTitle acPersonnelTitle = querySingle(AcPersonnelTitle.class, conditions);
        return acPersonnelTitle;
    }

    public List<AcPersonnelTitle> getPersonnelTitles(String personnelTitle, String personnelTitleDesc, String rStatus, List<String> businessUnitList) {

        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnitList));
        if(!isNullorEmpty(personnelTitle)) {
            if(personnelTitle.contains("%") || personnelTitle.contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE,"personnelTitle", personnelTitle));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ,"personnelTitle", personnelTitle));
            }
        }

        if(!isNullorEmpty(personnelTitleDesc)) {
            if(personnelTitleDesc.contains("%") || personnelTitleDesc.contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE,"personnelTitleDesc", personnelTitleDesc));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ,"personnelTitleDesc", personnelTitleDesc));
            }
        }

        if(!isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ,"RStatus", rStatus));
        }
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "personnelTitle"));
        List<AcPersonnelTitle> acPersonnelTitle = queryList(AcPersonnelTitle.class, conditions, orderConditions);
        return acPersonnelTitle;
    }

    public GDepartments getDepartmentByDepartmentNumber(String deptNumber,  List<String> businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"deptNumber", deptNumber));
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnit));
        GDepartments gDepartments = querySingle(GDepartments.class, conditions);
        return gDepartments;
    }

    public TmWorkShift getTmWorkShift(String workShift, List<String> businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"workShift", workShift));
        conditions.add(new QueryCondition(ConditionType.EQ,"RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnit));
        TmWorkShift tmWorkShift = querySingle(TmWorkShift.class, conditions);
        return tmWorkShift;
    }

    public List<TmWorkShift> getTmWorkShifts(String workShift, String workShiftDesc, String rStatus, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnitList));
        if(!isNullorEmpty(workShift)) {
            if(workShift.contains("%") || workShift.contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE,"workShift", workShift));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ,"workShift", workShift));
            }
        }

        if(!isNullorEmpty(workShiftDesc)) {
            if(workShiftDesc.contains("%") || workShiftDesc.contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE,"workShiftDesc", workShiftDesc));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ,"workShiftDesc", workShiftDesc));
            }
        }

        if(!isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ,"RStatus", rStatus));
        }

        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "workShift"));

        List<TmWorkShift> tmWorkShifts = queryList(TmWorkShift.class, conditions, orderConditions);
        return tmWorkShifts;
    }

    public List<AcExportClassification> getExportClassifications(String exportClassification, String exportClassificationDesc, String rStatus, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnitList, "acExportClassificationId"));
        if(!isNullorEmpty(exportClassification)) {
            if(exportClassification.contains("%") || exportClassification.contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE,"exportClassification", exportClassification, "acExportClassificationId"));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ,"exportClassification", exportClassification, "acExportClassificationId"));
            }
        }

        if(!isNullorEmpty(exportClassificationDesc)) {
            if(exportClassificationDesc.contains("%") || exportClassificationDesc.contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE,"exportClassificationDesc", exportClassificationDesc));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ,"exportClassificationDesc", exportClassificationDesc));
            }
        }

        if(!isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ,"RStatus", rStatus));
        }
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "exportClassification", "acExportClassificationId"));
        List<AcExportClassification> exportClassifications =  queryList(AcExportClassification.class, conditions, orderConditions);
        return exportClassifications;
    }

    public AcExportClassification saveOrUpdateExportClassificationRecord(AcExportClassification record, boolean isNew) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if(isNew){
                session.save(record);
            } else {
                session.update(record);
            }
            tx.commit();
            session.close();
        } catch (Exception e) {
            if ( tx != null ) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return record;
    }

    public List<AcIdsBumAudit> getCurrentBusinessUnitAuditTrail(String loginid, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"loginid", loginid));
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_DESC, "revision"));
        List<AcIdsBumAudit> response = queryList(AcIdsBumAudit.class, conditions, orderConditions);
        //TODO: We need to do audit trail by AuditTrailService
        for(AcIdsBumAudit acIdsBumAudit : response) {
             conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ,"loginid", loginid, "acIdsBumAuditExtId"));
            conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", acIdsBumAudit.getBusinessUnit(), "acIdsBumAuditExtId"));
            conditions.add(new QueryCondition(ConditionType.EQ,"revision", acIdsBumAudit.getRevision(), "acIdsBumAuditExtId"));
            AcIdsBumAuditExt acIdsBumAuditExt =  querySingle(AcIdsBumAuditExt.class, conditions);
            if(acIdsBumAuditExt != null) {
                acIdsBumAudit.setMdAccess(acIdsBumAuditExt.getMdAccess());
                acIdsBumAudit.setTcmAccess(acIdsBumAuditExt.getTcmAccess());
                acIdsBumAudit.setApqAccess(acIdsBumAuditExt.getApqAccess());
                acIdsBumAudit.setFmeAccess(acIdsBumAuditExt.getFmeAccess());
                acIdsBumAudit.setCmAccess(acIdsBumAuditExt.getCmAccess());
                acIdsBumAudit.setProgramCodeAccess(acIdsBumAuditExt.getProgramCodeAccess());
            }
        }
        return response;
    }

    public List<ProjectAccessLoginIdDTO> getLoginIdProjectAccess
            (String loginid, String businessUnit, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder();

        sql.append(" SELECT P.G_PROJECT_ID_REL_PK, P.PROJECT, C.CONTRACT, ");
        sql.append(" P.WHO_MODIFIED, P.DATE_MODIFIED, C.PRIORITY_RATING, C.R_STATUS ");
        sql.append(" FROM G_PROJECT_ID_REL P ");
        sql.append(" LEFT JOIN G_PROJECT C ON (P.PROJECT = C.PROJECT) ");
        sql.append(" AND (C.BUSINESS_UNIT IN (:businessUnitList)) ");
        sql.append(" WHERE P.LOGINID = :loginid ");
        sql.append(" AND P.BUSINESS_UNIT = :businessUnit");
        sql.append(" ORDER BY P.PROJECT ASC ");

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("loginid", loginid);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("businessUnitList", businessUnitList);

        List<Object[]> resultList = query.list();

        List<ProjectAccessLoginIdDTO> result = resultList
                .stream()
                .map(row -> new ProjectAccessLoginIdDTO(row))
                .collect(Collectors.toList());

        return result;
    }

    public List<GProjectIdRelAudit> getLoginIdProjectAccessHistory(String loginid, String businessUnit, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder();

        sql.append(" SELECT P.G_PROJECT_ID_REL_AUDIT_PK, P.PROJECT, C.CONTRACT, ");
        sql.append(" P.WHO_MODIFIED, P.DATE_MODIFIED, C.PRIORITY_RATING, P.RECORD_STATUS ");
        sql.append(" FROM G_PROJECT_ID_REL_AUDIT P ");
        sql.append(" LEFT JOIN G_PROJECT C ON (P.PROJECT = C.PROJECT) ");
        sql.append(" AND (C.BUSINESS_UNIT IN (:businessUnitList)) ");
        sql.append(" WHERE P.LOGINID = :loginid ");
        sql.append(" AND P.BUSINESS_UNIT = :businessUnit");
        sql.append(" ORDER BY P.PROJECT ASC ");

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("loginid", loginid);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("businessUnitList", businessUnitList);

        List<Object[]> resultList = query.list();

        List<GProjectIdRelAudit> result = resultList
                .stream()
                .map(row -> new GProjectIdRelAudit(row))
                .collect(Collectors.toList());

        return result;
    }

    public List<ProjectAccessBusinessUnitDTO> getLoginIdProjectAccessAllBusinessUnits(String loginid, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder();

        sql.append(" SELECT P.BUSINESS_UNIT, BUM.PROJECT_ACCESS, P.PROJECT, ");
        sql.append(" C.CONTRACT, C.PRIORITY_RATING ");
        sql.append(" FROM G_PROJECT_ID_REL P, G_PROJECT C, AC_IDS_BUM BUM ");
        sql.append(" WHERE (P.LOGINID = :loginid) ");
        sql.append(" AND (P.PROJECT = C.PROJECT) ");
        sql.append(" AND (P.BUSINESS_UNIT = C.BUSINESS_UNIT) ");
        sql.append(" AND (BUM.LOGINID = :loginid) ");
        sql.append(" AND (BUM.BUSINESS_UNIT = P.BUSINESS_UNIT) ");
//        sql.append(" AND (P.BUSINESS_UNIT IN (:businessUnitList))");
        sql.append(" ORDER BY P.PROJECT ");

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("loginid", loginid);
//        query.setParameterList("businessUnitList", businessUnitList);

        List<Object[]> resultList = query.list();

        List<ProjectAccessBusinessUnitDTO> result = resultList
                .stream()
                .map(row -> new ProjectAccessBusinessUnitDTO(row))
                .collect(Collectors.toList());

        return result;
    }

    public void deleteLoginIdProjectAccess(Long gProjectIdRelPk, String whoModified) throws Exception {
        GProjectIdRel gProjectIdRel = getGProjectIdRelByPk(gProjectIdRelPk);
        GProjectIdRelAudit gProjectIdRelAudit = new GProjectIdRelAudit(gProjectIdRel);

        gProjectIdRelAudit.setRecordStatus(RECORD_STATUS.REMOVED);
        gProjectIdRelAudit.setWhoModified(whoModified);
        gProjectIdRelAudit.setDateModified(dateUtils.getCurrentUTCDate());

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.delete(gProjectIdRel);
            session.saveOrUpdate(gProjectIdRelAudit);
            tx.commit();
        } catch (IllegalArgumentException e) {
            tx.rollback();
            Exception exception = new Exception(e);
            throw exception;
        } finally {
            session.close();
        }
    }

    private GProjectIdRel getGProjectIdRelByPk(Long gProjectIdRelPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"GProjectIdRelPk", gProjectIdRelPk));
        List<GProjectIdRel> response = queryList(GProjectIdRel.class, conditions);
        if(response.size() > 0) {
            return response.get(0);
        }
        return  null;

    }

    public void saveLoginIdProjectAccess
            (String loginid, String businessUnit, String project, String whoModified) throws Exception {
        GProjectIdRel gProjectIdRel = new GProjectIdRel();

        gProjectIdRel.setLoginid(loginid);
        gProjectIdRel.setBusinessUnit(businessUnit);
        gProjectIdRel.setProject(project);
        gProjectIdRel.setWhoModified(whoModified);
        gProjectIdRel.setDateModified(dateUtils.getCurrentUTCDate());
        gProjectIdRel.setRecordStatus(RECORD_STATUS.ADDED);

        GProjectIdRelAudit gProjectIdRelAudit = new GProjectIdRelAudit(gProjectIdRel);

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(gProjectIdRel);
            session.saveOrUpdate(gProjectIdRelAudit);
            tx.commit();
        } catch (IllegalArgumentException e) {
            tx.rollback();
            Exception exception = new Exception(e);
            throw exception;
        } finally {
            session.close();
        }
    }

//    public void allowOrDenyProjects(List<String> projects, String allowOrDeny, List<String> businessUnitList) throws Exception {
//        List<GContract> gContractList = getContractsForAllowOrDeny(projects, allowOrDeny, businessUnitList);
//
//        Transaction tx = null;
//        Session session = sessionFactory.openSession();
//        try {
//            tx = session.beginTransaction();
//            tx.setTimeout(1000);
//            for (GContract gContract: gContractList) {
//                gContract.setRStatus(allowOrDeny);
//                session.saveOrUpdate(gContract);
//            }
//            tx.commit();
//            session.close();
//        } catch (IllegalArgumentException e) {
//            tx.rollback();
//            session.close();
//            Exception exception = new Exception(e);
//            throw exception;
//        } finally {
//            session.close();
//        }
//
//    }

//    private List<GContract> getContractsForAllowOrDeny(List<String> projects, String allowOrDeny, List<String> businessUnitList) throws Exception {
//        Criteria criteria = sessionFactory.getCurrentSession().createCriteria(GContract.class);
//        criteria.add(Restrictions.in("project", projects));
//        criteria.add(Restrictions.ne("RStatus", allowOrDeny));
//        criteria.add(Restrictions.in("businessUnit", businessUnitList));
//
//        return criteria.list();
//    }

    public TmWorkShift saveOrUpdateWorkShiftRecord(TmWorkShift record, boolean isNew) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if(isNew){
                session.save(record);
            } else {
                session.update(record);
            }
            tx.commit();
        } catch (Exception e) {
            if ( tx != null ) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return record;
    }

    public AcPersonnelTitle saveOrUpdateTitleOccupationData(
            Long acPersonnelTitlePk,
            String personnelTitle,
            String personnelTitleDesc,
            String rStatus,
            String businessUnit,
            String revisedBy,
            Date dateRevised) throws Exception {
        AcPersonnelTitle acPersonnelTitle = new AcPersonnelTitle();

        if (acPersonnelTitlePk != null && acPersonnelTitlePk > 0) {
            acPersonnelTitle.setAcPersonnelTitlePk(acPersonnelTitlePk);
        }
        acPersonnelTitle.setPersonnelTitle(personnelTitle);
        acPersonnelTitle.setPersonnelTitleDesc(personnelTitleDesc);
        acPersonnelTitle.setRStatus(rStatus);
        acPersonnelTitle.setBusinessUnit(businessUnit);
        acPersonnelTitle.setRevisedBy(revisedBy);
        acPersonnelTitle.setDateRevised(dateRevised);

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if(acPersonnelTitlePk == 0 || acPersonnelTitlePk == null){
                session.save(acPersonnelTitle);
            }
            else{
                session.update(acPersonnelTitle);
            }
            tx.commit();
        } catch (IllegalArgumentException e) {
            tx.rollback();
            Exception exception = new Exception(e);
            throw exception;
        } finally {
            session.close();
        }

        return acPersonnelTitle;
    }

    public List<AcIdsBum> getAllBusinessUnits(String loginId) {
        Session session = sessionFactory.getCurrentSession();

        List<AcIdsBum> acIdsBums = null;
        try {
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<AcIdsBum> criteria = builder.createQuery(AcIdsBum.class);
            Root<AcIdsBum> root = criteria.from(AcIdsBum.class);
            criteria.select(root).where(
                    builder.equal(root.get("loginid"), loginId));
            acIdsBums = session.createQuery(criteria).getResultList();
        } catch (Exception ex) {
            throw ex;
        }

        if (acIdsBums == null) {
            acIdsBums = new ArrayList<>();
        }
        return acIdsBums;
    }

    public List<String> getSupervisedLogins(String loginId) {
        Session session = sessionFactory.getCurrentSession();
        return getSupervisedLogins(session, loginId);
    }

    public List<String> getSupervisedLogins(Session session, String loginId) {
        StringBuilder sql = new StringBuilder();

        sql.append(" SELECT bum.LOGINID \n");
        sql.append(" FROM AC_IDS_BUM bum").append(getNolockString());
        sql.append(" JOIN AC_IDS ids").append(getNolockString());
        sql.append(" ON bum.LOGINID = ids.LOGINID\n");
        sql.append(" WHERE (bum.SUPERVISOR = :loginid) ");
        sql.append(" AND (bum.ALLOW_BU_ACCESS = 'T') ");
        sql.append(" AND (ids.R_STATUS = 'A') ");

        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("loginid", loginId);

        List<String> result = (List<String>)query.list();
        if(result == null) {
            result = new ArrayList();
        }
        return result;
    }

    public MassDocReassignQueryResponseDTO getMassDocReassignQueryResult(Long seqNumber, String assignedTo, String author, List<String> moduleList, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder();
        boolean isUnionApply = false;
        if(moduleList.contains("AM")){
            isUnionApply = true;
            sql.append(" SELECT AMSN AS SEQUENCE,\n" +
                            "       ASSIGNED_TO AS ASSIGNED,\n" +
                            "       '        '  AS NEW_ASSIGNED,\n" +
                            "       '        '  AS AUTHOR,\n" +
                            "       '        '  AS NEW_AUTHOR,\n" +
                            "       '        '  AS REVISED_BY,\n" +
                            "       'AM'        AS MODULE,\n" +
                            "       'F'         AS UPDATE_RECORD,\n" +
                            "       REVISION,\n" +
                            "       BUSINESS_UNIT\n" +
                            "  FROM AM_RECORD\n" +
                            " WHERE     1 = 1\n" +
                            "       AND (BUSINESS_UNIT IN (:businessUnitList))" +
                            "       AND (AUDIT_STATUS NOT IN ('C'))\n" +
                            "       AND R_STATUS = 'A'\n");
            if(!isNullorEmpty(assignedTo)){
                sql.append( "       AND ASSIGNED_TO = :assignedTo \n");
            }
            if(!isNull(seqNumber)){
                sql.append( "       AND AMSN = :seqNumber \n");
            }
        }

        if(moduleList.contains("CA")){
            if(isUnionApply){
                sql.append(" UNION \n");
            }
            isUnionApply = true;
            sql.append(" SELECT CASN  AS SEQUENCE,\n" +
                            "       CA_WHO_RESP  AS ASSIGNED,\n" +
                            "       '        '   AS NEW_ASSIGNED,\n" +
                            "       CA_INSPECTOR AS AUTHOR,\n" +
                            "       '        '   AS NEW_AUTHOR,\n" +
                            "       '        '   AS REVISED_BY,\n" +
                            "       'CA'         AS MODULE,\n" +
                            "       'F'          AS UPDATE_RECORD,\n" +
                            "       REVISION,\n" +
                            "       BUSINESS_UNIT\n" +
                            "  FROM CORRECT\n" +
                            " WHERE     1 = 1\n" +
                            "       AND (BUSINESS_UNIT IN (:businessUnitList))" +
                            "       AND (CA_STATUS NOT IN ('VD', 'CLS'))\n" );
            if(!isNullorEmpty(assignedTo)){
                sql.append( "       AND CA_WHO_RESP = :assignedTo \n");
            }
            if(!isNullorEmpty(author)){
                sql.append( "       AND CA_INSPECTOR = :author \n");
            }
            if(!isNull(seqNumber)){
                sql.append( "       AND CASN = :seqNumber \n");
            }
        }

        if(moduleList.contains("CH")){
            if(isUnionApply){
                sql.append(" UNION \n");
            }
            isUnionApply = true;
            sql.append(" SELECT CHSN        AS SEQUENCE,\n" +
                            "       CH_WHO_RESP AS ASSIGNED,\n" +
                            "       '        '  AS NEW_ASSIGNED,\n" +
                            "       CH_AUTHOR   AS AUTHOR,\n" +
                            "       '        '  AS NEW_AUTHOR,\n" +
                            "       '        '  AS REVISED_BY,\n" +
                            "       'CH'        AS MODULE,\n" +
                            "       'F'         AS UPDATE_RECORD,\n" +
                            "       REVISION,\n" +
                            "       BUSINESS_UNIT\n" +
                            "  FROM CH_IDENTIFICATION\n" +
                            " WHERE     1 = 1\n" +
                            "       AND (BUSINESS_UNIT IN (:businessUnitList))" +
                            "       AND (CH_STATUS NOT IN ('VD', 'CLS'))\n" );
            if(!isNullorEmpty(assignedTo)){
                sql.append( "       AND CH_WHO_RESP = :assignedTo \n");
            }
            if(!isNullorEmpty(author)){
                sql.append( "       AND CH_AUTHOR = :author \n");
            }
            if(!isNull(seqNumber)){
                sql.append( "       AND CHSN = :seqNumber \n");
            }
        }

        if(moduleList.contains("DM")){
            if(isUnionApply){
                sql.append(" UNION \n");
            }
            isUnionApply = true;
            sql.append(" SELECT DMSN       AS SEQUENCE,\n" +
                            "       WHO_RESP   AS ASSIGNED,\n" +
                            "       '        ' AS NEW_ASSIGNED,\n" +
                            "       DOC_AUTHOR AS AUTHOR,\n" +
                            "       '        ' AS NEW_AUTHOR,\n" +
                            "       '        ' AS REVISED_BY,\n" +
                            "       'DM'       AS MODULE,\n" +
                            "       'F'        AS UPDATE_RECORD,\n" +
                            "       REVISION,\n" +
                            "       BUSINESS_UNIT\n" +
                            "  FROM DM_DOCUMENT\n" +
                            " WHERE     1 = 1\n" +
                            "       AND (BUSINESS_UNIT IN (:businessUnitList))" +
                            "       AND (DM_STATUS NOT IN ('VD', 'CLS'))\n" );
            if(!isNullorEmpty(assignedTo)){
                sql.append( "       AND WHO_RESP = :assignedTo \n");
            }
            if(!isNullorEmpty(author)){
                sql.append( "       AND DOC_AUTHOR = :author \n");
            }
            if(!isNull(seqNumber)){
                sql.append( "       AND DMSN = :seqNumber \n");
            }
        }

        if(moduleList.contains("NC")){
            if(isUnionApply){
                sql.append(" UNION \n");
            }
            isUnionApply = true;
            sql.append(" SELECT NCSN  AS SEQUENCE,\n" +
                            "       NC_WHO_RESP  AS ASSIGNED,\n" +
                            "       '        '   AS NEW_ASSIGNED,\n" +
                            "       NC_INSPECTOR AS AUTHOR,\n" +
                            "       '        '   AS NEW_AUTHOR,\n" +
                            "       '        '   AS REVISED_BY,\n" +
                            "       'NC'         AS MODULE,\n" +
                            "       'F'          AS UPDATE_RECORD,\n" +
                            "       REVISION,\n" +
                            "       BUSINESS_UNIT\n" +
                            "  FROM NONCONFORM\n" +
                            " WHERE     1 = 1\n" +
                            "       AND (BUSINESS_UNIT IN (:businessUnitList))" +
                            "       AND (NC_STATUS NOT IN ('VD', 'CLS'))\n" );
            if(!isNullorEmpty(assignedTo)){
                sql.append( "       AND NC_WHO_RESP = :assignedTo \n");
            }
            if(!isNullorEmpty(author)){
                sql.append( "       AND NC_INSPECTOR = :author \n");
            }
            if(!isNull(seqNumber)){
                sql.append( "       AND NCSN = :seqNumber \n");
            }
        }

        if(moduleList.contains("CM")){
            if(isUnionApply){
                sql.append(" UNION \n");
            }
            isUnionApply = true;
            sql.append(" SELECT CMSN  AS SEQUENCE,\n" +
                    "       CM_WHO_RESP  AS ASSIGNED,\n" +
                    "       '        '   AS NEW_ASSIGNED,\n" +
                    "       CM_INSPECTOR AS AUTHOR,\n" +
                    "       '        '   AS NEW_AUTHOR,\n" +
                    "       '        '   AS REVISED_BY,\n" +
                    "       'CM'        AS MODULE,\n" +
                    "       'F'          AS UPDATE_RECORD,\n" +
                    "       REVISION,\n" +
                    "       BUSINESS_UNIT\n" +
                    "  FROM CM_RECORD\n" +
                    " WHERE     1 = 1\n" +
                    "       AND (BUSINESS_UNIT IN (:businessUnitList))" +
                    "       AND (CM_STATUS NOT IN ('VD', 'CLS'))\n" );
            if(!isNullorEmpty(assignedTo)){
                sql.append( "       AND CM_WHO_RESP = :assignedTo \n");
            }
            if(!isNullorEmpty(author)){
                sql.append( "       AND CM_INSPECTOR = :author \n");
            }
            if(!isNull(seqNumber)){
                sql.append( "       AND CMSN = :seqNumber \n");
            }
        }

        if(moduleList.contains("APQ")){
            if(isUnionApply){
                sql.append(" UNION \n");
            }
            isUnionApply = true;
            sql.append(" SELECT APQSN  AS SEQUENCE,\n" +
                    "       APQ_WHO_RESP  AS ASSIGNED,\n" +
                    "       '        '   AS NEW_ASSIGNED,\n" +
                    "       APQ_INSPECTOR AS AUTHOR,\n" +
                    "       '        '   AS NEW_AUTHOR,\n" +
                    "       '        '   AS REVISED_BY,\n" +
                    "       'APQ'        AS MODULE,\n" +
                    "       'F'          AS UPDATE_RECORD,\n" +
                    "       REVISION,\n" +
                    "       BUSINESS_UNIT\n" +
                    "  FROM APQ_RECORD\n" +
                    " WHERE     1 = 1\n" +
                    "       AND (BUSINESS_UNIT IN (:businessUnitList))" +
                    "       AND (APQ_STATUS NOT IN ('VD', 'CLS'))\n" );
            if(!isNullorEmpty(assignedTo)){
                sql.append( "       AND APQ_WHO_RESP = :assignedTo \n");
            }
            if(!isNullorEmpty(author)){
                sql.append( "       AND APQ_INSPECTOR = :author \n");
            }
            if(!isNull(seqNumber)){
                sql.append( "       AND APQSN = :seqNumber \n");
            }
        }

        if(moduleList.contains("FME")){
            if(isUnionApply){
                sql.append(" UNION \n");
            }
            isUnionApply = true;
            sql.append(" SELECT FMESN  AS SEQUENCE,\n" +
                    "       FME_WHO_RESP  AS ASSIGNED,\n" +
                    "       '        '   AS NEW_ASSIGNED,\n" +
                    "       FME_INSPECTOR AS AUTHOR,\n" +
                    "       '        '   AS NEW_AUTHOR,\n" +
                    "       '        '   AS REVISED_BY,\n" +
                    "       'FME'        AS MODULE,\n" +
                    "       'F'          AS UPDATE_RECORD,\n" +
                    "       REVISION,\n" +
                    "       BUSINESS_UNIT\n" +
                    "  FROM FME_RECORD\n" +
                    " WHERE     1 = 1\n" +
                    "       AND (BUSINESS_UNIT IN (:businessUnitList))" +
                    "       AND (FME_STATUS NOT IN ('VD', 'CLS'))\n" );
            if(!isNullorEmpty(assignedTo)){
                sql.append( "       AND FME_WHO_RESP = :assignedTo \n");
            }
            if(!isNullorEmpty(author)){
                sql.append( "       AND FME_INSPECTOR = :author \n");
            }
            if(!isNull(seqNumber)){
                sql.append( "       AND FMESN = :seqNumber \n");
            }
        }

        if(moduleList.contains("RSK")){
            if(isUnionApply){
                sql.append(" UNION \n");
            }
            isUnionApply = true;
            sql.append(" SELECT RSKSN  AS SEQUENCE,\n" +
                    "       RSK_WHO_RESP  AS ASSIGNED,\n" +
                    "       '        '   AS NEW_ASSIGNED,\n" +
                    "       RSK_INSPECTOR AS AUTHOR,\n" +
                    "       '        '   AS NEW_AUTHOR,\n" +
                    "       '        '   AS REVISED_BY,\n" +
                    "       'RSK'        AS MODULE,\n" +
                    "       'F'          AS UPDATE_RECORD,\n" +
                    "       REVISION,\n" +
                    "       BUSINESS_UNIT\n" +
                    "  FROM RSK_RECORD\n" +
                    " WHERE     1 = 1\n" +
                    "       AND (BUSINESS_UNIT IN (:businessUnitList))" +
                    "       AND (RSK_STATUS NOT IN ('VD', 'CLS'))\n" );
            if(!isNullorEmpty(assignedTo)){
                sql.append( "       AND RSK_WHO_RESP = :assignedTo \n");
            }
            if(!isNullorEmpty(author)){
                sql.append( "       AND RSK_INSPECTOR = :author \n");
            }
            if(!isNull(seqNumber)){
                sql.append( "       AND RSkSN = :seqNumber \n");
            }
        }
//        Commented out this code as we are not sure about the other use cases of this module
//        if(moduleList.contains("SPR")){
//            if(isUnionApply){
//                sql.append(" UNION \n");
//            }
//
//            sql.append(" SELECT SPRSN         AS SEQUENCE,\n" +
//                            "       WHO_RESP      AS ASSIGNED,\n" +
//                            "       '        '    AS NEW_ASSIGNED,\n" +
//                            "       SPR_INSPECTOR AS AUTHOR,\n" +
//                            "       '        '    AS NEW_AUTHOR,\n" +
//                            "       '        '    AS REVISED_BY,\n" +
//                            "       'SPR'         AS MODULE,\n" +
//                            "       'F'           AS UPDATE_RECORD,\n" +
//                            "       REVISION,\n" +
//                            "       BUSINESS_UNIT\n" +
//                            "  FROM SPR_IDENTIFICATION\n" +
//                            " WHERE     1 = 1\n" +
//                            "       AND (BUSINESS_UNIT IN (:businessUnitList))" +
//                            "       AND (SPR_STATUS NOT IN ('VD', 'CLS'))\n" );
//            if(!isNullorEmpty(assignedTo)){
//                sql.append( "       AND WHO_RESP = :assignedTo \n");
//            }
//            if(!isNullorEmpty(author)){
//                sql.append( "       AND SPR_INSPECTOR = :author \n");
//            }
//            if(!isNull(seqNumber)){
//                sql.append( "       AND SPRSN = :seqNumber \n");
//            }
//        }

        sql.append(" ORDER BY MODULE, SEQUENCE \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameterList("businessUnitList", businessUnitList);
         if(!isNullorEmpty(assignedTo)){
            query.setParameter("assignedTo", assignedTo);
        }
        if(!isNull(seqNumber)){
            query.setParameter("seqNumber", seqNumber);
        }
        if(!isNullorEmpty(author)){
            query.setParameter("author", author);
        }

        List<Object[]> result = query.list();
        MassDocReassignQueryResponseDTO response = new MassDocReassignQueryResponseDTO();
        List<MassDocReassignQueryRespObj> docList = new ArrayList<>();
        for(Object[] element: result){
            MassDocReassignQueryRespObj record = new MassDocReassignQueryRespObj(element);
            docList.add(record);
        }

        response.setDocList(docList);
        return response;
    }

    public MassDocReassignQueryResponseDTO getMassDocReassignQueryResult(String supervisor, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT  ai.LOGINID AS LOGINID,\n" +
                        "    aib.REVISION,\n" +
                        "    aib.BUSINESS_UNIT,\n" +
                        "    aib.SUPERVISOR AS SUPERVISOR\n" +
                        " FROM AC_IDS ai\n" +
                        " LEFT JOIN AC_IDS_BUM aib ON ai.LOGINID = aib.LOGINID\n" +
                        " WHERE (aib.BUSINESS_UNIT IN (:businessUnitList))\n" +
                        " AND (ai.R_STATUS = 'A')\n" );
        if(!isNullorEmpty(supervisor)){
            sql.append( " AND aib.SUPERVISOR = :supervisor\n");
        }
        sql.append(" ORDER BY LOGINID, SUPERVISOR\n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameterList("businessUnitList", businessUnitList);

        if(!isNullorEmpty(supervisor)){
            query.setParameter("supervisor", supervisor);
        }

        List<Object[]> result = query.list();
        MassDocReassignQueryResponseDTO response = new MassDocReassignQueryResponseDTO();
        List<MassDocReassignQueryRespObj> docList = new ArrayList<>();
        for(Object[] element: result){
            String loginId = (String)element[0];
            long revision = ((Number)element[1]).longValue();
            String businessUnit = (String)element[2];
            String supervisorParam = element[3] != null ? (String)element[3] : "";
            MassDocReassignQueryRespObj record = new MassDocReassignQueryRespObj(loginId, revision, businessUnit, supervisorParam);
            docList.add(record);
        }
        response.setDocList(docList);
        return response;
    }

    public List<AcIdsBum> getAcidsBum(List<String> liginIds) {
        List<QueryCondition> conditions = new ArrayList();
        if(liginIds.isEmpty()) {
            return new ArrayList<>();
        } else {
            conditions.add(new QueryCondition(ConditionType.IN, "loginid", liginIds));
            return queryList(AcIdsBum.class, conditions);
        }
    }

    public List<AcIds> getAcIdsByPartPlanner(String partPlanner) {
        List<QueryCondition> criteriaList = new ArrayList<>();
        criteriaList.add(new QueryCondition(ConditionType.EQ, "partPlanner", partPlanner));
        return queryList(AcIds.class, criteriaList);
    }
    public List<GMotd> getMotdQueryResult(
            String businessUnit,
            String motdTitle,
            Date expireDateFrom,
            Date expireDateTo,
            String readEveryLogin,
            String appliesToAc,
            String appliesToCa,
            String appliesToGt,
            String appliesToIp,
            String appliesToNc,
            String appliesToRi,
            String appliesToSn,
            String appliesToSpc,
            String appliesToSr,
            String appliesToAm,
            String appliesToCh,
            String appliesToTm,
            String appliesToDm,
            String appliesToDmv,
            String appliesToSpr,
            String appliesToSfe,
            String dmvUnrestricted,
            String appliesToApq,
            String appliesToFme,
            String appliesToRsk,
            String appliesToCm
    ) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GMotd> criteria = builder.createQuery(GMotd.class);
        Root<GMotd> root = criteria.from(GMotd.class);
//        root.alias("GMotd");
        Join<GMotd, GMotdExt> extJoin = root.join("gMotdExt");
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        if (!isNullorEmpty(motdTitle)) {
            predicates.add(builder.like(root.get("motdTitle"), motdTitle));
        }

        if (expireDateFrom != null) {
            Comparable comparable = (Comparable) expireDateFrom;
            predicates.add(builder.greaterThanOrEqualTo(root.get("expireDate"), comparable));
        }

        if (expireDateTo != null) {
            Comparable comparable = (Comparable) expireDateTo;
            predicates.add(builder.lessThan(root.get("expireDate"), comparable));
        }

        if (!isNullorEmpty(appliesToAc)) {
            predicates.add(builder.equal(root.get("appliesToAc"), appliesToAc));
        }

        if (!isNullorEmpty(readEveryLogin)) {
            predicates.add(builder.equal(root.get("readEveryLogin"), readEveryLogin));
        }

        if (!isNullorEmpty(appliesToCa)) {
            predicates.add(builder.equal(root.get("appliesToCa"), appliesToCa));
        }

        if (!isNullorEmpty(appliesToGt)) {
            predicates.add(builder.equal(root.get("appliesToGt"), appliesToGt));
        }

        if (!isNullorEmpty(appliesToIp)) {
            predicates.add(builder.equal(root.get("appliesToIp"), appliesToIp));
        }

        if (!isNullorEmpty(appliesToNc)) {
            predicates.add(builder.equal(root.get("appliesToNc"), appliesToNc));
        }

        if (!isNullorEmpty(appliesToRi)) {
            predicates.add(builder.equal(root.get("appliesToRi"), appliesToRi));
        }

        if (!isNullorEmpty(appliesToSn)) {
            predicates.add(builder.equal(root.get("appliesToGt"), appliesToGt));
        }

        if (!isNullorEmpty(appliesToSpc)) {
            predicates.add(builder.equal(root.get("appliesToSpc"), appliesToSpc));
        }

        if (!isNullorEmpty(appliesToSr)) {
            predicates.add(builder.equal(root.get("appliesToSr"), appliesToSr));
        }

        if (!isNullorEmpty(appliesToAm)) {
            predicates.add(builder.equal(root.get("appliesToAm"), appliesToAm));
        }

        if (!isNullorEmpty(appliesToCh)) {
            predicates.add(builder.equal(root.get("appliesToCh"), appliesToCh));
        }

        if (!isNullorEmpty(appliesToTm)) {
            predicates.add(builder.equal(root.get("appliesToTm"), appliesToTm));
        }

        if (!isNullorEmpty(appliesToDm)) {
            predicates.add(builder.equal(root.get("appliesToDm"), appliesToDm));
        }

        if (!isNullorEmpty(appliesToDmv)) {
            predicates.add(builder.equal(root.get("appliesToDmv"), appliesToDmv));
        }

        if (!isNullorEmpty(appliesToSpr)) {
            predicates.add(builder.equal(root.get("appliesToSpr"), appliesToSpr));
        }

        if (!isNullorEmpty(appliesToSfe)) {
            predicates.add(builder.equal(root.get("appliesToSfe"), appliesToSfe));
        }

        if (!isNullorEmpty(dmvUnrestricted)) {
            predicates.add(builder.equal(root.get("dmvUnrestricted"), dmvUnrestricted));
        }

        if (!isNullorEmpty(appliesToApq)) {
            predicates.add(builder.equal(extJoin.get("appliesToApq"), appliesToApq));
        }

        if (!isNullorEmpty(appliesToFme)) {
            predicates.add(builder.equal(extJoin.get("appliesToFme"), appliesToFme));
        }

        if (!isNullorEmpty(appliesToRsk)) {
            predicates.add(builder.equal(extJoin.get("appliesToRsk"), appliesToRsk));
        }

        if (!isNullorEmpty(appliesToCm)) {
            predicates.add(builder.equal(extJoin.get("appliesToCm"), appliesToCm));
        }

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GMotd> response = session.createQuery(criteria).getResultList();
        return response;
    }

    public List<GMotd> getMotdQueryResult(String businessUnit, Date expireDate) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.GE,"expireDate", expireDate));
        List<GMotd> response =  queryList(GMotd.class, conditions);
        return response;
    }


    public GMotd saveOrUpdateMotd(GMotd motd, boolean isDelete) {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();

        ZNextId zNextId = null;
        if(motd.getMotdSn() == 0){
            zNextId = getNext("G_MOTD", motd.getBusinessUnit(), "MOTD_SN");
            motd.setMotdSn(zNextId.getNextId());
        }
        if(!isDelete) {
            motd.getgMotdExt().setBusinessUnit(motd.getBusinessUnit());
            motd.getgMotdExt().setMotdSn(motd.getMotdSn());
            motd.getgMotdExt().setgMotd(motd);
        }
        //boolean isSuccess = false;
        try{
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);
            if (!isDelete) {
                session.saveOrUpdate(motd);
            } else {
                session.delete(motd);
            }

            transaction.commit();
            session.close();
            //isSuccess = true;
        } catch(Exception e) {
            if(transaction != null) {
                transaction.rollback();
            }
            session.close();
            //isSuccess = false;
            throw e;
        }

        return motd;
    }

    public GMotd getMotd(long sn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ,"motdSn", sn));
        GMotd response = querySingle(GMotd.class, conditions);
        return response;
    }

    public GMotd getMotdTitle(String motdTitle, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ,"motdTitle", motdTitle));
        GMotd response = querySingle(GMotd.class, conditions);
        return response;
    }

    public MotdLastReadResponseDTO getMotdLastRead(String businessUnit, String loginId, String moduleCode) throws SQLException {
        MotdLastReadResponseDTO response = new MotdLastReadResponseDTO();
        List<GMotd> motdList = null;
        String moduleParam = null;
        String lastModuleReadParam = null;
        switch (moduleCode) {
            case "AC":
                moduleParam = "appliesToAc";
                lastModuleReadParam = "lastAcMotdSn";
                break;
            case "CA":
                moduleParam = "appliesToCa";
                lastModuleReadParam = "lastCaMotdSn";
                break;
            case "GT":
                moduleParam = "appliesToGt";
                lastModuleReadParam = "lastGtMotdSn";
                break;
            case "IP":
                moduleParam = "appliesToIp";
                lastModuleReadParam = "lastIpMotdSn";
                break;
            case "NC":
                moduleParam = "appliesToNc";
                lastModuleReadParam = "lastNcMotdSn";
                break;
            case "RI":
                moduleParam = "appliesToRi";
                lastModuleReadParam = "lastRiMotdSn";
                break;
            case "SN":
                moduleParam = "appliesToSn";
                lastModuleReadParam = "lastSnMotdSn";
                break;
            case "SPC":
                moduleParam = "appliesToSpc";
                lastModuleReadParam = "lastSpcMotdSn";
                break;
            case "SR":
                moduleParam = "appliesToSr";
                lastModuleReadParam = "lastSrMotdSn";
                break;
            case "AM":
                moduleParam = "appliesToAm";
                lastModuleReadParam = "lastAmMotdSn";
                break;
            case "CH":
                moduleParam = "appliesToCh";
                lastModuleReadParam = "lastChMotdSn";
                break;
            case "TM":
                moduleParam = "appliesToTm";
                lastModuleReadParam = "lastTmMotdSn";
                break;
            case "DM":
                moduleParam = "appliesToDm";
                lastModuleReadParam = "lastDmMotdSn";
                break;
            case "DMV":
                moduleParam = "appliesToDmv";
                lastModuleReadParam = "lastDmvMotdSn";
                break;
            case "SPR":
                moduleParam = "appliesToSpr";
                lastModuleReadParam = "lastSprMotdSn";
                break;
            case "SFE":
                moduleParam = "appliesToSfe";
                lastModuleReadParam = "lastSfeMotdSn";
                break;
            case "APQ":
                moduleParam = "appliesToApq";
                lastModuleReadParam = "lastApqMotdSn";
                break;
            case "RSK":
                moduleParam = "appliesToRsk";
                lastModuleReadParam = "lastRskMotdSn";
                break;
            default:
                moduleParam = null;
                lastModuleReadParam = null;
                break;
        }

        Long topSN = 0L;

        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GMotdLastRead> gMotdLastReadcriteria = builder.createQuery(GMotdLastRead.class);
        Root<GMotdLastRead> root = gMotdLastReadcriteria.from(GMotdLastRead.class);
        List<Predicate> gMotdLastReadpredicates = new ArrayList<>();
        gMotdLastReadpredicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        gMotdLastReadpredicates.add(builder.equal(root.get("loginId"), loginId));
        if (!isNullorEmpty(lastModuleReadParam)) {
            gMotdLastReadpredicates.add(builder.greaterThan(root.get(lastModuleReadParam), 0L));
            gMotdLastReadcriteria.select(root).where(builder.and(gMotdLastReadpredicates.toArray(new Predicate[gMotdLastReadpredicates.size()])));
            GMotdLastRead motdLastRead = session.createQuery(gMotdLastReadcriteria).uniqueResult();
            if (!isNull(motdLastRead)) {
                switch (moduleCode) {
                    case "AC":
                        topSN = motdLastRead.getLastAcMotdSn();
                        break;
                    case "CA":
                        topSN = motdLastRead.getLastCaMotdSn();
                        break;
                    case "GT":
                        topSN = motdLastRead.getLastGtMotdSn();
                        break;
                    case "IP":
                        topSN = motdLastRead.getLastIpMotdSn();
                        break;
                    case "NC":
                        topSN = motdLastRead.getLastNcMotdSn();
                        break;
                    case "RI":
                        topSN = motdLastRead.getLastRiMotdSn();
                        break;
                    case "SN":
                        topSN = motdLastRead.getLastSnMotdSn();
                        break;
                    case "SPC":
                        topSN = motdLastRead.getLastSpcMotdSn();
                        break;
                    case "SR":
                        topSN = motdLastRead.getLastSrMotdSn();
                        break;
                    case "AM":
                        topSN = motdLastRead.getLastAmMotdSn();
                        break;
                    case "CH":
                        topSN = motdLastRead.getLastChMotdSn();
                        break;
                    case "TM":
                        topSN = motdLastRead.getLastTmMotdSn();
                        break;
                    case "DM":
                        topSN = motdLastRead.getLastDmMotdSn();
                        break;
                    case "DMV":
                        topSN = motdLastRead.getLastDmvMotdSn();
                        break;
                    case "SPR":
                        topSN = motdLastRead.getLastSprMotdSn();
                        break;
                    case "SFE":
                        topSN = motdLastRead.getLastSfeMotdSn();
                        break;
                    case "APQ":
                        topSN = motdLastRead.getLastApqMotdSn();
                        break;
                    case "RSK":
                       // topSN = motdLastRead.getLastRskMotdSn();
                        break;
                    default:
                        break;
                }
            }
        }


        CriteriaQuery<GMotd> gMotdCriteria = builder.createQuery(GMotd.class);
        Root<GMotd> gMotdRoot = gMotdCriteria.from(GMotd.class);
        List<Predicate> gMotdPredicates = new ArrayList<>();
        gMotdPredicates.add(builder.equal(gMotdRoot.get("businessUnit"), businessUnit));
        gMotdPredicates.add(builder.greaterThan(gMotdRoot.get("expireDate"), dateUtils.getCurrentUTCDate()));
        List<OrderCondition> orderConditions = new ArrayList<>();

        // and ((readEveryLogin = T) OR (motdSN > topSN))
        List<Predicate> nestedPredicates = new ArrayList<>();
        nestedPredicates.add(builder.equal(gMotdRoot.get("readEveryLogin"), "T"));
        nestedPredicates.add(builder.greaterThan(gMotdRoot.get("motdSn"), topSN));
        gMotdPredicates.add(builder.or(nestedPredicates.toArray(new Predicate[nestedPredicates.size()])));
       //cr.add(Restrictions.and(Restrictions.or(Restrictions.eq("readEveryLogin", "T"), Restrictions.gt("motdSn", topSN))));

        if (!isNullorEmpty(moduleParam)) {
            gMotdPredicates.add(builder.equal(gMotdRoot.get(moduleParam), "T"));
            List<Order> sortBy = new ArrayList<>();
            sortBy.add(builder.asc(gMotdRoot.get("motdSn")));
            gMotdCriteria.select(gMotdRoot).where(builder.and(gMotdPredicates.toArray(new Predicate[gMotdPredicates.size()]))).orderBy(sortBy);

            motdList = session.createQuery(gMotdCriteria).getResultList();
            if (!isNull(motdList) && !motdList.isEmpty()) {
                response.setMotdList(motdList);
                response.setLastMotdSn(topSN);
            }
        }

        return response;
    }

    public boolean saveOrUpdateMotdLastRead(GMotdLastRead motdLastRead) {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        boolean isSuccess = false;
        try{
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);
            session.saveOrUpdate(motdLastRead);

            transaction.commit();
            session.close();
            isSuccess = true;
        } catch(Exception e) {
            if(transaction != null) {
                transaction.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }

        return isSuccess;
    }

    public List<AcModuleAccess> getAcModuleAccessList(String secGroup, String busUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getAcModuleAccessList(session, secGroup, busUnit);
    }

    public List<AcModuleAccess> getAcModuleAccessList(Session session, String secGroup, String busUnit) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<AcModuleAccess> criteria = builder.createQuery(AcModuleAccess.class);
        Root<AcModuleAccess> root = criteria.from(AcModuleAccess.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        predicates.add(builder.equal(root.get("securityGroup"), secGroup));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        criteria.select(root).orderBy(
            builder.asc(root.get("moduleType")),
            builder.asc(root.get("menuId")),
            builder.asc(root.get("acGtsn"))
        );

        List<AcModuleAccess> response = session.createQuery(criteria).getResultList();

        return response;
    }

    public AcModuleAccess getAcModuleAccessForCopyWizard(String securityGroup, long menuId, Long acGtsn, String moduleType, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"securityGroup", securityGroup));
        conditions.add(new QueryCondition(ConditionType.EQ,"menuId", menuId));
        conditions.add(new QueryCondition(ConditionType.EQ,"acGtsn", acGtsn));
        conditions.add(new QueryCondition(ConditionType.EQ,"moduleType", moduleType));
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        AcModuleAccess response = querySingle(AcModuleAccess.class, conditions);
        return response;


    }

    public List<AcGtAccess> getAcGtAccessList(String secGroup, String busUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getAcGtAccessList(session, secGroup, busUnit);
    }

    public List<AcGtAccess> getAcGtAccessList(Session session, String secGroup, String busUnit) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<AcGtAccess> criteria = builder.createQuery(AcGtAccess.class);
        Root<AcGtAccess> root = criteria.from(AcGtAccess.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        predicates.add(builder.equal(root.get("securityGroup"), secGroup));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        criteria.select(root).orderBy(
            builder.asc(root.get("gtype")),
            builder.asc(root.get("stockRoom"))
        );

        List<AcGtAccess> response = session.createQuery(criteria).getResultList();

        return response;
    }

    public String getLoginIdFullName(String loginId) {
        if(loginId == null) {
            return "";
        }
        AcIds acIds = getLoginId(loginId);
        if(acIds != null) {
            return denull(acIds.getFirstname()) + " " + denull(acIds.getLastname());
        }
        return "";
    }

    public List<AcIdAssociation> getLoginAssociations(String loginID) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"loginid", loginID));
        List<AcIdAssociation> response =  queryList(AcIdAssociation.class, conditions);
        return response;
    }

    public AcIdAssociation getLoginAssociation(String association, String associationType) {
        Session session = sessionFactory.getCurrentSession();
        return getLoginAssociation(association, associationType, session);
    }

    public AcIdAssociation getLoginAssociation(String association, String associationType, Session session) {
        if (session == null) {
            session = sessionFactory.getCurrentSession();
        }

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"association", association));
        conditions.add(new QueryCondition(ConditionType.EQ,"associationType", associationType));
        AcIdAssociation response = querySingle(session, AcIdAssociation.class, conditions);
        return response;
    }

    public boolean addOrDeleteAcIdAssociation(AcIdAssociation association, boolean added) {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        boolean isSuccess = false;
        try {
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);

            addOrDeleteAcIdAssociation(association, added, session);

            transaction.commit();
            isSuccess = true;
        } catch ( Exception e ) {
            if ( transaction != null ) {
                transaction.rollback();
            }

            isSuccess = false;
            throw e;
        } finally {
            session.close();
        }

        return isSuccess;
    }

    public boolean addOrDeleteAcIdAssociation(AcIdAssociation association, boolean added, Session session) {
        if (added) {
            session.save(association);
        } else {
            session.delete(association);
        }

        AcIdAssociationAudit associationAudit = new AcIdAssociationAudit();
        PropertyHelper.copyProperties(association, associationAudit, PropertyHelper.getNullPropertyNames(association));
        associationAudit.setAcIdAssociationAuditPk(0);
        associationAudit.setRecordStatus(added ? "ADDED" : "REMOVED");
        session.save(associationAudit);

        return true;
    }

    public List<AcIdAssociationAudit> getLoginAssociationsAudit(String loginID) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"loginid", loginID));
        List<AcIdAssociationAudit> response =  queryList(AcIdAssociationAudit.class, conditions);
        return response;
    }

    public GProgramCodeRel getGProgramCodeByPk(Long gProgramCodeRelPk) {
        List<BaseDAO.QueryCondition> criteriaList = new ArrayList<>();
        criteriaList.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "GProgramCodeRelPk", gProgramCodeRelPk));
        return querySingle(GProgramCodeRel.class, criteriaList);
    }

    public List<ProgramCodeAccessLoginIdDTO> getLoginIdProgramCodeAccess
            (String loginid, String businessUnit, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder();

        sql.append(" SELECT P.G_PROGRAM_CODE_REL_PK, P.PROGRAM_CODE, C.PROGRAM_DESC, C.APPLIES_TO_FRACAS, \n");
        sql.append(" C.USE_AUTOGEN_TRACE_IN_RI, C.USE_PROGRAM_MRB_APPR, \n");
        sql.append(" P.WHO_MODIFIED, P.DATE_MODIFIED \n");
        sql.append(" FROM G_PROGRAM_CODE_REL P \n");
        sql.append(" LEFT JOIN G_PROGRAM_CODE C ON (P.PROGRAM_CODE = C.PROGRAM_CODE) \n");
        sql.append(" AND (C.BUSINESS_UNIT IN (:businessUnitList)) \n");
        sql.append(" WHERE P.LOGINID = :loginid \n");
        sql.append(" AND P.BUSINESS_UNIT = :businessUnit \n");
        sql.append(" ORDER BY P.PROGRAM_CODE ASC \n");

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("loginid", loginid);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("businessUnitList", businessUnitList);

        List<Object[]> resultList = query.list();

        List<ProgramCodeAccessLoginIdDTO> result = resultList
                .stream()
                .map(row -> new ProgramCodeAccessLoginIdDTO(row))
                .collect(Collectors.toList());

        return result;
    }

    public List<ProgramCodeAccessHistoryDTO> getLoginIdProgramCodeAccessHistory(String loginid, String businessUnit, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder();

        sql.append(" SELECT P.PROGRAM_CODE, G.PROGRAM_DESC, P.RECORD_STATUS, P.WHO_MODIFIED, P.DATE_MODIFIED \n");
        sql.append(" FROM G_PROGRAM_CODE_REL_AUDIT P \n");
        sql.append(" LEFT JOIN G_PROGRAM_CODE G ON (P.PROGRAM_CODE = G.PROGRAM_CODE) \n");
        sql.append(" AND (G.BUSINESS_UNIT IN (:businessUnitList)) \n");
        sql.append(" WHERE P.LOGINID = :loginid \n");
        sql.append(" AND P.BUSINESS_UNIT = :businessUnit \n");
        sql.append(" ORDER BY P.PROGRAM_CODE ASC \n");

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("loginid", loginid);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("businessUnitList", businessUnitList);

        List<Object[]> resultList = query.list();

        List<ProgramCodeAccessHistoryDTO> result = resultList
                .stream()
                .map(row -> new ProgramCodeAccessHistoryDTO(row))
                .collect(Collectors.toList());

        return result;
    }

    public List<ProgramCodeAccessBusinessUnitDTO> getLoginIdProgramCodeAccessAllBusinessUnits(String loginid) {
        StringBuilder sql = new StringBuilder();

        sql.append(" SELECT P.BUSINESS_UNIT, BUM.PROGRAM_CODE_ACCESS, P.PROGRAM_CODE, C.PROGRAM_DESC \n");
        sql.append(" FROM G_PROGRAM_CODE_REL P, G_PROGRAM_CODE C, AC_IDS_BUM_EXT BUM \n");
        sql.append(" WHERE (P.LOGINID = :loginid) \n");
        sql.append(" AND (P.PROGRAM_CODE = C.PROGRAM_CODE) \n");
        sql.append(" AND (P.BUSINESS_UNIT = C.BUSINESS_UNIT) \n");
        sql.append(" AND (BUM.LOGINID = :loginid) \n");
        sql.append(" AND (BUM.BUSINESS_UNIT = P.BUSINESS_UNIT) \n");
        sql.append(" ORDER BY P.PROGRAM_CODE \n");

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("loginid", loginid);

        List<Object[]> resultList = query.list();

        List<ProgramCodeAccessBusinessUnitDTO> result = resultList
                .stream()
                .map(row -> new ProgramCodeAccessBusinessUnitDTO(row))
                .collect(Collectors.toList());

        return result;
    }

    public List<AcIdSupplierRel> getLoginIdsForSupplier(String supplierNumber, String siteCode, String businessUnit){

        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(businessUnit);
        if(gBusinessUnit == null) {
            throw new IllegalArgumentException("The provided business unit : "+businessUnit +" does not exist in the system and is invalid.");
        }

        CriteriaQuery<AcIdSupplierRel> criteria = builder.createQuery(AcIdSupplierRel.class);
        Root<AcIdSupplierRel> acIdSupplierRelRoot = criteria.from(AcIdSupplierRel.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(acIdSupplierRelRoot.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(acIdSupplierRelRoot.get("supplierNumber"), supplierNumber));
        if("T".equals(gBusinessUnit.getActivateSupplierBySiteCode())){
            predicates.add(builder.equal(acIdSupplierRelRoot.get("siteCode"), siteCode));
        }

        criteria.select(acIdSupplierRelRoot).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<AcIdSupplierRel> acIdSupplierRelList = session.createQuery(criteria).getResultList();

        return acIdSupplierRelList;

    }

    public List<AcIdsBum> getLoginIdsForRestrictedCustomer(String customerNumber, String businessUnit){

        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<AcIdsBum> criteria = builder.createQuery(AcIdsBum.class);
        Root<AcIdsBum> acIdsBumRoot = criteria.from(AcIdsBum.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(acIdsBumRoot.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(acIdsBumRoot.get("restrictCustomer"), customerNumber));


        criteria.select(acIdsBumRoot).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<AcIdsBum> acIdsBumList = session.createQuery(criteria).getResultList();

        return acIdsBumList;

    }

    public AcIdsBum getCustomerLoginForDocument(long dmsn, String loginId, String businessUnit){

        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<AcIdsBum> criteria = builder.createQuery(AcIdsBum.class);
        Root<AcIdsBum> acIdsBumRoot = criteria.from(AcIdsBum.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(acIdsBumRoot.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(acIdsBumRoot.get("loginid"), loginId));


        criteria.select(acIdsBumRoot).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        AcIdsBum acIdsBum = session.createQuery(criteria).uniqueResult();

        return acIdsBum;

    }

}
