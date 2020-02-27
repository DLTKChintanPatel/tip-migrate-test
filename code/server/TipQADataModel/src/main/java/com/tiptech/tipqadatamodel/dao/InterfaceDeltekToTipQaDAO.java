// LINT_TAG D4FFE21402F1499BDB47B81A4AFDFFB6AB1E5F76F641CDF0749C555C5C9F35E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.DeltekToQAOptions;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.stereotype.Repository;
import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;
import java.util.StringJoiner;

import static java.util.Objects.isNull;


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
            str.add("AND HOST_ORGANIZATION IN :hostOrganizationFilter");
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

}
