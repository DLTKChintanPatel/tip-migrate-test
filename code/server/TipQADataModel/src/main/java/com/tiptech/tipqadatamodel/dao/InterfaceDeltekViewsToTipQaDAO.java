// LINT_TAG 275415706DB8436FD9AB8E011E85D1FFF1C21EE79D24BA1A7B95E13AD5EB6952
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.DeltekToQAOptions;
import com.tiptech.tipqadatamodel.domain.OrganizationFilterItem;
import com.tiptech.tipqadatamodel.domain.StgPersonnel;
import com.tiptech.tipqadatamodel.domain.StgPersonnelBum;
import com.tiptech.tipqadatamodel.domain.StgWorkOrder;
import com.tiptech.tipqadatamodel.domain.WarehouseFilterItem;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.dto.SqlValidationResult;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.SqlSecurityUtil;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;
import jakarta.servlet.ServletContext;
import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.StringJoiner;

import static java.util.Objects.isNull;


/**
 * @author muntasir
 */
@Repository(value = "InterfaceDeltekViewsToTipQaDAO")
public class InterfaceDeltekViewsToTipQaDAO extends InterfaceERPToTipQaDAO {

    @Autowired
    private ServletContext servletContext;

    @PostConstruct
    public void getEBSConnection() throws Exception {
        initSystemProperties(servletContext);
        getEBSConnection(EnumTypes.MRP_TYPE.DELTEK);
    }

    @PreDestroy
    public void destroy() {
        HostConnectionUtils.destroyConnectionFactories();
    }

    private void initSystemProperties(ServletContext context) {
        logger.info("initSystemProperties after Context initialized");
        String contextPath = context.getRealPath("");
        try {
            PropertyUtil.initSystemProperties(contextPath);
        } catch (IOException e) {
            e.printStackTrace();
        }
    }

    private String[] getOrganizationIDFilters(DeltekToQAOptions agentOptions) {
        String organizationID = agentOptions.companyID;
        return organizationID.split(";");
    }

    private void setLastRunFilter(StringJoiner str, String tableName) {
        String lastRunConditionSqlString = "";
        if(!StringHelper.isNullorEmpty(tableName)){
            lastRunConditionSqlString = tableName + ".";
        }
        str.add(" AND (" + lastRunConditionSqlString + "TIME_STAMP > :lastRan) ");
    }

    private void addHostOrganizationFilter(DeltekToQAOptions agentOptions, StringJoiner str, String tableName) {
        if (!StringHelper.isNullorEmpty(agentOptions.companyID)) {
            String lastRunConditionSqlString = "";
            if(!StringHelper.isNullorEmpty(tableName)){
                lastRunConditionSqlString = tableName + ".";
            }
            str.add(" AND " + lastRunConditionSqlString + " HOST_ORGANIZATION IN :hostOrganizationFilter ");
        }
    }

    private void addOrganizationQueryParamValue(DeltekToQAOptions agentOptions, NativeQuery query, String[] organizationFilter) {
        if (!StringHelper.isNullorEmpty(agentOptions.companyID)) {
            query.setParameterList("hostOrganizationFilter", organizationFilter);
        }
    }

    private void addHostOrganizationFilter(DeltekToQAOptions agentOptions, StringBuilder str) {
        if (!StringHelper.isNullorEmpty(agentOptions.companyID)) {
            str.append("AND HOST_ORGANIZATION IN :hostOrganizationFilter");
        }
    }

    private void addHostOrganizationQueryParamValue(DeltekToQAOptions agentOptions, NativeQuery query ) {
        if (!StringHelper.isNullorEmpty(agentOptions.companyID)) {
            query.setParameterList("hostOrganizationFilter", getOrganizationIDFilters(agentOptions));
        }
    }

    public StringBuilder appendLastRun(StringBuilder sql) {
        sql.append(" AND (TIME_STAMP > :lastRan) ");
        return sql;
    }

    public void addOrganizationIdFilter(DeltekToQAOptions agentOptions, StringBuilder str, AgentInfoDTO agentInfo) {
        if (agentOptions.organizations != null && !agentOptions.organizations.isEmpty() && agentOptions.NLCharsForOrgFilter != null && agentOptions.NLCharsForOrgFilter > 0) {
            InterfaceProfileToBuDTO interfaceProfile = HostConnectionUtils.getHostInterfaceProfile(agentInfo);
            String databaseType = (interfaceProfile == null) ? null : interfaceProfile.getInterfaceDbType();
            if("MSSQL".equals(databaseType)) {
                str.append(" AND SUBSTRING(ORG_ID, 1, "+ agentOptions.NLCharsForOrgFilter +") IN :orgIdFilter ");
            } else {
                str.append(" AND SUBSTR(ORG_ID, 1, "+ agentOptions.NLCharsForOrgFilter +") IN :orgIdFilter ");
            }
        } else if (agentOptions.organizations != null && !agentOptions.organizations.isEmpty()) {
            boolean atleastOneActiveOrgExists = false;
            for(OrganizationFilterItem list : agentOptions.organizations) {
                if ("A".equals(list.RSTATUS)) {
                    atleastOneActiveOrgExists = true;
                }
            }
            if(atleastOneActiveOrgExists) {
                str.append(" AND ORG_ID IN :orgIdFilter ");
            }
        }
    }


    private void addWareHouseFilter(DeltekToQAOptions agentOptions, StringBuilder str) {
        if (!agentOptions.warehouses.isEmpty()) {
            str.append(" AND WHSE_ID IN :warehouseFilter ");
        }
    }

    private void setWareHouseFilterParameter(DeltekToQAOptions agentOptions, NativeQuery query) {
        if (!agentOptions.warehouses.isEmpty()) {
            List<String> wareHouseList = new ArrayList<>();
            for(WarehouseFilterItem item : agentOptions.warehouses) {
                wareHouseList.add(item.filterField);
            }
            query.setParameterList("warehouseFilter", wareHouseList);
        }
    }

    private void setOrganizationIdFilterParameter(DeltekToQAOptions agentOptions, NativeQuery query) {
        if (agentOptions.organizations != null && !agentOptions.organizations.isEmpty()) {
            List<String> orgList = getOrganizationListForApplyingOrgFilter(agentOptions);
            if(!orgList.isEmpty()) {
                query.setParameterList("orgIdFilter", orgList);
            }
        }
    }

    private List<String> getOrganizationListForApplyingOrgFilter(DeltekToQAOptions agentOptions) {
        List<String> orgList = new ArrayList<>();
        for(OrganizationFilterItem list : agentOptions.organizations) {
           if ("A".equals(list.RSTATUS)) {
                orgList.add(list.filterField);
            }
        }
        return orgList;
    }
   public StringJoiner appendLastRun(StringJoiner sql) {
        sql.add(" AND (TIME_STAMP > :lastRan) ");
        return sql;
    }

    public List<Object[]> getCommodityData(String viewName, Date lastRan, DeltekToQAOptions agentOptions,
                                           SessionFactory sessionFactoryDeltek, AgentInfoDTO agentInfo) throws SQLException {
        Session session = null;
        List<Object[]> result;

        StringJoiner sql = new StringJoiner("");
        sql.add("select COMM_REF_NUM, ");
        sql.add(" COMM_DESC, ");
        sql.add(" HOST_ORGANIZATION, ");
        sql.add("TIME_STAMP ");
        sql.add("FROM ");

        sql.add(viewName);
        sql.add(" WHERE 1=1 ");

        addHostOrganizationFilter(agentOptions, sql , "");
        setLastRunFilter(sql, "");

        try {
            String[] organizationFilter = getOrganizationIDFilters(agentOptions);
            session = sessionFactoryDeltek.openSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            addOrganizationQueryParamValue(agentOptions, query, organizationFilter);
            result = getQueryResultFromERP(query, lastRan, agentInfo);
        } finally {
            if (session != null) {
                session.close();
            }
        }

        return result;
    }

    public List<Object[]> getHostItemMasters(SessionFactory sessionFactory, DeltekToQAOptions agentOptions, String viewName,
                                             Date itemLastRan, Date partLastRan, Date cstLastRan, AgentInfoDTO agentInfo ) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("select PART_TIME_STAMP,\n" +
                " ITEM_TIME_STAMP,\n" +
                " ITEM_CST_TIME_STAMP,\n" +
                " PART_NUMBER,\n" +
                " PART_PLANNER,\n" +
                " CLASS_CODE,\n" +
                " PART_REVISION,\n" +
                " PART_DESC,\n" +
                " PART_DESC2,  \n" +
                " PART_BUYER,\n" +
                " PROD_GROUP,\n" +
                " COMM_REF_NUM,\n" +
                " PART_STD_COST,\n" +
                " INV_CODE,\n" +
                " FACTORY_CODE,\n" +
                " SHELF_LIFE,\n" +
                " TRACE_BY_SERIAL_NUMBER,\n" +
                " TRACE_BY_LOT_CODE,\n" +
                " TRACE_BY_DATE_CODE,\n" +
                " TRACE_BY_RECEIVER_NUMBER, \n" +
                " UNIT_OF_MEASURE,\n" +
                " MODEL_NUMBER,\n" +
                " ITEM_MAKE,\n" +
                " ITEM_BUY,\n" +
                " INSP_REQUIRED, \n" +
                " RI_PLANNING_REQUIRED,\n" +
                " PART_REVISION_CTRLD,\n" +
                " HOST_ORGANIZATION ,\n" +
                " TRACE_BY_SHELF_LIFE,\n" +
                " DFLT_LOCATION_ACCEPT,\n" +
                " TIPQA_VIEW_VERSION from ");
        sql.append(viewName);
        sql.append(" WHERE 1=1 ");
        if (!agentOptions.companyID.isEmpty()) {
            sql.append(" AND HOST_ORGANIZATION IN :hostOrganizationFilter ");
        }
        List<String> lastRanCondtion = new ArrayList<>();

        lastRanCondtion.add(" PART_TIME_STAMP > :partTimeStamp ");
        lastRanCondtion.add(" ITEM_TIME_STAMP > :itemTimeStamp ");
        lastRanCondtion.add(" ITEM_CST_TIME_STAMP > :cstTimeStamp ");

        sql.append(" AND ( ");
        sql.append(String.join(" OR ", lastRanCondtion));
        sql.append("  )");

