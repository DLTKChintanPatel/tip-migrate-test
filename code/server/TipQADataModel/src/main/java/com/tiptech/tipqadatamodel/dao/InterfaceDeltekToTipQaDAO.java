// LINT_TAG C518950078E4E32FFB4581BADC0769CC4B76813F84B966CF84811111EA246D9E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.DeltekToQAOptions;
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

    public StringBuilder appendLastRun(StringBuilder sql, Date lastRan) {
        if (!isNull(lastRan)) {
            sql.append(" AND (TIME_STAMP > :lastRan) ");
        }
        return sql;
    }

    public List<Object[]> getCommodityData(String viewName, Date lastRan, DeltekToQAOptions agentOptions, SessionFactory sessionFactoryDeltek) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("select COMM_REF_NUM, ");
        sql.append(" COMM_DESC, ");
        sql.append(" HOST_ORGANIZATION, ");
        sql.append("TIME_STAMP ");
        sql.append("FROM ");

        sql.append(viewName);
        sql.append(" where HOST_ORGANIZATION = :compId ");
        sql = appendLastRun(sql, lastRan);

        Session session = null;
        List<Object[]> result;

        try {
            session = sessionFactoryDeltek.openSession();
            SQLQuery query = session.createSQLQuery(sql.toString());
            if (!isNull(lastRan)) {
                String lastRanString =  lastRunDateFormat.format(lastRan);
                query.setParameter("lastRan", lastRanString);
            }

            query.setParameter("compId", agentOptions.companyID);
            result = query.list();
        } finally {
            if (session != null) {
                session.close();
            }
        }

        return result;
    }

}
