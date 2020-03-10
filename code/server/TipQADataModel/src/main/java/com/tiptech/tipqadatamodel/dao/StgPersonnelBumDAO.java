// LINT_TAG 383E09594DB6113BBBFF210F8F14510C4BE8179A2E511FEE7C59A736CD84C368
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgPersonnelBum;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import java.util.Date;
import java.util.List;
@Repository(value = "StgPersonnelBumDAO")
public class StgPersonnelBumDAO {

    final static Logger logger = LogManager.getLogger(StgPersonnelBumDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;

    public Boolean saveOrUpdatePersonnelBum(StgPersonnelBum personnelBum, Boolean isNewRecord, long logId,
                                            AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        Session session = null;
        Transaction tx = null;
        try {
            session = sessionFactory.openSession();
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            validateStgPersonnelBum(personnelBum, logId, agentInfo, logs);
            if (isNewRecord) {
                session.save(personnelBum);
            } else {
                session.update(personnelBum);
            }
            tx.commit();
            response = true;
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            if(tx != null){
                tx.rollback();
            }
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Failed Saving PersonnelBum record Dept Num: " + personnelBum.getDeptNum() + "; Exception: " + e.getMessage(), logs, stackTrace);
        } finally {
            session.close();
        }
        return response;
    }
    
    public Boolean saveOrUpdatePersonnelBum(StgPersonnelBum personnelBum) throws Exception {
        Boolean response = false;

        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(personnelBum);
            tx.commit();
            response = true;

        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            logger.error(e);
            throw e;
        } finally {
            session.close();
        }

        return response;
    }

    private void validateStgPersonnelBum(StgPersonnelBum stgPersonnelBum, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Date currentTime = dateUtils.getCurrentDBDate();
        stgPersonnelBum.setBusinessUnit(stgPersonnelBum.validate("BUSINESS_UNIT", stgPersonnelBum.getBusinessUnit(), 3, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnelBum.setrStatus(stgPersonnelBum.validate("R_STATUS", stgPersonnelBum.getrStatus(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnelBum.setTransType(stgPersonnelBum.validate("TRANS_TYPE", stgPersonnelBum.getTransType(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnelBum.setTmSupervisor(stgPersonnelBum.validate("TM_SUPERVISOR", stgPersonnelBum.getTmSupervisor(), 20, false, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnelBum.setDeptNum(stgPersonnelBum.validate("DEPT_NUM", stgPersonnelBum.getDeptNum(), 20, false, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnelBum.setLocationCode(stgPersonnelBum.validate("LOCATION_CODE", stgPersonnelBum.getLocationCode(), 20, false, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnelBum.setWorkShift(stgPersonnelBum.validate("WORK_SHIFT", stgPersonnelBum.getWorkShift(), 20, false, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnelBum.setLoginid(stgPersonnelBum.validate("LOGINID", stgPersonnelBum.getLoginid(), 8, false, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnelBum.setAcSupervisor(stgPersonnelBum.validate("AC_SUPERVISOR", stgPersonnelBum.getAcSupervisor(), 8, false, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnelBum.setPersonnelTitle(stgPersonnelBum.validate("PERSONNEL_TITLE", stgPersonnelBum.getPersonnelTitle(), 40, false, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnelBum.setTmAllowBuAccess(stgPersonnelBum.validate("TM_ALLOW_BU_ACCESS", stgPersonnelBum.getTmAllowBuAccess(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnelBum.setAcAllowBuAccess(stgPersonnelBum.validate("AC_ALLOW_BU_ACCESS", stgPersonnelBum.getAcAllowBuAccess(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnelBum.setInstructor(stgPersonnelBum.validate("INSTRUCTOR", stgPersonnelBum.getInstructor(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnelBum.setShowPartCost(stgPersonnelBum.validate("SHOW_PART_COST", stgPersonnelBum.getShowPartCost(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnelBum.setProjectAccess(stgPersonnelBum.validate("PROJECT_ACCESS", stgPersonnelBum.getProjectAccess(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnelBum.setPrintPartCost(stgPersonnelBum.validate("PRINT_PART_COST", stgPersonnelBum.getPrintPartCost(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnelBum.setAcTrace(stgPersonnelBum.validate("AC_TRACE", stgPersonnelBum.getAcTrace(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnelBum.setAmTrace(stgPersonnelBum.validate("AM_TRACE", stgPersonnelBum.getAmTrace(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnelBum.setCaTrace(stgPersonnelBum.validate("CA_TRACE", stgPersonnelBum.getCaTrace(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnelBum.setChTrace(stgPersonnelBum.validate("CH_TRACE", stgPersonnelBum.getChTrace(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnelBum.setDmTrace(stgPersonnelBum.validate("DM_TRACE", stgPersonnelBum.getDmTrace(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnelBum.setGtTrace(stgPersonnelBum.validate("GT_TRACE", stgPersonnelBum.getGtTrace(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnelBum.setIpTrace(stgPersonnelBum.validate("IP_TRACE", stgPersonnelBum.getIpTrace(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnelBum.setNcTrace(stgPersonnelBum.validate("NC_TRACE", stgPersonnelBum.getNcTrace(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnelBum.setPsTrace(stgPersonnelBum.validate("PS_TRACE", stgPersonnelBum.getPsTrace(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnelBum.setRiTrace(stgPersonnelBum.validate("RI_TRACE", stgPersonnelBum.getRiTrace(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnelBum.setSnTrace(stgPersonnelBum.validate("SN_TRACE", stgPersonnelBum.getSnTrace(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnelBum.setSpcTrace(stgPersonnelBum.validate("SPC_TRACE", stgPersonnelBum.getSpcTrace(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnelBum.setSrTrace(stgPersonnelBum.validate("SR_TRACE", stgPersonnelBum.getSrTrace(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnelBum.setTmTrace(stgPersonnelBum.validate("TM_TRACE", stgPersonnelBum.getTmTrace(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnelBum.setSprTrace(stgPersonnelBum.validate("SPR_TRACE", stgPersonnelBum.getSprTrace(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnelBum.setErrorMsg(stgPersonnelBum.validate("ERROR_MSG", stgPersonnelBum.getErrorMsg(), 1, false, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnelBum.setPersonnelId(stgPersonnelBum.validate("PERSONNEL_ID", stgPersonnelBum.getPersonnelId(), 20, false, logId, agentInfo, agentLog, currentTime, logs));
    }

    public List<StgPersonnelBum> getStgPersonnelBumList(String businessUnit) {
        Session session = sessionFactory.openSession();

        Criteria cr = session.createCriteria(StgPersonnelBum.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        List<StgPersonnelBum> stgPersonnelBumList = (List<StgPersonnelBum>) cr.list();

        session.close();
        return  stgPersonnelBumList;
    }

}
