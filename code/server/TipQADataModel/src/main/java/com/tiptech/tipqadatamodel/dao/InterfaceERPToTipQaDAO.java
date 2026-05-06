// LINT_TAG 311A1B5D8DEF90D43098A420039B49903722368A9C1AEDF0469566211A2431A3
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.dto.SqlValidationResult;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import com.tiptech.tipqadatamodel.util.SqlSecurityUtil;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.query.NativeQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.StringJoiner;

import static java.util.Objects.isNull;

public class InterfaceERPToTipQaDAO extends BaseDAO{


    final static Logger logger = LogManager.getLogger(InterfaceDeltekViewsToTipQaDAO.class);

    @Autowired
    private InterfaceDAO interfaceDAO;

    public void getEBSConnection(EnumTypes.MRP_TYPE mrpType) throws Exception{
        List<InterfaceProfileToBuDTO> interfaceProfiles = interfaceDAO.getInterfaceProfilesByMrp(mrpType);

        Thread t = new Thread(() -> {
            for (InterfaceProfileToBuDTO interfaceProfile : interfaceProfiles) {
                try {
                    if (!HostConnectionUtils.generateConnectionFactories(interfaceProfile, false)) {
                        logger.error("Error generating connection factory for " + interfaceProfile.getSchemaName());
                    }
                } catch (Exception e) {
                    logger.error("Error generating connection factory for " + interfaceProfile.getSchemaName(), e);
                }
            }
        }, "erp-init-" + mrpType.getValue());
        t.setDaemon(true);
        t.start();
    }

    public Boolean isViewPresent(SessionFactory sessionFactory, String viewName, AgentInfoDTO agentInfo) {

        InterfaceProfileToBuDTO interfaceProfile = HostConnectionUtils.getHostInterfaceProfile(agentInfo);

        Session session = null;
        try {
            session = sessionFactory.openSession();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT 1 ");

        if (interfaceProfile.getInterfaceDbType().equals(EnumTypes.INTERFACE_DB_TYPE.ORACLE.getValue())) {
            sql.append(" FROM all_views ");
            sql.append(" WHERE view_name = :viewName \n");
            sql.append(" UNION \n");
            sql.append(" SELECT 1 ");
            sql.append(" FROM all_synonyms ");
            sql.append(" WHERE synonym_name = :viewName \n");
        } else if (interfaceProfile.getInterfaceDbType().equals(EnumTypes.INTERFACE_DB_TYPE.MSSQL.getValue())) {
            sql.append(" FROM sys.all_views  ");
            sql.append(" WHERE object_id=OBJECT_ID(:viewName) \n");
            sql.append(" UNION \n");
            sql.append(" SELECT 1 ");
            sql.append(" FROM sys.synonyms ");
            sql.append(" WHERE object_id=OBJECT_ID(:viewName) \n");
        }

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("viewName", viewName);

        List<Object[]> viewList = query.list();

        Boolean isPresent = true;
        if (viewList.size() == 0) {
            isPresent = false;
        }
        return isPresent;
        } finally {
            if (session != null ) {
                session.close();
            }

        }
    }

    public StringBuilder appendLastRun(StringBuilder sql, Date lastRan) {
        if (!isNull(lastRan)) {
            sql.append(" AND (LAST_UPDATE_DATE > :lastRan) ");
        }
        return sql;
    }

    public List<String> getOrganizationIds(SessionFactory sessionFactoryORA, String[] orgCodes) {

        List<String> organizationIds = new ArrayList<String>();
        if(orgCodes != null && orgCodes.length > 0) {
            Session session = null;
            NativeQuery query;


            try {
                session = sessionFactoryORA.openSession();
                StringJoiner sql = new StringJoiner(" ");

                sql.add("SELECT ORGANIZATION_ID FROM APPS.MTL_PARAMETERS WHERE ORGANIZATION_CODE IN (:orgCodes)");
                query = session.createNativeQuery(sql.toString());
                query.setParameterList("orgCodes", orgCodes);

                organizationIds = (List<String>) query.list();
            } finally {
                if (session != null) {
                    session.close();
                }

            }
        }
        return organizationIds;
    }

