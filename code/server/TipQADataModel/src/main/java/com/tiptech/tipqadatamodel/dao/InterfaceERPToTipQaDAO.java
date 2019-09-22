// LINT_TAG 6396AF63F2236F92853155B1FA5F7D49F884BB16EC4AD92B7F789FE7B30C99F1
package com.tiptech.tipqadatamodel.dao;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.Date;
import java.util.List;
import java.util.StringJoiner;

import static java.util.Objects.isNull;

public class InterfaceERPToTipQaDAO extends BaseDAO{


    final static Logger logger = LogManager.getLogger(InterfaceDeltekToTipQaDAO.class);

    public List<String> organizationIds;
    public List<String> operatingUnits;

    @Autowired
    private InterfaceDAO interfaceDAO;

    public void getEBSConnection(EnumTypes.MRP_TYPE mrpType) throws Exception{
        List<InterfaceProfileToBuDTO> interfaceProfiles = interfaceDAO.getInterfaceProfilesByMrp(mrpType);

        for (InterfaceProfileToBuDTO interfaceProfile : interfaceProfiles) {
            if (!HostConnectionUtils.generateConnectionFactories(interfaceProfile)) {
                logger.error("Error generating connection factory for " + interfaceProfile.getSchemaName());
            }
        }
    }

    public Boolean isViewPresent(SessionFactory sessionFactory, String viewName, AgentInfoDTO agentInfo) {

        InterfaceProfileToBuDTO interfaceProfile = HostConnectionUtils.getHostInterfaceProfile(agentInfo);

        Session session = sessionFactory.openSession();
        try {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT * ");

        if (interfaceProfile.getInterfaceDbType().equals(EnumTypes.INTERFACE_DB_TYPE.ORACLE.getValue())) {
            sql.append(" FROM user_views ");
            sql.append(" WHERE view_name = :viewName ");
        } else if (interfaceProfile.getInterfaceDbType().equals(EnumTypes.INTERFACE_DB_TYPE.MSSQL.getValue())) {
            sql.append(" FROM sys.views ");
            sql.append(" WHERE object_id=OBJECT_ID(:viewName) ");
        }

        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("viewName", viewName);

        List<Object[]> viewList = query.list();

        Boolean isPresent = true;
        if (viewList.size() == 0) {
            isPresent = false;
        }
        return isPresent;
        } finally {
        session.close();
        }
    }

    public StringBuilder appendLastRun(StringBuilder sql, Date lastRan) {
        if (!isNull(lastRan)) {
            sql.append(" AND (LAST_UPDATE_DATE > :lastRan) ");
        }
        return sql;
    }

    public List<String> getOrganizationIds(SessionFactory sessionFactoryORA, String[] orgCodes) {

        Session session;
        SQLQuery query;
        session = sessionFactoryORA.openSession();

        try{

            StringJoiner sql = new StringJoiner(" ");

            sql.add("SELECT ORGANIZATION_ID FROM INV.MTL_PARAMETERS WHERE ORGANIZATION_CODE IN (:orgCodes)");
            query = session.createSQLQuery(sql.toString());
            query.setParameterList("orgCodes", orgCodes);

            organizationIds = (List<String>) query.list();
        } finally {
            session.close();
        }
        return organizationIds;
    }

    public List<String> getOperatingUnits(SessionFactory sessionFactoryORA, String[] orgCodes) {
 
        Session session;
        SQLQuery query;
        session = sessionFactoryORA.openSession();

        try {
            StringJoiner sql = new StringJoiner(" ");

            sql.add("select OPERATING_UNIT from APPS.ORG_ORGANIZATION_DEFINITIONS where ORGANIZATION_CODE in (:orgCodes)");
            query = session.createSQLQuery(sql.toString());
            query.setParameterList("orgCodes", orgCodes);

            operatingUnits = (List<String>) query.list();

        } finally {
            session.close();
        }


        return operatingUnits;
    }
}
