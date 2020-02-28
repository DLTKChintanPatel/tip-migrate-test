// LINT_TAG D96F8067F4DAE8A314DCFE9B7F2CEE2DE99536230D1369EB1F621DE24AE26497
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.DeltekToQAOptions;
import com.tiptech.tipqadatamodel.domain.StgPersonnel;
import com.tiptech.tipqadatamodel.domain.StgPersonnelBum;
import com.tiptech.tipqadatamodel.domain.WarehouseFilterItem;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;

import com.tiptech.tipqadatamodel.domain.OrganizationFilterItem;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.stereotype.Repository;
import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;

import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import static java.util.Objects.isNull;

import java.util.StringJoiner;


/**
 * @author muntasir
 */
@Repository(value = "InterfaceDeltekToTipQaDAO")
public class InterfaceDeltekToTipQaDAO extends InterfaceERPToTipQaDAO {

    @PostConstruct
    public void getEBSConnection() throws Exception {
        getEBSConnection(EnumTypes.MRP_TYPE.DELTEK);
    }

    @PreDestroy
    public void destroy() {
        HostConnectionUtils.destroyConnectionFactories();
    }

    private SimpleDateFormat lastRunDateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss.SSS");

    private String[] getOrganizationIDFilters(DeltekToQAOptions agentOptions) {
        String organizationID = agentOptions.companyID;
        return organizationID.split(";");
    }

    private void setLastRunFilter(Date lastRan, StringJoiner str) {
        if (!isNull(lastRan)) {
            str.add(" AND (TIME_STAMP > :lastRan) ");
        }
    }

    private void addHostOrganizationFilter(DeltekToQAOptions agentOptions, StringJoiner str) {
        if (!StringHelper.isNullorEmpty(agentOptions.companyID)) {
            str.add(" AND HOST_ORGANIZATION IN :hostOrganizationFilter ");
        }
    }

    private void addOrganizationQueryParamValue(DeltekToQAOptions agentOptions, SQLQuery query, String[] organizationFilter) {
        if (!StringHelper.isNullorEmpty(agentOptions.companyID)) {
            query.setParameterList("hostOrganizationFilter", organizationFilter);
        }
    }

    public StringBuilder appendLastRun(StringBuilder sql, Date lastRan) {
        if (!isNull(lastRan)) {
            sql.append(" AND (TIME_STAMP > :lastRan) ");
        }
        return sql;
    }

    public void addOrganizationFilter(DeltekToQAOptions agentOptions, StringBuilder str) {
        if (!StringHelper.isNullorEmpty(agentOptions.organizationID)) {
            str.append(" AND ORG_ID IN :orgIdFilter ");
        }
    }

    private void setOrganizationFilterParameter(DeltekToQAOptions agentOptions, SQLQuery query) {
        if (!agentOptions.organizations.isEmpty()) {
            List<String> orgList = new ArrayList<>();
            for(OrganizationFilterItem list : agentOptions.organizations) {
                orgList.add(list.filterField);
            }
            query.setParameterList("orgIdFilter", orgList);
        }
    }
   public StringJoiner appendLastRun(StringJoiner sql, Date lastRan) {
        if (!isNull(lastRan)) {
            sql.add(" AND (TIME_STAMP > :lastRan) ");
        }
        return sql;
    }

    public List<Object[]> getCommodityData(String viewName, Date lastRan, DeltekToQAOptions agentOptions, SessionFactory sessionFactoryDeltek) {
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

        addHostOrganizationFilter(agentOptions, sql);
        setLastRunFilter(lastRan, sql);

        try {

            String[] organizationFilter = getOrganizationIDFilters(agentOptions);
            session = sessionFactoryDeltek.openSession();
            SQLQuery query = session.createSQLQuery(sql.toString());
            if (!isNull(lastRan)) {
                String lastRanString =  lastRunDateFormat.format(lastRan);
                query.setParameter("lastRan", lastRanString);
            }

            addOrganizationQueryParamValue(agentOptions, query, organizationFilter);
            result = query.list();
        } finally {
            if (session != null) {
                session.close();
            }
        }

        return result;
    }

    public List<Object[]> getHostItemMasters(SessionFactory sessionFactory, DeltekToQAOptions agentOptions, String viewName,
                                              Date itemLastRan, Date partLastRan, Date cstLastRan ) {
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
                " HOST_ORGANIZATION from ");
        sql.append(viewName);
        sql.append(" WHERE 1=1 ");
        if (!agentOptions.companyID.isEmpty()) {
            sql.append(" AND HOST_ORGANIZATION IN :hostOrganizationFilter ");
        }
        List<String> lastRanCondtion = new ArrayList<>();
        if (!isNull(partLastRan)) {
            lastRanCondtion.add(" PART_TIME_STAMP > :partTimeStamp ");
        }
        if(!isNull(itemLastRan)) {
            lastRanCondtion.add(" ITEM_TIME_STAMP > :itemTimeStamp ");
        }
        if(!isNull(cstLastRan)) {
            lastRanCondtion.add(" ITEM_CST_TIME_STAMP > :cstTimeStamp ");
        }
        if(!lastRanCondtion.isEmpty()) {
            sql.append(" AND ( ");
            sql.append(String.join(" OR ", lastRanCondtion));
            sql.append("  )");
        }