    public List<String> getOperatingUnits(SessionFactory sessionFactoryORA, String[] orgCodes) {

        Session session = null;
        NativeQuery query;
        List<String> operatingUnits = new ArrayList<String>();
        if(orgCodes != null && orgCodes.length > 0) {
            try {
                session = sessionFactoryORA.openSession();
                StringJoiner sql = new StringJoiner(" ");

                sql.add("select OPERATING_UNIT from APPS.ORG_ORGANIZATION_DEFINITIONS where ORGANIZATION_CODE in (:orgCodes)");
                query = session.createNativeQuery(sql.toString());
                query.setParameterList("orgCodes", orgCodes);

                operatingUnits = (List<String>) query.list();

            } finally {
                if (session != null) {
                    session.close();
                }

            }
        }

        return operatingUnits;
    }

    public Map<String, String> getOrganizationIdsWithOrgCodes(SessionFactory sessionFactoryORA, String[] orgCodes) {
        Session session = null;
        Map<String, String> organizionIdCodeMap = new HashMap<>();

        try{
            session = sessionFactoryORA.openSession();
            StringJoiner sql = new StringJoiner(" ");

            sql.add("SELECT ORGANIZATION_ID, ORGANIZATION_CODE FROM APPS.MTL_PARAMETERS WHERE ORGANIZATION_CODE IN (:orgCodes)");
            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameterList("orgCodes", orgCodes);

            List<Object[]> result = (List<Object[]>) query.list();
            for(Object[] item : result) {
                String orgId = item[0] == null ? null : item[0].toString();
                String ordCode = (String) item[1];
                organizionIdCodeMap.put(orgId, ordCode);
            }
        } finally {
            if (session != null) {
                session.close();
            }

        }
        return organizionIdCodeMap;
    }

    public String getInterfaceTimeZoneId(AgentInfoDTO agentInfo) {
        InterfaceProfileToBuDTO interfaceProfile = HostConnectionUtils.getHostInterfaceProfile(agentInfo);
        return interfaceProfile.getTimeZoneId();
    }

    public Boolean isViewVersionMatch(SessionFactory sessionFactory,
                                      String viewName, Date lastRan, AgentInfoDTO agentInfo, String mainfestViewVersion) {
        Boolean isViewVersionMatched = true;
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT");
        sql.append(isInterfaceDbTypeMSSQL(agentInfo) ? " TOP 1" : "");
        sql.append(" TIPQA_VIEW_VERSION FROM ");
        sql.append(viewName);
        sql.append(isInterfaceDbTypeMSSQL(agentInfo) ? "" : " WHERE ROWNUM = 1");
        Session session = null;
        List<String> hostRecords;
        try {
            session = sessionFactory.openSession();

            // Validate the SQL query for security
            SqlValidationResult sqlValidationResult = SqlSecurityUtil.validateSelectQuery(sql.toString());
            if (!sqlValidationResult.isValid()) {
                logger.error("SQL validation failed: Database operation blocked due to invalid query content or security violation: {}", sqlValidationResult.getMessage());
                throw new IllegalArgumentException("Invalid SQL query: " + sqlValidationResult.getMessage());
            }
            NativeQuery query = session.createNativeQuery(sqlValidationResult.getSanitizedQuery());
            hostRecords = query.list();

            if (hostRecords.size()> 0 && hostRecords.get(0) != null ) {
                String viewVersion =  hostRecords.get(0);
                if (viewVersion.equals(mainfestViewVersion)) {
                    isViewVersionMatched =true;
                } else {
                    isViewVersionMatched = false;
                }
            }
            return isViewVersionMatched;
        } finally {
            if(session != null) {
                session.close();
            }
        }
    }
}
