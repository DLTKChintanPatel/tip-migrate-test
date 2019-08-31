// LINT_TAG 82308C98F8B8A86A0D84B469BE95A9CA7D7D53859652DC4D35C9CC08835E076D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.*;


@Repository(value = "InterfaceCronsDAO")
@Transactional
public class InterfaceCronsDAO extends InterfaceERPToTipQaDAO {

    final static Logger logger = LogManager.getLogger(InterfaceCronsDAO.class);

    @Autowired
    private BusinessUnitDAO businessUnitDAO;


    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    public void addInitializationLog(String agentName, long logId, AgentInfoDTO agentInfo) throws Exception {
        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started " + agentName);
    }

    public void pushExceptionLog(List<AgentLogDTO> logs, long logId, String agentName, Exception e) {
        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceCronsDAO.processAgent" + agentName + " Exception: " + e.getMessage(), logs);
    }

    public Boolean processAgentRiRoutings(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs, String agentName) throws Exception {

        GBusinessUnit businessUnit = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());

        String tableName = agentInfo.getAgentOptions().riRoutingsOptions.tableName;

        if ("F".equals(businessUnit.getActivateOutboundPoRouting())) {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Create Outbound Purchase Detail Routing Records not enabled in AC\\Admin\\Product Setup\\Business Unit", logs);
            return false;
        }

        evaluatePoDetailsForRoutingCron(businessUnit, tableName, logId, logs);

        return true;
    }

    private void evaluatePoDetailsForRoutingCron(GBusinessUnit businessUnit, String tableName, long logId, List<AgentLogDTO> logs) throws Exception {
        Transaction tx = null;
        Session session = null;
        int poDetailProcessCount = 0;

        try {
            session = sessionFactory.openSession();
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            List<Object[]> poDetailList = getPoDetailsForRoutingCron(businessUnit, session);

            for (Object[] element : poDetailList) {
                String businessUnitName = (String) element[0];
                String poNumber = (String) element[1];
                Long poLine = ((BigDecimal) element[2]).longValue();
                String partNumber = (String) element[3];
                String partRevision = (String) element[4];
                String poLineStatus = (String) element[8];
                String insRequired = (String) element[9];
                String routeCodeSn = (String) element[12];
                Long transId = ((BigDecimal) element[35]).longValue();;
                String partGroup = (String) element[37];


                Boolean response = addRowsInTable(tableName, businessUnitName, poNumber, poLine, poLineStatus, routeCodeSn,
                        partNumber, partRevision, partGroup, insRequired, session, logId, logs);

                if (response) {
                    poDetailProcessCount++;
                }

                updateRiRoutingsTransTmp(transId, businessUnitName, session);

            }

            tx.commit();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Processing " + poDetailProcessCount +" Purchase Detail records", logs);
            session.close();
        }

    }

    private List<Object[]> getPoDetailsForRoutingCron(GBusinessUnit businessUnit, Session session) throws Exception {

        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT rp.*,  rr.trans_id, gi.COMM_REF_NUM, gi.PART_GROUP ");
        sql.append(" from ri_po_line_item rp, ri_routings_trans_tmp rr, G_ITEM_MASTER gi ");
        sql.append(" where rr.TRANS_TYPE = 'P' ");
        sql.append(" and rr.r_status = 'P' ");
        sql.append(" and rp.R_STATUS = 'A' ");
        sql.append(" and rr.BUSINESS_UNIT = :BU ");
        sql.append(" and gi.part_number = COALESCE(rp.ALT_MAT_NUM,rp.PART_NUMBER) ");
        sql.append(" and gi.business_Unit in (:BU, :MBU) ");
        sql.append(" and rp.po_number = rr.po_number ");
        sql.append(" and rp.RELEASE_NUM = rr.RELEASE_NUM ");
        sql.append(" and rp.po_line = rr.po_line ");
        sql.append(" and rp.business_unit = rr.business_unit ");
        sql.append(" and rp.R_STATUS = 'A'; ");

        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("BU", businessUnit.getBusinessUnit());
        query.setParameter("MBU", businessUnit.getParentBu());

        List<Object[]> poDetailList = query.list();
        return poDetailList;
    }

    private Boolean addRowsInTable(String tableName, String businessUnit, String poNumber, Long poLine, String poLineStatus, String routeCodeSn,
                                   String partNumber, String partRevision, String partGroup, String insRequired, Session session,
                                   long logId, List<AgentLogDTO> logs) throws Exception {

        if (session == null) {
            SessionFactory interfaceSessionFactory = HostConnectionUtils.getSessionFactoryForConfiguration("dbType", "connectionUrl", "username", "password");
            //todo use interfaceSessionFactory instead of sessionFactory
            session = sessionFactory.openSession();
        }

        try {
            StringBuilder sb = new StringBuilder(2000);
            sb.append(" INSERT INTO " + tableName + " ( \n" +
                    "   BUSINESS_UNIT, PO_NUMBER, PO_LINE, PO_LINE_STATUS, ROUTE_CODE_SN, PART_NUMBER, PART_REVISION, PART_GROUP, INSP_REQUIRED  \n" +
                    "      ) values (  \n" +
                    "   :BUSINESS_UNIT, :PO_NUMBER, :PO_LINE, :PO_LINE_STATUS, :ROUTE_CODE_SN, :PART_NUMBER, :PART_REVISION, :PART_GROUP, :INSP_REQUIRED  ) ");


            SQLQuery query = session.createSQLQuery(sb.toString());
            query.setParameter("BUSINESS_UNIT", businessUnit);
            query.setParameter("PO_NUMBER", poNumber);
            query.setParameter("PO_LINE", poLine);
            query.setParameter("PO_LINE_STATUS", poLineStatus);
            query.setParameter("ROUTE_CODE_SN", routeCodeSn);
            query.setParameter("PART_NUMBER", partNumber);
            query.setParameter("PART_REVISION", partRevision);
            query.setParameter("PART_GROUP", partGroup);
            query.setParameter("INSP_REQUIRED", insRequired);
            query.executeUpdate();

        } catch (Exception e) {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Saved PO detail: " + poNumber + "; Exception: " + e.getMessage(), logs);
            return false;
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return true;
    }

    private void updateRiRoutingsTransTmp(Long transId, String businessUnit, Session session) {

        StringBuilder sb = new StringBuilder(2000);
        sb.append(" UPDATE RI_ROUTINGS_TRANS_TMP \n" +
                "   SET R_STATUS = :R_STATUS  \n" +
                "   WHERE TRANS_ID = :TRANS_ID AND BUSINESS_UNIT = :BUSINESS_UNIT ");

        if (session == null) {
            session = sessionFactory.getCurrentSession();
        }

        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("TRANS_ID", transId);
        query.setParameter("R_STATUS", "D");
        query.executeUpdate();
    }
}