        Session session = null;
        List<Object[]> hostItemMasters;
        try {
            session = sessionFactory.openSession();
            SQLQuery query = session.createSQLQuery(sql.toString());
            if (!agentOptions.companyID.isEmpty()) {
                query.setParameterList("hostOrganizationFilter", agentOptions.companyID.split(";"));
            }
            if (!isNull(partLastRan)) {
                String partLastRanString = lastRunDateFormat.format(partLastRan);
                query.setParameter("partTimeStamp", partLastRanString);
            }
            if(!isNull(itemLastRan)) {
                String itemLastRanString = lastRunDateFormat.format(itemLastRan);
                query.setParameter("itemTimeStamp", itemLastRanString);
            }
            if(!isNull(cstLastRan)) {
                String cstLastRanString = lastRunDateFormat.format(cstLastRan);
                query.setParameter("cstTimeStamp", cstLastRanString);
            }
            hostItemMasters = query.list();
        } finally {
            if(session != null) {
                session.close();
            }
        }
        return  hostItemMasters;
    }

    public List<Object[]> getHostDepartmentRecords(SessionFactory sessionFactory, DeltekToQAOptions agentOptions, String viewName, Date lastRan) {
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
        addOrganizationFilter(agentOptions, sql);
        sql = appendLastRun(sql, lastRan);
        Session session = null;
        List<Object[]> departmentRecords;
        try {
            session = sessionFactory.openSession();
            SQLQuery query = session.createSQLQuery(sql.toString());
            query.setParameterList("companyIdFilter", agentOptions.companyID.split(";"));
            setOrganizationFilterParameter(agentOptions, query);
            if (!isNull(lastRan)) {
                String lastRanString = lastRunDateFormat.format(lastRan);
                query.setParameter("lastRan", lastRanString);
            }
            departmentRecords = query.list();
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
               columns += "ORG_ID";         //19
        return columns;
    }

    public List<Object[]> getPersonnelData(String viewName, Date lastRan, DeltekToQAOptions agentOptions, SessionFactory sessionFactoryDeltek) {
        List<Object[]> personnelData = new ArrayList();
        Session session = null;

        try{
            StringBuilder sql = new StringBuilder(1024);
            sql.append("select ");
            sql.append(getSelectedColumnsForPersonnel());
            sql.append( " from ");
            sql.append(viewName);
            sql.append(" where HOST_ORGANIZATION IN (:companyIdFilter) ");
            if ( (agentOptions.organizationID != null) && (!agentOptions.organizationID.isEmpty())) {
                sql.append(" AND ORG_ID IN (:orgIdFilter) ");
            }
            if(!isNull(lastRan)) {
                sql.append(" and (EMPL_TIME_STAMP > :lastRan)  ");
            }
            session = sessionFactoryDeltek.openSession();
            SQLQuery query = session.createSQLQuery(sql.toString());
            query.setParameterList("companyIdFilter", agentOptions.companyID.split(";"));
            if (!isNull(lastRan)) {
                String lastRanString =  lastRunDateFormat.format(lastRan);
                query.setParameter("lastRan", lastRanString);
            }
            if ( (agentOptions.organizationID != null) && (!agentOptions.organizationID.isEmpty())) {
                    query.setParameterList("orgIdFilter", agentOptions.organizationID.split(";"));
            }
            personnelData = query.list();
            
        } finally {
            if(session != null) {
                session.close();
            }
        }
         return personnelData;
    }
    
    public List<Object[]> getASLData(String viewName, Date lastRan, DeltekToQAOptions agentOptions, SessionFactory sessionFactoryDeltek) {
        List<Object[]> aslData = new ArrayList();
        Session session = null;
      
        try{
            StringJoiner sql = new StringJoiner(" ");
            sql.add("SELECT [SUPPLIER_NUMBER], [PART_NUMBER], [SUPPLIER_STATUS], [SITE_CODE], [TIME_STAMP], [HOST_ORGANIZATION]")
                    .add(" FROM ")
                    .add(viewName)
                    .add(" WHERE 1=1");
            String[] organizationFilter = getOrganizationIDFilters(agentOptions);
            addHostOrganizationFilter(agentOptions, sql);
            appendLastRun(sql,lastRan);
            session = sessionFactoryDeltek.openSession();
            SQLQuery query = session.createSQLQuery(sql.toString());
            addOrganizationQueryParamValue(agentOptions, query, organizationFilter);
            if (!isNull(lastRan)) {
                String lastRanString =  lastRunDateFormat.format(lastRan);
                query.setParameter("lastRan", lastRanString);
            }
            aslData = query.list();
            
        } finally {
            if(session != null) {
                session.close();
            }
        }
         return aslData;
    }
    public List<Object[]> getCustomerData(String viewName, Date lastRan, DeltekToQAOptions agentOptions, SessionFactory sessionFactoryDeltek) {
        List<Object[]> customerData = new ArrayList();
        Session session = null;
        
        try{
            StringJoiner sql = new StringJoiner(" ");
            sql.add("SELECT [CUSTOMER_NUMBER], [HOST_CUSTOMER_ID], [CUSTOMER_NAME], [HOST_ORGANIZATION], [TIME_STAMP]")
                    .add(" FROM ")
                    .add(viewName)
                    .add(" WHERE 1=1");
            String[] organizationFilter = getOrganizationIDFilters(agentOptions);
            addHostOrganizationFilter(agentOptions, sql);
            appendLastRun(sql,lastRan);
            session = sessionFactoryDeltek.openSession();
            SQLQuery query = session.createSQLQuery(sql.toString());
            addOrganizationQueryParamValue(agentOptions, query, organizationFilter);
            if (!isNull(lastRan)) {
                String lastRanString =  lastRunDateFormat.format(lastRan);
                query.setParameter("lastRan", lastRanString);
            }
            customerData = query.list();
            
        } finally {
            if(session != null) {
                session.close();
            }
        }
        return customerData;
    }
    public List<Object[]> getCustomerSiteData(String viewName, Date lastRan, DeltekToQAOptions agentOptions, SessionFactory sessionFactoryDeltek) {
        List<Object[]> customerSiteData = new ArrayList();
        Session session = null;

        try{
            StringJoiner sql = new StringJoiner(" ");
            sql.add("SELECT [CUSTOMER_NUMBER], [HOST_ADDRESS_ID], [ADDRESS1], [ADDRESS2], [ADDRESS3], [ADDRESS4], [CITY], [STATE]")
                        .add(", [COUNTY], [PROVINCE], [COUNTRY], [POSTAL_CODE], [LOCATION], [PHONE_NUMBER], [FAX_NUMBER], [EMAIL_ADDRESS], [INSTITUTION]")
                        .add(", [USE_FOR_COMPLAINT_REPORT], [HOST_ORGANIZATION], [TIME_STAMP]")
                        .add(" FROM ")
                        .add(viewName)
                        .add(" WHERE 1=1");
            String[] organizationFilter = getOrganizationIDFilters(agentOptions);
            addHostOrganizationFilter(agentOptions, sql);
            appendLastRun(sql,lastRan);
            session = sessionFactoryDeltek.openSession();
            SQLQuery query = session.createSQLQuery(sql.toString());
            addOrganizationQueryParamValue(agentOptions, query, organizationFilter);
            if (!isNull(lastRan)) {
                String lastRanString =  lastRunDateFormat.format(lastRan);
                query.setParameter("lastRan", lastRanString);
            }
            customerSiteData = query.list();
            
        } finally {
            if(session != null) {
                session.close();
            }
        }
         return customerSiteData;
    }
    public StgPersonnel getStgPersonnelObject(Object[] queryResult, AgentInfoDTO agentInfo) throws Exception {
        StgPersonnel stgPersonnel = new StgPersonnel();
        try {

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

            stgPersonnel.setTmAcRecord((String) queryResult[3]);
            stgPersonnel.setValidDl("F");
            stgPersonnel.setDevPlanCreated("F");
            stgPersonnel.setPersonnelId((String) queryResult[4]);
            stgPersonnel.setFirstname((String) queryResult[5]);
            stgPersonnel.setMiddleInitial((String) queryResult[6]);
            stgPersonnel.setLastname((String) queryResult[7]);
            stgPersonnel.setEmail((String) queryResult[8]);
            stgPersonnel.setDateHired((Date) queryResult[9]);
            stgPersonnel.setPhone((String) queryResult[10]);
            stgPersonnel.setPhoneExtension((String) queryResult[11]);
            stgPersonnel.setPersonnelType((String) queryResult[12]);
            stgPersonnel.setPersonnelClass((String) queryResult[13]);
            stgPersonnel.setLoginid((String) queryResult[14]);
            
        } finally {
            
        }
        return stgPersonnel;
     }
    public StgPersonnelBum getStgPersonnelBumObject(Object[] queryResult, AgentInfoDTO agentInfo) throws Exception {
        StgPersonnelBum stgPersonnelBum = new StgPersonnelBum();
        try {

            stgPersonnelBum.setrStatus("A");
            stgPersonnelBum.setTransType("A");
            stgPersonnelBum.setBusinessUnit(agentInfo.getBusinessUnit());
            stgPersonnelBum.setAcAllowBuAccess((queryResult[16].equals("A")) ? "T" : "F");
            stgPersonnelBum.setTmAllowBuAccess((queryResult[16].equals("A")) ? "T" : "F");
            stgPersonnelBum.setTmSupervisor((String) queryResult[17]);
            stgPersonnelBum.setDeptNum((String) queryResult[18]);                   
            stgPersonnelBum.setInstructor("F");
            stgPersonnelBum.setDeptNum((String) queryResult[18]);
            stgPersonnelBum.setLoginid((String) queryResult[14]);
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
            stgPersonnelBum.setPersonnelId((String) queryResult[4]);

        } finally {
            
        }
        return stgPersonnelBum;
     }
}
