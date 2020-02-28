// LINT_TAG 98274D0E6947B2D1C726F15B3993A64FA17E6F805212DD240DC5353D254DF735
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
}