        Session session = null;
        List<Object[]> hostItemMasters;
        try {
            session = sessionFactory.openSession();

            // Validate the SQL query for security
            SqlValidationResult sqlValidationResult = SqlSecurityUtil.validateSelectQuery(sql.toString());
            if (!sqlValidationResult.isValid()) {
                logger.error("SQL validation failed: Database operation blocked due to invalid query content or security violation: {}", sqlValidationResult.getMessage());
                throw new IllegalArgumentException("Invalid SQL query: " + sqlValidationResult.getMessage());
            }

            NativeQuery query = session.createNativeQuery(sqlValidationResult.getSanitizedQuery());
            if (!agentOptions.companyID.isEmpty()) {
                query.setParameterList("hostOrganizationFilter", agentOptions.companyID.split(";"));
            }

            Map<String, Object> queryParams = new HashMap<>();
            queryParams.put("partTimeStamp", partLastRan);
            queryParams.put("itemTimeStamp", itemLastRan);
            queryParams.put("cstTimeStamp", cstLastRan);

            hostItemMasters = getQueryResultFromERP(query, queryParams, agentInfo);
        } finally {
            if(session != null) {
                session.close();
            }
        }
        return  hostItemMasters;
    }

    public List<Object[]> getHostDepartmentRecords(SessionFactory sessionFactory, DeltekToQAOptions agentOptions, String viewName,
                                                   Date lastRan, AgentInfoDTO agentInfo) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("select " +
                " TIME_STAMP,\n" +
                " DEPT_NUMBER,\n" +
                " DEPT_CODE,\n" +
                " DEPT_NAME,\n" +
                " HOST_ORGANIZATION,\n" +
                " ORG_ID " +
                " from ");
        sql.append(viewName);
        sql.append(" where HOST_ORGANIZATION IN (:companyIdFilter) ");
        addOrganizationIdFilter(agentOptions, sql, agentInfo);
        sql = appendLastRun(sql);
        Session session = null;
        List<Object[]> departmentRecords;
        try {
            session = sessionFactory.openSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameterList("companyIdFilter", agentOptions.companyID.split(";"));
            setOrganizationIdFilterParameter(agentOptions, query);
            departmentRecords = getQueryResultFromERP(query, lastRan, agentInfo);
        } finally {
            if(session != null) {
                session.close();
            }
        }
        return departmentRecords;
    }
    String getSelectedColumnsForPersonnel() {
        String columns = " ";
               columns += "EMPL_TIME_STAMP,";  //0
               columns += "PHONE_TIME_STAMP,";
               columns += "LAB_TIME_STAMP,";
               columns += "TM_AC_RECORD,";
               columns += "PERSONNEL_ID,";   // 4
               columns += "FIRSTNAME,";
               columns += "MIDDLE_INITIAL,";
               columns += "LASTNAME,";
               columns += "EMAIL,";         //8
               columns += "DATE_HIRED,";
               columns += "PHONE,";
               columns += "PHONE_EXTENSION,";
               columns += "PERSONNEL_TYPE,"; //12
               columns += "PERSONNEL_CLASS,";
               columns += "LOGINID,";
               columns += "HOST_ORGANIZATION,";
               columns += "R_STATUS,";
               columns += "SUPERVISOR,";
               columns += "DEPT_NUM,";
               columns += "ORG_ID,";         //19
                columns += "TIPQA_VIEW_VERSION";
        return columns;
    }

    public List<Object[]> getPersonnelData(String viewName, Date lastRan, DeltekToQAOptions agentOptions, SessionFactory sessionFactoryDeltek,
                                           AgentInfoDTO agentInfo) {
        List<Object[]> personnelData = new ArrayList();
        Session session = null;

        try{
            StringBuilder sql = new StringBuilder(1024);
            sql.append("select ");
            sql.append(getSelectedColumnsForPersonnel());
            sql.append( " from ");
            sql.append(viewName);
            sql.append(" where HOST_ORGANIZATION IN (:companyIdFilter) ");
            addOrganizationIdFilter(agentOptions, sql, agentInfo);
            sql.append(" and (EMPL_TIME_STAMP > :lastRan)  ");

            session = sessionFactoryDeltek.openSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameterList("companyIdFilter", agentOptions.companyID.split(";"));
            setOrganizationIdFilterParameter(agentOptions, query);
            personnelData = getQueryResultFromERP(query, lastRan, agentInfo);

        } finally {
            if(session != null) {
                session.close();
            }
        }
         return personnelData;
    }

    public List<Object[]> getASLData(String viewName, Date lastRan, DeltekToQAOptions agentOptions,
                                     SessionFactory sessionFactoryDeltek, AgentInfoDTO agentInfo) {
        List<Object[]> aslData = new ArrayList();
        Session session = null;

        try{
            StringJoiner sql = new StringJoiner(" ");
            sql.add("SELECT SUPPLIER_NUMBER, PART_NUMBER, SUPPLIER_STATUS, SITE_CODE, TIME_STAMP, HOST_ORGANIZATION")
                    .add(" FROM ")
                    .add(viewName)
                    .add(" WHERE 1=1");
            String[] organizationFilter = getOrganizationIDFilters(agentOptions);
            addHostOrganizationFilter(agentOptions, sql, "");
            appendLastRun(sql);
            session = sessionFactoryDeltek.openSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            addOrganizationQueryParamValue(agentOptions, query, organizationFilter);
            aslData = getQueryResultFromERP(query, lastRan, agentInfo);

        } finally {
            if(session != null) {
                session.close();
            }
        }
         return aslData;
    }
    public List<Object[]> getCustomerData(String viewName, Date lastRan, DeltekToQAOptions agentOptions,
                                          SessionFactory sessionFactoryDeltek, AgentInfoDTO agentInfo) {
        List<Object[]> customerData = new ArrayList();
        Session session = null;

        try{
            StringJoiner sql = new StringJoiner(" ");
            sql.add(" SELECT CUSTOMER_NUMBER, HOST_CUSTOMER_ID, CUSTOMER_NAME, HOST_ORGANIZATION, TIME_STAMP ")
                    .add(" FROM ")
                    .add(viewName)
                    .add(" WHERE 1=1 ");
            String[] organizationFilter = getOrganizationIDFilters(agentOptions);
            addHostOrganizationFilter(agentOptions, sql, "");
            appendLastRun(sql);
            session = sessionFactoryDeltek.openSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            addOrganizationQueryParamValue(agentOptions, query, organizationFilter);
            customerData = getQueryResultFromERP(query, lastRan, agentInfo);

        } finally {
            if(session != null) {
                session.close();
            }
        }
        return customerData;
    }
    public List<Object[]> getCustomerSiteData(String viewName, Date lastRan, DeltekToQAOptions agentOptions,
                                              SessionFactory sessionFactoryDeltek, AgentInfoDTO agentInfo) {
        List<Object[]> customerSiteData = new ArrayList();
        Session session = null;

        try{
            StringJoiner sql = new StringJoiner(" ");
            sql.add("SELECT CUSTOMER_NUMBER, HOST_ADDRESS_ID, ADDRESS1, ADDRESS2, ADDRESS3, ADDRESS4, CITY, STATE")
                        .add(", COUNTY, PROVINCE, COUNTRY, POSTAL_CODE, LOCATION, PHONE_NUMBER, FAX_NUMBER, EMAIL_ADDRESS, INSTITUTION")
                        .add(", USE_FOR_COMPLAINT_REPORT, HOST_ORGANIZATION, TIME_STAMP")
                        .add(" FROM ")
                        .add(viewName)
                        .add(" WHERE 1=1");
            String[] organizationFilter = getOrganizationIDFilters(agentOptions);
            addHostOrganizationFilter(agentOptions, sql, "");
            appendLastRun(sql);
            session = sessionFactoryDeltek.openSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            addOrganizationQueryParamValue(agentOptions, query, organizationFilter);
            customerSiteData = getQueryResultFromERP(query, lastRan, agentInfo);

        } finally {
            if(session != null) {
                session.close();
            }
        }
         return customerSiteData;
    }
    public StgPersonnel getStgPersonnelObject(Object[] queryResult, AgentInfoDTO agentInfo) throws Exception {
        StgPersonnel stgPersonnel = new StgPersonnel();

        stgPersonnel.generateDefaultValues(agentInfo);
        stgPersonnel.setDfltBusinessUnit(agentInfo.getBusinessUnit());
        stgPersonnel.setTmAcRecord("T");
        stgPersonnel.setShowStatus("F");
        stgPersonnel.setReceiveAmEmail("F");
        stgPersonnel.setReceiveCaEmail("F");
        stgPersonnel.setReceiveChEmail("F");
        stgPersonnel.setReceiveDmEmail("F");
        stgPersonnel.setReceiveNcEmail("F");
        stgPersonnel.setReceiveTmEmail("F");
        stgPersonnel.setReceiveSprEmail("F");
        stgPersonnel.setReceiveRiEmail("F");
        stgPersonnel.setReceiveGtEmail("F");
        stgPersonnel.setReceiveFmeEmail("F");
        stgPersonnel.setReceiveRskEmail("F");
        stgPersonnel.setReceiveCmEmail("F");
        stgPersonnel.setReceiveApqEmail("F");
        stgPersonnel.setReceiveSfeEmail("F");

        stgPersonnel.setTmAcRecord(Objects.toString(queryResult[3], null));
        stgPersonnel.setValidDl("F");
        stgPersonnel.setDevPlanCreated("F");
        stgPersonnel.setPersonnelId(Objects.toString(queryResult[4], null));
        stgPersonnel.setFirstname(Objects.toString(queryResult[5], null));
        stgPersonnel.setMiddleInitial(Objects.toString(queryResult[6], null));
        stgPersonnel.setLastname(Objects.toString(queryResult[7], null));
        stgPersonnel.setEmail(Objects.toString(queryResult[8], null));
        stgPersonnel.setDateHired((Date) queryResult[9]);
        stgPersonnel.setPhone(Objects.toString(queryResult[10], null));
        stgPersonnel.setPhoneExtension(Objects.toString(queryResult[11], null));
        stgPersonnel.setPersonnelType(Objects.toString(queryResult[12], null));
        stgPersonnel.setPersonnelClass(Objects.toString(queryResult[13], null));
        stgPersonnel.setLoginid(Objects.toString(queryResult[14], null));
        stgPersonnel.setHostLastImportDate(dateUtils.getCurrentUTCDate());

        stgPersonnel.setHostOrganization(Objects.toString(queryResult[15], null));
        String rStatus = Objects.toString(queryResult[16], null);
        stgPersonnel.setTransType("I".equals(rStatus) ? "D" : "A");

        return stgPersonnel;
     }
    public StgPersonnelBum getStgPersonnelBumObject(Object[] queryResult, AgentInfoDTO agentInfo) throws Exception {
        StgPersonnelBum stgPersonnelBum = new StgPersonnelBum();

        stgPersonnelBum.setrStatus("A");
        stgPersonnelBum.setTransType("A");
        stgPersonnelBum.setBusinessUnit(agentInfo.getBusinessUnit());
        stgPersonnelBum.setAcAllowBuAccess((queryResult[16].toString().equals("A")) ? "T" : "F");
        stgPersonnelBum.setTmAllowBuAccess((queryResult[16].toString().equals("A")) ? "T" : "F");
        stgPersonnelBum.setTmSupervisor(Objects.toString(queryResult[17], null));
        stgPersonnelBum.setDeptNum(Objects.toString(queryResult[18], null));
        stgPersonnelBum.setInstructor("F");
        stgPersonnelBum.setLoginid(Objects.toString(queryResult[14], null));
        stgPersonnelBum.setInstructor("F");
        stgPersonnelBum.setShowPartCost("F");
        stgPersonnelBum.setProjectAccess("D");
        stgPersonnelBum.setPrintPartCost("F");
        stgPersonnelBum.setAcTrace("F");
        stgPersonnelBum.setAmTrace("F");
        stgPersonnelBum.setCaTrace("F");
        stgPersonnelBum.setChTrace("F");
        stgPersonnelBum.setDmTrace("F");
        stgPersonnelBum.setGtTrace("F");
        stgPersonnelBum.setIpTrace("F");
        stgPersonnelBum.setNcTrace("F");
        stgPersonnelBum.setPsTrace("F");
        stgPersonnelBum.setRiTrace("F");
        stgPersonnelBum.setSnTrace("F");
        stgPersonnelBum.setSpcTrace("F");
        stgPersonnelBum.setSrTrace("F");
        stgPersonnelBum.setTmTrace("F");
        stgPersonnelBum.setSprTrace("F");
        stgPersonnelBum.setSfeTrace("F");

        stgPersonnelBum.setPersonnelId(Objects.toString(queryResult[4], null));

        String rStatus = Objects.toString(queryResult[16], null);
        stgPersonnelBum.setTransType("I".equals(rStatus) ? "D" : "A");

        stgPersonnelBum.setHostLastImportDate(dateUtils.getCurrentUTCDate());

        return stgPersonnelBum;
     }

    public List<Object[]> getHostWorkOrder(SessionFactory sessionFactory, DeltekToQAOptions agentOptions,
                                            String viewName, Date lastRan, String workOrder, AgentInfoDTO agentInfo, boolean CmpUpdate) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT WORK_ORDER, " +
                "PART_NUMBER, " +
                "ORDER_QTY, " + //BUILD_QTY
                "PROJECT, " +
                "JOB_DATE, " +
                "SCH_COMPLETE_DATE, " +
                "PLANNER, " +
                "PART_REVISION, " +
                "PART_STD_COST, " +
                "TIME_STAMP, " +
                "PART_REVISION_CTRLD, " +
                "DATE_COMPLETED, " +
                "CONFIG_EFF_DATE, " +
                "BOM_CONFIG_ID, " +
                "HOST_ORGANIZATION, " +
                "TRANS_TYPE, " +
                "WORK_SUPERVISOR, " +
                "WORK_ORDER_STATUS, " +
                "ROUTE_TYPE, " +
                "ROUTE_RELEASED, " +
                "ROUTE_NUMBER, " +
                "ORG_ID, " +
                "ORG_ABBRV_CD, " +
                "WAREHOUSE, " +
                "WHSE_ID, " +
                "WORK_ORDER_TYPE, " +
                "BOM_MEMO_TEXT, " +
                "BLD_INVT_ABBRV, " +
                "BLD_PROJ_ABBRV, " +
                "SASY_INVT_ABBRV, " +
                "RM_INVT_ABBRV, " +
                "CS_INVT_ABBRV, " +
                "HOST_ORDER_PRIORITY_NO FROM ");
        sql.append(viewName);
        sql.append(" WHERE 1=1 ");
        if (!isNull(workOrder)) {
            sql.append("AND WORK_ORDER = :workOrder ");
        }

        if (!agentOptions.companyID.isEmpty()) {
            sql.append("AND HOST_ORGANIZATION IN (:orgIds) ");
        }

        if (CmpUpdate) {
            sql.append(" AND WORK_ORDER_STATUS IN ('CMP','CLS') ");
        }

        sql = appendLastRun(sql);
        addOrganizationIdFilter(agentOptions, sql, agentInfo);
        addWareHouseFilter(agentOptions, sql);
        logger.trace("Deltek Work order SQL : "+sql);
        Session session = null;
        List<Object[]> hostWorkOrders;
        try {
            session = sessionFactory.openSession();
            NativeQuery query = session.createNativeQuery(sql.toString());

            if (!isNull(workOrder)) {
                query.setParameter("workOrder", workOrder);
            }
            if (!agentOptions.companyID.isEmpty()) {
                query.setParameterList("orgIds", getOrganizationIDFilters(agentOptions));
            }

            setOrganizationIdFilterParameter(agentOptions, query);
            setWareHouseFilterParameter(agentOptions, query);
            hostWorkOrders = getQueryResultFromERP(query, lastRan, agentInfo);
        } finally {
            if(session != null) {
                session.close();
            }
        }
        return hostWorkOrders;
    }

    public List<Object[]> getHostWoOperations(SessionFactory sessionFactory, DeltekToQAOptions agentOptions,
                                               String viewName, Date lastRan, AgentInfoDTO agentInfo) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("select TIME_STAMP, " +
                "HOST_ORGANIZATION, " +
                "MO_ROUT_LN_KEY, " +
                "ROUT_LN_KEY, " +
                "PART_KEY, " +
                "OP_CONTROL_INSPECTION, " +
                "OP_CONTROL_MANUFACTURING, " +
                "OP_CONTROL_OSP, " +
                "WORK_ORDER, " +
                "OPERATION_CODE, " +
                "STEP_ORDER, " +
                "STEP_ORDER_SUB, " +
                "OPERATION_HOURS, " +
                "WORK_CENTER, " +
                "ROUTE_CODE, " +
                "STEP_ORDER_DESC, " +
                "MRP_ROUTE_REV, " +
                "REWORK_STEP, " +
                "ORG_ID, " +
                "ORG_ABBRV_CD, " +
                "WHSE_ID from  ");
        sql.append(viewName);
        sql.append(" WHERE 1=1 ");
        addHostOrganizationFilter(agentOptions, sql);
        sql = appendLastRun(sql);
        addOrganizationIdFilter(agentOptions, sql, agentInfo);
        addWareHouseFilter(agentOptions, sql);
        Session session = null;
        List<Object[]> hostWoOperations;
        try {
            session = sessionFactory.openSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            addHostOrganizationQueryParamValue(agentOptions, query);

            setOrganizationIdFilterParameter(agentOptions, query);
            setWareHouseFilterParameter(agentOptions, query);
            hostWoOperations = getQueryResultFromERP(query, lastRan, agentInfo);
        } finally {
            if(session != null) {
                session.close();
            }
        }
        return  hostWoOperations;
    }

    public List<Object[]> getHostWorkOrderRoutings(SessionFactory sessionFactory, DeltekToQAOptions agentOptions,
                                                   String viewName, String operationStepViewName, Date lastRan, AgentInfoDTO agentInfo) {
        String dbFields =  "TIME_STAMP, " +
                " HOST_ORGANIZATION, " +
                " PART_KEY, " +
                " WORK_ORDER, " +
                " ROUTE_CODE, " +
                " MRP_ROUTE_REV, " +
                " ROUTE_TYPE, " +
                " ROUTE_RELEASED, " +
                " ROUTE_NUMBER, " + // 8
                " ORG_ID, " +
                " ORG_ABBRV_CD, " +
                " WHSE_ID, " +
                " STEP_ORDER, " +
                " OPERATION_CODE ";

        StringBuilder woRoutingSql = new StringBuilder(1024);
        woRoutingSql.append("SELECT ");
        woRoutingSql.append(dbFields);
        woRoutingSql.append(" FROM ( ");
        woRoutingSql.append("select R.*, ROP.STEP_ORDER, ROP.OPERATION_CODE from ");
        woRoutingSql.append(operationStepViewName);
        woRoutingSql.append("  ROP, ");
        woRoutingSql.append(viewName);
        woRoutingSql.append(" R ");
        woRoutingSql.append(" WHERE 1=1 ");
        woRoutingSql.append(" AND ROP.WORK_ORDER = R.WORK_ORDER ");
        woRoutingSql.append(" AND ROP.ROUTE_CODE = R.ROUTE_CODE ");
        woRoutingSql.append(" AND ROP.HOST_ORGANIZATION = R.HOST_ORGANIZATION ");
        if (!agentOptions.companyID.isEmpty()) {
            woRoutingSql.append("AND R.HOST_ORGANIZATION IN (:orgIds) ");
        }

        woRoutingSql.append("AND (R.TIME_STAMP > :lastRan) ");  //or LAST_UPDATE_DATE_SETS > :lastRan
        woRoutingSql.append("AND (ROP.TIME_STAMP > :lastRan) ");

        if (!agentOptions.warehouses.isEmpty()) {
            woRoutingSql.append(" AND R.WHSE_ID IN :warehouseFilter ");
            woRoutingSql.append(" AND R.WHSE_ID = ROP.WHSE_ID ");
        }
        if (agentOptions.organizations != null && !agentOptions.organizations.isEmpty() && agentOptions.NLCharsForOrgFilter != null && agentOptions.NLCharsForOrgFilter > 0) {
            InterfaceProfileToBuDTO interfaceProfile = HostConnectionUtils.getHostInterfaceProfile(agentInfo);
            String databaseType = (interfaceProfile == null) ? null : interfaceProfile.getInterfaceDbType();
            if("MSSQL".equals(databaseType)) {
                woRoutingSql.append(" AND SUBSTRING(R.ORG_ID, 1, "+ agentOptions.NLCharsForOrgFilter +") IN :orgIdFilter ");
                woRoutingSql.append(" AND R.ORG_ID = ROP.ORG_ID ");
            } else {
                woRoutingSql.append(" AND SUBSTR(R.ORG_ID, 1, "+ agentOptions.NLCharsForOrgFilter +") IN :orgIdFilter ");
                woRoutingSql.append(" AND R.ORG_ID = ROP.ORG_ID ");
            }
        } else if (agentOptions.organizations != null && !agentOptions.organizations.isEmpty()) {
            boolean atleastOneActiveOrgExists = false;
            for(OrganizationFilterItem list : agentOptions.organizations) {
                if ("A".equals(list.RSTATUS)) {
                    atleastOneActiveOrgExists = true;
                }
            }
            if(atleastOneActiveOrgExists) {
                woRoutingSql.append(" AND R.ORG_ID IN :orgIdFilter ");
                woRoutingSql.append(" AND R.ORG_ID = ROP.ORG_ID ");
            }
        }

        woRoutingSql.append(") T ");
        woRoutingSql.append("ORDER BY T.HOST_ORGANIZATION, T.ROUTE_CODE, T.WORK_ORDER ");

        Session session = null;
        List<Object[]> hostRoutings;
        try {
            session = sessionFactory.openSession();
            NativeQuery query = session.createNativeQuery(woRoutingSql.toString());
            String[] orgIds = getOrganizationIDFilters(agentOptions);
            if (!agentOptions.companyID.isEmpty()) {
                query.setParameterList("orgIds", orgIds);
            }
            setWareHouseFilterParameter(agentOptions, query);
            setOrganizationIdFilterParameter(agentOptions, query);
            hostRoutings = getQueryResultFromERP(query, lastRan, agentInfo);
        } finally {
            if(session != null) {
                session.close();
            }
        }
        return hostRoutings;
    }

    public List<Object[]> getHostWoBomUppers(SessionFactory sessionFactory, DeltekToQAOptions agentOptions,
                                              String viewName, Date lastRan, AgentInfoDTO agentInfo) {
        StringBuilder woBomUpperSql = new StringBuilder(1024);
        woBomUpperSql.append("SELECT UL_PART_NUMBER, " +
                "UL_PART_REV, " +
                "WORK_ORDER, " +
                "UL_BOM_MTSN, " +
                "ATTACHMENT_GRP, " +
                "TIME_STAMP, " +
                "WHO_MODIFIED, " +
                "HOST_ORGANIZATION, " +
                "BOM_REVISION, " +
                "UL_REV, " +
                "BOM_CONFIG_ID, " +
                "LINE_REPLACEABLE_UNIT, " +
                "CUSTOMER_REPORTABLE, " +
                "UL_PART_PLANNER, " +
                "BOM_MEMO_TEXT, " +
                "ORG_ID, " +
                "ORG_ABBRV_CD, " +
                "WHSE_ID FROM ( ");
        woBomUpperSql.append(" SELECT * from ");
        woBomUpperSql.append(viewName);
        woBomUpperSql.append(" WHERE HOST_ORGANIZATION IN (:orgIds) ");
        woBomUpperSql = appendLastRun(woBomUpperSql);
        addWareHouseFilter(agentOptions, woBomUpperSql);
        addOrganizationIdFilter(agentOptions, woBomUpperSql, agentInfo);
        woBomUpperSql.append(" ) B ORDER BY B.UL_PART_NUMBER, B.UL_PART_REV, B.WORK_ORDER, B.BOM_CONFIG_ID ");

        Session session = null;
        List<Object[]> hostBomUppers;
        try {
            session = sessionFactory.openSession();
            String[] orgIds = getOrganizationIDFilters(agentOptions);
            NativeQuery query = session.createNativeQuery(woBomUpperSql.toString());
            query.setParameterList("orgIds", orgIds);
            setOrganizationIdFilterParameter(agentOptions, query);
            setWareHouseFilterParameter(agentOptions, query);

            hostBomUppers = getQueryResultFromERP(query, lastRan, agentInfo);
        } finally {
            if(session != null) {
                session.close();
            }
        }
        return hostBomUppers;
    }

    public List<Object[]> getHostWorkOrderBomLowers(SessionFactory sessionFactory, DeltekToQAOptions agentOptions,
                                                     String viewName, StgWorkOrder workOrder){
        StringBuilder woBomLowerSql = new StringBuilder(1024);
        woBomLowerSql.append("SELECT LL_ORDER, " +
                "LL_PART_NUMBER, " +
                "LL_PART_REV, " +
                "LL_QUANTITY, " +  //MR.REQD_QTY
                "LL_CUST_CODE ," +
                "LL_REF_DESIGNATOR ," +
                "TRACE_BY_SERIAL_NUMBER ," +
                "TRACE_BY_LOT_CODE ," +
                "TRACE_BY_DATE_CODE ," +
                "TRACE_BY_RECEIVER_NUMBER ," +
                "LL_QTY_TYPE ," + //MR.S_QTY_TYP_CD
                "LL_COMPONENT_FIND_NUMBER, " +
                "LL_COMPONENT_LN_NUMBER, " +
                "LL_COMPONENT_TYPE, " +
                "LL_COMPONENT_RELEASE, " +
                "LL_COMPONENT_RELEASE_DATE, " +
                "LL_COMPONENT_BOM_CONFIG_ID, " +
                "LL_MAKE_BUY, " +
                "LL_EFFECT_START_DATE, " +
                "LL_EFFECT_END_DATE, " +
                "TRACE_BY_UID, " +
                "TRACE_BY_HEAT_CODE, " +
                "TRACE_BY_WORK_ORDER, " +
                "TRACE_BY_SHELF_LIFE, " +
                "LIFE_CYCLE_DURATION, " +
                "TIME_CONTROLLED_ITEM, " +
                "SOFTWARE_REQUIRED, " +
                "ITEM_TYPE, " +
                "SOFTWARE_TYPE, " +
                "PHANTOM_NEXT_ASSEMBLY, " +
                "ECP_NUMBER, " +
                "LL_CUST_MTSN, " +
                "ATTACHMENT_GRP, " +
                "WORK_ORDER, " +
                "HOST_ITEMID, " +
                "CUSTOMER_REPORTABLE, " +
                "LL_PART_PLANNER, " +
                "HOST_ORGANIZATION, " +
                "ORG_ID, " +
                "ORG_ABBRV_CD, " +
                "WHSE_ID, " +
                "INVT_ABBRV_CD, " +
                "LL_LN_KEY, "
                +"LL_HOST_LAST_MODIFIED_DATE  FROM ( ");
        woBomLowerSql.append(" SELECT * FROM  ");
        woBomLowerSql.append(viewName);
        woBomLowerSql.append(" WHERE HOST_ORGANIZATION IN (:orgIds) ");
        woBomLowerSql.append(" AND WORK_ORDER = :workOrder ");
        woBomLowerSql.append(" ) L ");

        Session session = null;
        List<Object[]>  hostBomLowers;
        try {
            session = sessionFactory.openSession();
            NativeQuery woBomLowerQuery = session.createNativeQuery(woBomLowerSql.toString());
            String[] orgIds = getOrganizationIDFilters(agentOptions);
            woBomLowerQuery.setParameterList("orgIds", orgIds);
            woBomLowerQuery.setParameter("workOrder", workOrder.getWorkOrder());
            hostBomLowers = woBomLowerQuery.list();
        } finally {
            if(session != null) {
                session.close();
            }
        }
        return hostBomLowers;
    }


    public List<Object[]> getHostPickLists(SessionFactory sessionFactory, DeltekToQAOptions agentOptions,
                                           String viewName, Date lastRan, AgentInfoDTO agentInfo) {
        StringBuilder woPicklistSql = new StringBuilder(1024);
        woPicklistSql.append("select WORK_ORDER, " +
                "PICKLIST_SEQ_NO, " +
                "COMPONENT, " +
                "COMPONENT_DESC, " +
                "COMPONENT_REV, " +
                "WAREHOUSE, " +
                "OPERATION, " +
                "FLOOR_STOCK_CODE, " +
                "STOCK_LOCATION, " +
                "QTY_REQUIRED, " +
                "QTY_ISSUED, " +
                "BATCH_LOT_CODE, " +
                "DATE_CODE, " +
                "RECEIVER_NUMBER, " +
                "SERIAL_NUMBER, " +
                "TIME_STAMP, " +
                "HOST_ORGANIZATION, " +
                "ORG_ID, " +
                "ORG_ABBRV_CD, " +
                "WHSE_ID from ");
        woPicklistSql.append(viewName);
        woPicklistSql.append(" WHERE 1=1 ");
        woPicklistSql = appendLastRun(woPicklistSql);
        addHostOrganizationFilter(agentOptions, woPicklistSql);
        addWareHouseFilter(agentOptions, woPicklistSql);
        addOrganizationIdFilter(agentOptions, woPicklistSql, agentInfo);
        woPicklistSql.append(" ORDER BY WORK_ORDER ");
        List<Object[]> pickListRecords;
        Session session = null;
        try {
            session = sessionFactory.openSession();
            NativeQuery query = session.createNativeQuery(woPicklistSql.toString());
            addHostOrganizationQueryParamValue(agentOptions, query);
            setWareHouseFilterParameter(agentOptions, query);
            setOrganizationIdFilterParameter(agentOptions, query);
            pickListRecords = getQueryResultFromERP(query, lastRan, agentInfo);
        } finally {
            if(session != null) {
                session.close();
            }
        }
        return pickListRecords;
    }

    public List<Object[]> getRoutingDataFromView(List<String> viewNames, Date lastRan, DeltekToQAOptions agentOptions,
                                                 SessionFactory sessionFactoryDeltek, AgentInfoDTO agentInfo) {
        Session session = null;
        List<Object[]> result;

        StringJoiner sql = new StringJoiner("");

        String routeViewName = viewNames.get(0);
        String operationViewName = viewNames.get(1);

        sql.add("Select ");
        sql.add(routeViewName + ".TIME_STAMP, " );
        sql.add(routeViewName + ".HOST_ORGANIZATION, " );
        sql.add(routeViewName + ".PART_KEY, " );
        sql.add(routeViewName + ".ROUTE_CODE, " );
        sql.add(routeViewName + ".ROUTE_DESC, " );
        sql.add(routeViewName + ".MRP_ROUTE_REV, " );
        sql.add(routeViewName + ".ROUTE_TYPE, " );
        sql.add(routeViewName + ".ROUTE_RELEASED, " );
        sql.add(routeViewName + ".ROUTE_NUMBER, " );
        sql.add(routeViewName + ".ORG_ID, " );
        sql.add(routeViewName + ".ORG_ABBRV_CD, " );
        sql.add(operationViewName + ".STEP_ORDER, ");
        sql.add(operationViewName + ".OPERATION_CODE, ");
        sql.add(operationViewName + ".STEP_ORDER_SUB, " );
        sql.add(operationViewName + ".WORK_CENTER, " );
        sql.add(operationViewName + ".STEP_ORDER_DESC, " );
        sql.add(operationViewName + ".OPERATION_HOURS ");
        sql.add(" FROM ");
        sql.add(routeViewName);
        sql.add(" JOIN ");
        sql.add(operationViewName);
        sql.add(" ON ");
        sql.add(getViewJoinString(routeViewName, operationViewName, "ROUTE_CODE"));
        sql.add(" AND ");
        sql.add(getViewJoinString(routeViewName, operationViewName, "HOST_ORGANIZATION"));
        sql.add(" AND ");
        sql.add(getViewJoinString(routeViewName, operationViewName, "ROUTE_NUMBER"));
        sql.add(" AND ");
        sql.add(getViewJoinString(routeViewName, operationViewName, "MRP_ROUTE_REV"));
        sql.add(" WHERE 1 = 1 ");

        setLastRunFilter(sql, viewNames.get(0));
        addHostOrganizationFilter(agentOptions, sql, viewNames.get(0));

        try {
            session = sessionFactoryDeltek.openSession();
            result = runQueryToRetrieveDataFromView(session, sql.toString(), lastRan, agentOptions, agentInfo);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return result;
    }

    public List<Object[]> getOperationsDataFromView(String viewName, Date lastRan, DeltekToQAOptions agentOptions,
                                                    SessionFactory sessionFactoryDeltek, AgentInfoDTO agentInfo) {
        Session session = null;
        List<Object[]> result;

        StringJoiner sql = new StringJoiner("");

        sql.add("Select ");
        sql.add(viewName + ".TIME_STAMP, ");
        sql.add(viewName + ".HOST_ORGANIZATION, ");
        sql.add(viewName + ".OPERATION_CODE, ");
        sql.add(viewName + ".OPERATION_DESC, ");
        sql.add(viewName + ".OP_CONTROL_INSPECTION, ");
        sql.add(viewName + ".OP_CONTROL_MANUFACTURING, ");
        sql.add(viewName + ".OP_CONTROL_OSP ");
        sql.add(" FROM ");
        sql.add(viewName);
        sql.add(" WHERE 1 = 1 ");

        setLastRunFilter(sql, viewName);
        addHostOrganizationFilter(agentOptions, sql, viewName);

        try {
            session = sessionFactoryDeltek.openSession();
            result = runQueryToRetrieveDataFromView(session, sql.toString(), lastRan, agentOptions, agentInfo);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return result;
    }

    private List<Object[]> runQueryToRetrieveDataFromView(Session session, String sql, Date lastRan, DeltekToQAOptions agentOptions,
                                                          AgentInfoDTO agentInfo){
        String[] organizationFilter = getOrganizationIDFilters(agentOptions);
        NativeQuery query = session.createNativeQuery(sql);
        addOrganizationQueryParamValue(agentOptions, query, organizationFilter);
        return getQueryResultFromERP(query, lastRan, agentInfo);
    }

    private String getViewJoinString(String viewName1, String viewName2, String columnName ){
        return viewName1 + "." + columnName + " = " + viewName2 + "." + columnName;
    }
    String getColumnListForVendor() {
        String columns = " ";
        columns += " TIME_STAMP, ";
        columns += " V_NUMBER, ";
        columns += " V_NAME, ";
        columns += " V_TYPE, ";
        columns += " HOST_ORGANIZATION ";

        return columns;
    }

    public List<Object[]> getVendorData(String viewName, Date lastRan, DeltekToQAOptions agentOptions,
                                        SessionFactory sessionFactoryDeltek, AgentInfoDTO agentInfo) {
        List<Object[]> vendorData = new ArrayList();
        Session session = null;

        try{
            StringJoiner sql = new StringJoiner(" ");
            sql.add("SELECT ")
                    .add(getColumnListForVendor())
                    .add(" FROM ")
                    .add(viewName)
                    .add(" WHERE 1=1 ");

            String[] organizationFilter = getOrganizationIDFilters(agentOptions);
            sql.add(" AND ( upper(HOST_ORGANIZATION) in :hostOrganizationFilter or  upper(HOST_ORGANIZATION) is NULL )");
            appendLastRun(sql);
            session = sessionFactoryDeltek.openSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            addOrganizationQueryParamValue(agentOptions, query, organizationFilter);

            vendorData = getQueryResultFromERP(query, lastRan, agentInfo);

        } finally {
            if(session != null) {
                session.close();
            }
        }
         return vendorData;
    }

    String getColumnListForVendorSite() {
        String columns = " ";
        columns += " V_NUMBER, ";
        columns += " SITE_CODE, ";
        columns += " ADD1, ";
        columns += " ADD2, ";
        columns += " ADD3, ";
        columns += " CITY, ";
        columns += " STATE, ";
        columns += " ZIP, ";
        columns += " PROVINCE, ";
        columns += " COUNTY, ";
        columns += " COUNTRY, ";
        columns += " PHONE, ";
        columns += " FAX, ";
        columns += " WWW, ";
        columns += " CONTACT1, ";
        columns += " CONTACT1_PHONE, ";
        columns += " CONTACT1_EMAIL, ";
        columns += " CONTACT2, ";
        columns += " CONTACT2_PHONE, ";
        columns += " CONTACT2_EMAIL, ";
        columns += " USE_FOR_REPORTS, ";
        columns += " HOST_ORGANIZATION, ";
        columns += " TIME_STAMP ";

        return columns;
    }

    public List<Object[]> getVendorSiteData(String viewName, Date lastRan, DeltekToQAOptions agentOptions,
                                            SessionFactory sessionFactoryDeltek, AgentInfoDTO agentInfo) {
        List<Object[]> vendorSiteData = new ArrayList();
        Session session = null;

        try{
            StringJoiner sql = new StringJoiner(" ");
            sql.add("SELECT ")
                    .add(getColumnListForVendorSite())
                    .add(" FROM ")
                    .add(viewName)
                    .add(" WHERE 1=1 ");

            String[] organizationFilter = getOrganizationIDFilters(agentOptions);
            sql.add(" AND ( upper(HOST_ORGANIZATION) in :hostOrganizationFilter or  upper(HOST_ORGANIZATION) is NULL )");
            appendLastRun(sql);
            session = sessionFactoryDeltek.openSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            addOrganizationQueryParamValue(agentOptions, query, organizationFilter);
            vendorSiteData = getQueryResultFromERP(query, lastRan, agentInfo);

        } finally {
            if(session != null) {
                session.close();
            }
        }
         return vendorSiteData;
    }

    public List<Object[]> getBOMDataFromView(String viewName, Date lastRan, DeltekToQAOptions agentOptions,
                                             SessionFactory sessionFactoryDeltek, AgentInfoDTO agentInfo) {
        Session session = null;
        List<Object[]> result;

        StringJoiner sql = new StringJoiner("");

        sql.add("Select ");
        sql.add("TIME_STAMP, ");
        sql.add("UL_PART_NUMBER, ");
        sql.add("UL_PART_REV, ");
        sql.add("LL_ORDER, ");
        sql.add("LL_PART_NUMBER, ");
        sql.add("LL_PART_REV, ");
        sql.add("LL_QUANTITY, ");
        sql.add("LL_QTY_TYPE, ");
        sql.add("LL_CUST_CODE, ");
        sql.add("LL_REF_DESIGNATOR, ");
        sql.add("TRACE_BY_SERIAL_NUMBER, ");
        sql.add("TRACE_BY_LOT_CODE, ");
        sql.add("TRACE_BY_DATE_CODE, ");
        sql.add("TRACE_BY_RECEIVER_NUMBER, ");
        sql.add("LL_COMPONENT_FIND_NUMBER, ");
        sql.add("LL_COMPONENT_LN_NUMBER, ");
        sql.add("LL_COMPONENT_TYPE, ");
        sql.add("LL_COMPONENT_RELEASE, ");
        sql.add("LL_COMPONENT_RELEASE_DATE, ");
        sql.add("LL_COMPONENT_BOM_CONFIG_ID, ");
        sql.add("LL_MAKE_BUY, ");
        sql.add("LL_EFFECT_START_DATE, ");
        sql.add("LL_EFFECT_END_DATE, ");
        sql.add("WORK_ORDER, ");
        sql.add("HOST_ORGANIZATION, ");
        sql.add("BOM_MEMO_TEXT, ");
        sql.add("BOM_LN_KEY ");
        sql.add(" FROM ");
        sql.add(viewName);
        sql.add(" WHERE 1 = 1 ");

        setLastRunFilter(sql, viewName);
        addHostOrganizationFilter(agentOptions, sql, viewName);

        try {
            session = sessionFactoryDeltek.openSession();
            result = runQueryToRetrieveDataFromView(session, sql.toString(), lastRan, agentOptions, agentInfo);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return result;
    }

    public List<Object []> getHostWorkCenters(SessionFactory sessionFactory, DeltekToQAOptions agentOptions,
                                               String viewName, Date lastRan, AgentInfoDTO agentInfo) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("select TIME_STAMP, " +
                "HOST_ORGANIZATION, " +
                "ORG_ID, " +
                "ORG_ABBRV_CD, " +
                "WORK_CENTER, " +
                "WC_DESC, " +
                "WC_TYPE_CD from ");
        sql.append(viewName);
        sql.append(" where 1=1 ");
        addHostOrganizationFilter(agentOptions, sql);
        if (agentOptions.allowOrgIdFilteringWorkCenter) {
            addOrganizationIdFilter(agentOptions, sql, agentInfo);
        }
        sql = appendLastRun(sql);

        Session session = null;
        List<Object[]> hostWorkCenters;
        try {
            session = sessionFactory.openSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            addHostOrganizationQueryParamValue(agentOptions, query);
            if (agentOptions.allowOrgIdFilteringWorkCenter) {
                setOrganizationIdFilterParameter(agentOptions, query);
            }
            hostWorkCenters = getQueryResultFromERP(query, lastRan, agentInfo);
        } finally {
            if(session != null) {
                session.close();
            }
        }
        return hostWorkCenters;
    }


String appendLastRunForPoLineItem(Date poLineTimeStamp, Date hrdNoteTimeStamp, Date lnNoteTimeStamp){
        String sqlString = " ";
        Boolean add = false;
        if(!isNull(poLineTimeStamp)) {
            sqlString += "  PO_LN_TIME_STAMP > :poLineTimeStamp OR";
            add = true;
        }
        if(!isNull(hrdNoteTimeStamp)) {
            sqlString += "  PO_HDR_NOTES_TIME_STAMP > :hrdNoteTimeStamp OR";
            add = true;
        }
        if(!isNull(lnNoteTimeStamp)) {
            sqlString += "  PO_LN_NOTES_TIME_STAMP > :lnNoteTimeStamp OR";
            add = true;
        }
        if(add) {
            sqlString = "AND ( " + sqlString;
            sqlString += " 1=0 ) ";
        } else {
            sqlString = " ";
        }

        return sqlString;
    }
    String columnListForPoLineItem() {
        String columns = "";
        columns += " PO_LN_TIME_STAMP, ";
        columns += " PO_HDR_NOTES_TIME_STAMP, ";
        columns += " PO_LN_NOTES_TIME_STAMP, ";
        columns += " PO_NUMBER, ";
        columns += " RELEASE_NUM, ";
        columns += " PO_LINE, ";
        columns += " SHIPMENT_NUM, ";
        columns += " SHIPMENT_QTY, ";
        columns += " SCHEDULE_DATE, ";
        columns += " DATE_MRP_NEEDED, ";
        columns += " DATE_ORG_PROMISED, ";
        columns += " PART_NUMBER, ";
        columns += " PART_REVISION, ";
        columns += " SUPPLIER, ";
        columns += " PO_LINE_STATUS, ";
        columns += " INSP_REQUIRED, ";
        columns += " PURCHASE_HEADER_TEXT, ";
        columns += " PURCHASE_TEXT, ";
        columns += " PURCHASE_TYPE, ";
        columns += " CONTRACT_HEADER, ";
        columns += " CONTRACT_LINE_ITEM, ";
        columns += " PRIORITY_RATING, ";
        columns += " PO_LINE_TYPE, ";
        columns += " HOST_ORGANIZATION, ";
        columns += " MFG_PART_NUMBER, ";
        columns += " SUPPLIER_PART_NUMBER, ";
        columns += " WHSE_ID, ";
        columns += " SITE_CODE, ";
        columns += " TIPQA_VIEW_VERSION ";
        return columns;
    }
public List<Object[]> getPOLineItemData(String viewName, Date poLineTimeStamp, Date hrdNoteTimeStamp, Date lnNoteTimeStamp,
                                        DeltekToQAOptions agentOptions, SessionFactory sessionFactoryDeltek, AgentInfoDTO agentInfo) {
        List<Object[]> poLineItemData = new ArrayList();
        Session session = null;

        try{
            StringJoiner sql = new StringJoiner(" ");
            sql.add(" select ");
            sql.add(columnListForPoLineItem());
            sql.add(" from ");
            sql.add(viewName);
            sql.add(" where PO_LINE_TYPE in :poLineTypes ");


            addWareHouseFilter(agentOptions, sql);
            addHostOrganizationFilter(agentOptions, sql,"");
            sql.add(appendLastRunForPoLineItem(poLineTimeStamp,hrdNoteTimeStamp,lnNoteTimeStamp));

            session = sessionFactoryDeltek.openSession();

            // Validate the SQL query for security
            SqlValidationResult sqlValidationResult = SqlSecurityUtil.validateSelectQuery(sql.toString());
            if (!sqlValidationResult.isValid()) {
                logger.error("SQL validation failed: Database operation blocked due to invalid query content or security violation: {}", sqlValidationResult.getMessage());
                throw new IllegalArgumentException("Invalid SQL query: " + sqlValidationResult.getMessage());
            }

            NativeQuery query = session.createNativeQuery(sqlValidationResult.getSanitizedQuery());

            String[] poLineTypes = agentOptions.pOLineTypes.split(";");
            String[] organizationFilter = getOrganizationIDFilters(agentOptions);
            addOrganizationQueryParamValue(agentOptions, query, organizationFilter);
            setWareHouseFilterParameter(agentOptions, query);
            query.setParameterList("poLineTypes", poLineTypes);

            Map<String, Object> queryParams = new HashMap<>();
            queryParams.put("poLineTimeStamp", poLineTimeStamp);
            queryParams.put("hrdNoteTimeStamp", hrdNoteTimeStamp);
            queryParams.put("lnNoteTimeStamp", lnNoteTimeStamp);

            poLineItemData = getQueryResultFromERP(query, queryParams, agentInfo);

        } finally {
            if(session != null) {
                session.close();
            }
        }
         return poLineItemData;
    }
    String getColumnListForPoLineClause() {
        String columns = "";
        columns += " PO_LN_CLAUSE_TIME_STAMP, ";
        columns += " PO_NUMBER, ";
        columns += " PO_LINE, ";
        columns += " RELEASE_NUM, ";
        columns += " CLAUSE_CODE, ";
        columns += " HOST_ORGANIZATION, ";
        columns += " TIPQA_VIEW_VERSION ";

        return columns;
    }
    String getColumnListForPoClause() {
        String columns = "";
        columns += " CLAUSE_CODE, ";
        columns += " CLAUSE_DESC, ";
        columns += " CLAUSE_TEXT, ";
        columns += " R_STATUS, ";
        columns += " HOST_ORGANIZATION, ";
        columns += " HOST_LAST_MODIFIED_DATE, ";
        columns += " TIPQA_VIEW_VERSION ";

        return columns;
    }
    public List<Object[]> getPOLineClauseData(String viewName, Date poLineClauseTimeStamp, DeltekToQAOptions agentOptions,
                                              SessionFactory sessionFactoryDeltek, AgentInfoDTO agentInfo) {
        List<Object[]> poLineClauseData = new ArrayList();
        Session session = null;

        try{
            StringJoiner sql = new StringJoiner(" ");
            sql.add(" select ");
            sql.add(getColumnListForPoLineClause());
            sql.add(" from ");
            sql.add(viewName);
            sql.add(" where PO_LINE_TYPE in :poLineTypes ");

            addWareHouseFilter(agentOptions, sql);
            addHostOrganizationFilter(agentOptions, sql, "");
            sql.add(" AND PO_LN_CLAUSE_TIME_STAMP > :poLineClauseTimeStamp ");

            session = sessionFactoryDeltek.openSession();

            // Validate the SQL query for security
            SqlValidationResult sqlValidationResult = SqlSecurityUtil.validateSelectQuery(sql.toString());
            if (!sqlValidationResult.isValid()) {
                logger.error("SQL validation failed: Database operation blocked due to invalid query content or security violation: {}", sqlValidationResult.getMessage());
                throw new IllegalArgumentException("Invalid SQL query: " + sqlValidationResult.getMessage());
            }

            NativeQuery query = session.createNativeQuery(sqlValidationResult.getSanitizedQuery());

            String[] poLineTypes = agentOptions.pOLineTypes.split(";");
            String[] organizationFilter = getOrganizationIDFilters(agentOptions);
            addOrganizationQueryParamValue(agentOptions, query, organizationFilter);
            setWareHouseFilterParameter(agentOptions, query);
            query.setParameterList("poLineTypes", poLineTypes);
            Map<String, Object> queryParams = new HashMap<>();
            queryParams.put("poLineClauseTimeStamp", poLineClauseTimeStamp);
            poLineClauseData = getQueryResultFromERP(query, queryParams, agentInfo);

        } finally {
            if(session != null) {
                session.close();
            }
        }
         return poLineClauseData;
    }

    public List<Object[]> getPoClauseData(String viewName, Date stdTextTimeStamp, DeltekToQAOptions agentOptions, SessionFactory sessionFactoryDeltek, AgentInfoDTO agentInfo) {
        List<Object[]> clauseData = new ArrayList();
        Session session = null;

        try{
            StringJoiner sql = new StringJoiner(" ");
            sql.add(" select ");
            sql.add(getColumnListForPoClause());
            sql.add(" from ");
            sql.add(viewName);
            sql.add(" where 1=1 ");

            addHostOrganizationFilter(agentOptions, sql, "");
            sql.add(" AND HOST_LAST_MODIFIED_DATE > :stdTextTimeStamp ");

            session = sessionFactoryDeltek.openSession();

            // Validate the SQL query for security
            SqlValidationResult sqlValidationResult = SqlSecurityUtil.validateSelectQuery(sql.toString());
            if (!sqlValidationResult.isValid()) {
                logger.error("SQL validation failed: Database operation blocked due to invalid query content or security violation: {}", sqlValidationResult.getMessage());
                throw new IllegalArgumentException("Invalid SQL query: " + sqlValidationResult.getMessage());
            }

            NativeQuery query = session.createNativeQuery(sqlValidationResult.getSanitizedQuery());

            String[] organizationFilter = getOrganizationIDFilters(agentOptions);
            addOrganizationQueryParamValue(agentOptions, query, organizationFilter);
            Map<String, Object> queryParams = new HashMap<>();
            queryParams.put("stdTextTimeStamp", stdTextTimeStamp);

            clauseData = getQueryResultFromERP(query, queryParams, agentInfo);

        } finally {
            if(session != null) {
                session.close();
            }
        }
        return clauseData;
    }

    private void addWareHouseFilter(DeltekToQAOptions agentOptions, StringJoiner str) {
        if (!agentOptions.warehouses.isEmpty()) {
            str.add(" AND WHSE_ID IN :warehouseFilter ");
        }
    }

    public List<Object[]> getHostProject(SessionFactory sessionFactory, DeltekToQAOptions agentOptions, String viewName,
                                         Date lastProjTimeStamp, Date lastAbbrvTimeStamp, AgentInfoDTO agentInfo) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT ABBRV_TIME_STAMP, \n");
        sql.append("    PROJ_TIME_STAMP, \n");
        sql.append("    PROJECT, \n");
        sql.append("    CONTRACT, \n");
        sql.append("    PRIORITY_RATING, \n");
        sql.append("    HOST_ORGANIZATION, \n");
        sql.append("    PROJECT_DESC, \n");
        sql.append("    TIPQA_VIEW_VERSION \n");
        sql.append("FROM ").append(viewName).append(" \n");
        sql.append("WHERE HOST_ORGANIZATION IN (:hostOrganizationFilter) \n");

        if (agentOptions.allowOrgIdFilteringProject) {
            addOrganizationIdFilter(agentOptions, sql, agentInfo);
        }

        List<String> lastRanCondtion = new ArrayList<>();

        lastRanCondtion.add(" PROJ_TIME_STAMP > :lastProjTimeStamp \n");
        lastRanCondtion.add(" ABBRV_TIME_STAMP > :lastAbbrvTimeStamp \n");

        if (!lastRanCondtion.isEmpty()) {
            sql.append("    AND ( \n");
            sql.append(String.join(" OR ", lastRanCondtion));
            sql.append("\n    )");
        }

        Session session = null;
        List<Object[]> hostProjects;
        try {
            session = sessionFactory.openSession();

            // Validate the SQL query for security
            SqlValidationResult sqlValidationResult = SqlSecurityUtil.validateSelectQuery(sql.toString());
            if (!sqlValidationResult.isValid()) {
                logger.error("SQL validation failed: Database operation blocked due to invalid query content or security violation: {}", sqlValidationResult.getMessage());
                throw new IllegalArgumentException("Invalid SQL query: " + sqlValidationResult.getMessage());
            }

            NativeQuery query = session.createNativeQuery(sqlValidationResult.getSanitizedQuery());
            query.setParameterList("hostOrganizationFilter", agentOptions.companyID.split(";"));
            if (agentOptions.allowOrgIdFilteringProject) {
                setOrganizationIdFilterParameter(agentOptions, query);
            }

            Map<String, Object> queryParams = new HashMap<>();
            queryParams.put("lastProjTimeStamp", lastProjTimeStamp);
            queryParams.put("lastAbbrvTimeStamp", lastAbbrvTimeStamp);
            hostProjects = getQueryResultFromERP(query, queryParams, agentInfo);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return hostProjects;
    }

    public List<Object[]> getHostReceivers(SessionFactory sessionFactory, DeltekToQAOptions agentOptions, String viewName,
                                           Date lastRan, Date startDate, String[] poLineTypes, AgentInfoDTO agentInfo) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT RECPT_HDR_TIME_STAMP, " +
                "RECPT_LN_TIME_STAMP, " +
                "PO_LN_TIME_STAMP, " +
                "RECPT_KEY, " +
                "PO_LN_KEY, " +
                "RECEIPT_LINE, " +
                "RECEIVER_NUM, " +
                "RECEIVER_NUM_OLD, " +
                "PART_NUMBER, " +
                "PART_REVISION, " +
                "SUPPLIER, " +
                "SITE_CODE, " +
                "MANUFACTURER, " +
                "PROJECT, " +
                "PO_NUMBER, " +
                "LINE_NUMBER, " +
                "RELEASE_NUM, " +
                "SHIPMENT_NUM, " +
                "SHIPMENT_QTY, " +
                "SCHEDULE_DATE, " +
                "DATE_ORG_PROMISED, " +
                "COMM_REF_NUM, " +
                "HOST_ORDER_NUMBER, " +
                "INSP_REQUIRED, " +
                "LOT_QTY, " +
                "LOT_QTY_UOM, " +
                "USE_INVT_ABBRV, " +
                "DATE_REC, " +
                "DUE_DATE, " +
                "SHELF_LIFE_EXPIRE, " +
                "PURCH_PRICE, " +
                "FACTORY_CODE, " +
                "LOCATION, " +
                "IS_SERIALIZED, " +
                "WAREHOUSE, " +
                "DATE_COMPLETED, " +
                "PART_BUYER, " +
                "PART_REVISION_CTRLD, " +
                "PO_LINE_TYPE, " +
                "HOST_ORGANIZATION, " +
                "UNIT_OF_MEASURE, " +
                "PURCHASING_UOM, " +
                "INVENTORY_UOM, " +
                "PTI_UOM_CONV_FACTOR, " +
                "PTI_UOM_CONV_METHOD, " +
                "PTI_INV_UOM_CONV_ROUNDING, " +
                "WHSE_ID, " +
                "ORG_ID, " +
                "TIPQA_VIEW_VERSION from ");
        sql.append(viewName);
        sql.append(" WHERE 1 = 1  ");
        if(poLineTypes != null && poLineTypes.length > 0 && !"".equals(poLineTypes[0])) {
            sql.append(" AND PO_LINE_TYPE IN (:poLineTypes) ");
        }
        addHostOrganizationFilter(agentOptions, sql);
        addWareHouseFilter(agentOptions, sql);
        sql.append(" AND (RECPT_HDR_TIME_STAMP > :lastRan  " +
                "OR RECPT_LN_TIME_STAMP > :lastRan" +
                " OR PO_LN_TIME_STAMP > :lastRan ) ");

        if(!isNull(startDate)) {
            sql.append(" AND DATE_REC >= :receiptStartDate ");
        }

        Session session = null;
        List<Object[]> hostReceivers;
        try {
            session = sessionFactory.openSession();

            // Validate the SQL query for security
            SqlValidationResult sqlValidationResult = SqlSecurityUtil.validateSelectQuery(sql.toString());
            if (!sqlValidationResult.isValid()) {
                logger.error("SQL validation failed: Database operation blocked due to invalid query content or security violation: {}", sqlValidationResult.getMessage());
                throw new IllegalArgumentException("Invalid SQL query: " + sqlValidationResult.getMessage());
            }

            NativeQuery query = session.createNativeQuery(sqlValidationResult.getSanitizedQuery());
            addHostOrganizationQueryParamValue(agentOptions, query);
            setWareHouseFilterParameter(agentOptions, query);
            if(poLineTypes != null && poLineTypes.length > 0  && !"".equals(poLineTypes[0])) {
                query.setParameterList("poLineTypes", poLineTypes);
            }
            Map<String, Object> queryParams = new HashMap<>();
            queryParams.put("lastRan", lastRan);
            if(!isNull(startDate)) {
                queryParams.put("receiptStartDate", startDate);
            }
            hostReceivers = getQueryResultFromERP(query, queryParams, agentInfo);
        } finally {
            if(session != null) {
                session.close();
            }
        }
        return  hostReceivers;
    }

    public List<Object[]> getHostSerialNumbers(SessionFactory sessionFactory, String hostOrganization,
                                               String viewName, String receiverNum) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT RECEIVER_NUM,\n" +
                "SERIAL_NUMBER,\n" +
                "R_STATUS,\n" +
                "DATE_CODE,\n" +
                "QUANTITY,\n" +
                "LOT_CODE,\n" +
                "TRANS_TYPE,\n" +
                "HEAT_CODE,\n" +
                "SYSTEM_LOT,\n" +
                "MANUFACTURER,\n" +
                "HOST_LAST_MODIFIED_DATE,\n" +
                "HOST_LAST_IMPORT_DATE,\n" +
                "HOST_MRP_TYPE,\n" +
                "HOST_ORGANIZATION,\n" +
                "SHELF_LIFE_EXPIRE,\n" +
                "ACTION,\n" +
                "HOST_ORDER_NUMBER,\n" +
                "TRACE_CODE,\n" +
                "HOST_SERIAL_LOT_SUB_KEY,\n" +
                "CUSTOM1,\n" +
                "CUSTOM2,\n" +
                "CUSTOM3 from ");
        sql.append(viewName);
        sql.append(" WHERE RECEIVER_NUM = :receiverNum ");
        sql.append(" AND HOST_ORGANIZATION = :hostOrganization ");
        sql.append(" AND R_STATUS = :rStatus ");

        Session session = null;
        List<Object[]> hostSerialNums;
        try {
            session = sessionFactory.openSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameter("receiverNum", receiverNum);
            query.setParameter("hostOrganization", hostOrganization);
            query.setParameter("rStatus", "A");
            hostSerialNums = query.list();

        } finally {
            if(session != null) {
                session.close();
            }
        }
        return  hostSerialNums;
    }


    public List<Object[]> getOneLotSpecificHostSnAssignByWo(SessionFactory sessionFactory, String viewName, AgentInfoDTO agentInfo, String workOrder, String partNumber) {
        InterfaceProfileToBuDTO interfaceProfile = HostConnectionUtils.getHostInterfaceProfile(agentInfo);
        String databaseType = (interfaceProfile == null) ? null : interfaceProfile.getInterfaceDbType();
        DeltekToQAOptions agentOptions =  agentInfo.getInterfaceOptions().deltekToQAOptions;
        StringBuilder sql = new StringBuilder(1024);
        sql.append(" SELECT ");
        if(EnumTypes.INTERFACE_DB_TYPE.MSSQL.getValue().equals(databaseType)) {
            sql.append(" TOP 1 ");
        }
        sql.append("PART_NUMBER, " +
                "WORK_ORDER, " +
                "LOT_CODE FROM ");
        sql.append(viewName);
        sql.append(" WHERE 1=1 ");
        addHostOrganizationFilter(agentOptions, sql);
        addOrganizationIdFilter(agentOptions, sql, agentInfo);
        sql.append(" AND WORK_ORDER = :workOrder");
        if(partNumber != null) {
            sql.append(" AND PART_NUMBER = :partNumber");
        }
        sql.append(" AND LOT_CODE IS NOT NULL");
        sql.append(" ORDER BY TIME_STAMP asc ");
        if(EnumTypes.INTERFACE_DB_TYPE.ORACLE.getValue().equals(databaseType)) {
            sql.append(" FETCH FIRST 1 ROWS ONLY ");
        }
        Session session = null;
        List<Object[]> hostSnAssign;
        try {
            session = sessionFactory.openSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            addHostOrganizationQueryParamValue(agentOptions, query);
            setOrganizationIdFilterParameter(agentOptions, query);
            query.setParameter("workOrder", workOrder);
            if(partNumber != null) {
                query.setParameter("partNumber", partNumber);
            }
            hostSnAssign = query.list();
        } finally {
            if(session != null) {
                session.close();
            }
        }
        return  hostSnAssign;
    }


    public List<Object[]> getHostSnAssgign(SessionFactory sessionFactory, DeltekToQAOptions agentOptions,
                                           String viewName, Date lastRan, AgentInfoDTO agentInfo) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append(" SELECT PART_NUMBER, " +
                "SERIALNUM, " +
                "WORK_ORDER, " +
                "TIME_STAMP, " +
                "OPERATION, " +
                "ATTACHMENT_GRP, " +
                "OPDATETIME, " +
                "OPERATOR, " +
                "DEFECTNUM, " +
                "COMPONENT, " + //10
                "DESIGNATE, " +
                "COMPVEND, " +
                "TRANS_TMP_MTSN, " +
                "OPERRESP, " +
                "QUE_TIME_HRS, " +
                "RETEST_INSP, " +
                "DEFECT_QTY, " +
                "NCSN, " +
                "CHAMBER, " +
                "TEST_SET, " +  //20
                "SYSTEM, " +
                "STATION, " +
                "CHANNEL, " +
                "CYCLE, " +
                "TEMP, " +
                "VOLTAGE, " +
                "VIB, " +
                "NOTES_MTSN, " +
                "FAILURE_SN, " +
                "FAILURE_GROUPING, " +  //30
                "FAILURE_PARENT, " +
                "ESS_SESSION_SN, " +
                "ESS_TESTDATE, " +
                "ESS_SET_NUMBER, " +
                "ESS_SET_POSITION, " +
                "DEFECT_POPUP_SN, " +
                "TEST_CYCLE, " +
                "TEST_TIME, " +
                "ETI, " +
                "FAIL_DEP_ON_ENV, " +   //40
                "AMBIENT, " +
                "BURNIN_TEMP, " +
                "BURNIN_TEMP_DESC, " +
                "VIBR_LVL, " +
                "VIBR_LVL_DESC, " +
                "OTHER_ENV, " +
                "BIT, " +
                "FUNCTIONAL, " +
                "ATP, " +
                "ATE, " +       //50
                "VISUAL, " +
                "PHOTOMETRICS, " +
                "OTHER_DETECT, " +
                "OTHER_DETECT_DESC, " +
                "SPEC_INST_SN, " +
                "SPEC_INST_REV, " +
                "PART_REV, " +      //57
                "PREV_WORK_ORDER, " +
                "NCNUMBER, " +
                "NC_LETTER, " +     //60
                "LINE_QTY, " +
                "GENERIC_INST_SN, " +
                "GENERIC_INST_REV, " +
                "WORK_CENTER, " +
                "DATE_CODE, " +
                "ACCEPTED, " +
                "DATE_CODE_QUANTITY, " +
                "LOT_CODE, " +
                "SPEC_INST_ROUTE_SN, " +
                "SPEC_INST_ROUTE_REV, " +
                "SPEC_INST_PN_ROUTE_SN, " +
                "SPEC_INST_PN_ROUTE_REV, " +
                "STORED_UID, " +
                "RAW_UID, " +
                "CONCATENATED_UID, " +
                "LABEL_PRINTED, " +
                "HOST_ORGANIZATION, " +
                "WHSE_ID, " +
                "ORG_ID FROM ");
        sql.append(viewName);
        sql.append(" WHERE 1=1 ");
        addHostOrganizationFilter(agentOptions, sql);
        addOrganizationIdFilter(agentOptions, sql, agentInfo);
        appendLastRun(sql);
        Session session = null;
        List<Object[]> hostSnAssign;
        try {
            session = sessionFactory.openSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            addHostOrganizationQueryParamValue(agentOptions, query);
            setOrganizationIdFilterParameter(agentOptions, query);
            hostSnAssign = getQueryResultFromERP(query, lastRan, agentInfo);
        } finally {
            if(session != null) {
                session.close();
            }
        }
        return  hostSnAssign;
    }

    public List<Object[]> getHostSnAssignExists(SessionFactory sessionFactory, DeltekToQAOptions agentOptions,
                                           String viewName, AgentInfoDTO agentInfo,
                                           String workOrder, String partNumber) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append(" SELECT 1 FROM ");
        sql.append(viewName);
        sql.append(" WHERE 1=1 ");
        sql.append(" AND WORK_ORDER = :workOrder ");
        sql.append(" AND PART_NUMBER = :partNumber ");
        addHostOrganizationFilter(agentOptions, sql);
        addOrganizationIdFilter(agentOptions, sql, agentInfo);
        Session session = null;
        List<Object[]> hostLotAssign;
        try {
            session = sessionFactory.openSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameter("workOrder", workOrder);
            query.setParameter("partNumber", partNumber);
            addHostOrganizationQueryParamValue(agentOptions, query);
            setOrganizationIdFilterParameter(agentOptions, query);
            hostLotAssign = query.list();;
        } finally {
            if(session != null) {
                session.close();
            }
        }
        return  hostLotAssign;
    }

    public List<Object[]> getHostOperationSteps(SessionFactory sessionFactory, String viewName,
                                                String workOrder, String hostOrganization) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT TIME_STAMP, " +
                "HOST_ORGANIZATION, " +
                "MO_ROUT_LN_KEY, " +
                "ROUT_LN_KEY, " +
                "PART_KEY, " +
                "OP_CONTROL_INSPECTION, " +
                "OP_CONTROL_MANUFACTURING, " +
                "OP_CONTROL_OSP, " +
                "WORK_ORDER, " +
                "OPERATION_CODE, " +
                "STEP_ORDER, " +
                "STEP_ORDER_SUB, " +
                "OPERATION_HOURS, " +
                "WORK_CENTER, " +
                "ROUTE_CODE, " +
                "STEP_ORDER_DESC, " +
                "MRP_ROUTE_REV, " +
                "REWORK_STEP, " +
                "ORG_ID, " +
                "ORG_ABBRV_CD, " +
                "WHSE_ID FROM ");
        sql.append(viewName);
        sql.append(" WHERE 1=1 ");
        sql.append(" AND WORK_ORDER = :workOrder ");
        sql.append(" AND HOST_ORGANIZATION = :hostOrganization");
        Session session = null;
        List<Object[]> hostOperationSteps;
        try {
            session = sessionFactory.openSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameter("workOrder", workOrder);
            query.setParameter("hostOrganization", hostOrganization);
            hostOperationSteps = query.list();
        } finally {
            if(session != null) {
                session.close();
            }
        }
        return  hostOperationSteps;
    }

    public List<Object[]> getHostLotSerialSubKey(
            SessionFactory sessionFactory,
            String viewName,
            String warehouse,
            String risn,
            String lotCode,
            String transType) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT HOST_SERIAL_LOT_SUB_KEY FROM ");
        sql.append(viewName);
        sql.append(" WHERE WAREHOUSE =:WH ")
                .append(" AND RISN =:RISN ")
                .append(StringHelper.isNullorEmpty(lotCode) ? "" : " AND LOT_CODE =:LC ")
                .append(StringHelper.isNullorEmpty(transType) ? "" : " AND TRANS_TYPE =:transType ");

        Session session = null;
        List<Object[]> subKeyRecord;
        try {
            session = sessionFactory.openSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameter("WH", warehouse);
            query.setParameter("RISN", risn);
            if(!StringHelper.isNullorEmpty(lotCode)) {
                query.setParameter("LC", lotCode);
            }
            if(!StringHelper.isNullorEmpty(transType)) {
                query.setParameter("transType", transType);
            }
            subKeyRecord = query.list();
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return subKeyRecord;
    }

    public List<Object[]> getHostAltItems(SessionFactory sessionFactory, DeltekToQAOptions agentOptions, String viewName,
                                             Date altItemLastRan, AgentInfoDTO agentInfo ) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("select TIME_STAMP,\n" +                 //0
                " PART_NUMBER,\n" +                         //1
                " ALT_PART_SEQ_NO,\n" +                     //2
                " PREFERRED_PART,\n" +                      //3
                " SUPPLIER,\n" +                            //4
                " SUPPLIER_PART_NUMBER,\n" +                //5
                " SUPPLIER_PART_REV,  \n" +                 //6
                " MANUFACTURER,\n" +                        //7
                " MFG_PART_NUMBER,\n" +                     //8
                " MFG_PART_REV,\n" +                        //9
                " HOST_ORGANIZATION from ");                //10
        sql.append(viewName);
        sql.append(" WHERE 1=1 ");
        if (!agentOptions.companyID.isEmpty()) {
            sql.append(" AND HOST_ORGANIZATION IN :hostOrganizationFilter ");
        }
        sql.append(" and (TIME_STAMP > :lastRan)  ");

        Session session = null;
        List<Object[]> hostAltItems;
        try {
            session = sessionFactory.openSession();

            // Validate the SQL query for security
            SqlValidationResult sqlValidationResult = SqlSecurityUtil.validateSelectQuery(sql.toString());
            if (!sqlValidationResult.isValid()) {
                logger.error("SQL validation failed: Database operation blocked due to invalid query content or security violation: {}", sqlValidationResult.getMessage());
                throw new IllegalArgumentException("Invalid SQL query: " + sqlValidationResult.getMessage());
            }

            NativeQuery query = session.createNativeQuery(sqlValidationResult.getSanitizedQuery());
            if (!agentOptions.companyID.isEmpty()) {
                query.setParameterList("hostOrganizationFilter", agentOptions.companyID.split(";"));
            }

            Map<String, Object> queryParams = new HashMap<>();
            queryParams.put("lastRan", altItemLastRan);

            hostAltItems = getQueryResultFromERP(query, queryParams, agentInfo);
        } finally {
            if(session != null) {
                session.close();
            }
        }
        return  hostAltItems;
    }

    public List<Object[]> getInventoryData(String viewName, Date lastRan, DeltekToQAOptions agentOptions,
                                           SessionFactory sessionFactoryDeltek, AgentInfoDTO agentInfo) throws SQLException {
        Session session = null;
        List<Object[]> result;

        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT " +
                "HOST_LAST_MODIFIED_DATE, " +   // 0
                "ORGANIZATION_ID, " +           // 1
                "WAREHOUSE, " +                 // 2
                "PART_NUMBER, " +               // 3
                "UNIT_OF_MEASURE, " +           // 4
                "INVENTORY_ITEM_ID, " +         // 5
                "PART_DESCRIPTION, " +          // 6
                "PART_REVISION, " +             // 7
                "SUBINVENTORY_CODE, " +         // 8
                "LOCATOR_ID, " +                // 9
                "LOCATION_DESCRIPTION, " +      // 10
                "ROW_OR_SHELF, " +              // 11
                "RACK, " +                      // 12
                "BIN, " +                       // 13
                "PROJECT_ID, " +                // 14
                "TASK_ID, " +                   // 15
                "SERIAL_NUMBER, " +             // 16
                "SN_LOT_NUMBERS, " +            // 17
                "SERIAL_NUMBER_STATUS, " +      // 18
                "LOT_NUMBER, " +                // 19
                "LOT_EXPIRATION_DATE, " +       // 20
                "PLANNING_GROUP, " +            // 21
                "TRANSACTION_QUANTITY, " +      // 22
                "INV_ABREV, " +                 // 23
                "RAW_INV, " +                   // 24
                "SUB_INV, " +                   // 25
                "COM_STOCK_INV, " +             // 26
                "COMMON_STOCK_FL, " +           // 27
                "MRP_OP, " +                     // 28
                "TIPQA_VIEW_VERSION " +        // 29
                "FROM ");
        sql.append(viewName);
        sql.append(" WHERE ");
        sql.append(" HOST_LAST_MODIFIED_DATE > :lastRan");
        if (!agentOptions.companyID.isEmpty()) {
            sql.append(" AND ORGANIZATION_ID IN :hostOrganizationFilter ");
        }
        if (!agentOptions.warehouses.isEmpty()) {
            sql.append(" AND WAREHOUSE IN :warehouseFilter ");
        }

        try {
            session = sessionFactoryDeltek.openSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            addHostOrganizationQueryParamValue(agentOptions, query);
            setWareHouseFilterParameter(agentOptions, query);
            result = getQueryResultFromERP(query, lastRan, agentInfo);
        } finally {
            if (session != null) {
                session.close();
            }
        }

        return result;
    }

    // method to check view version in views with TIME_STAMP column in view
    public Boolean isViewVersionMatch(SessionFactory sessionFactory, DeltekToQAOptions agentOptions,
                                      String viewName, Date lastRan, AgentInfoDTO agentInfo, String mainfestViewVersion) {
        return isViewVersionMatch(sessionFactory, viewName, lastRan, agentInfo, mainfestViewVersion);
    }
}
