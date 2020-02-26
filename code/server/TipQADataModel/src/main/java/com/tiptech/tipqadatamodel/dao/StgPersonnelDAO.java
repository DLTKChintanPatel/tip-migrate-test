// LINT_TAG 299FE17F8FFD00587ABEBA9CD8AC30DC07125A363DE97B9302C5E16A0F2DD33E
package com.tiptech.tipqadatamodel.dao;
import com.tiptech.tipqadatamodel.dao.BaseDAO.QueryCondition;
import com.tiptech.tipqadatamodel.domain.StgPersonnel;
import com.tiptech.tipqadatamodel.domain.TmPersonnel;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import java.util.Date;
import java.util.List;
import java.util.Objects;

@Repository(value = "StgPersonnelDAO")

@Transactional
public class StgPersonnelDAO extends BaseDAO{
    final static Logger logger = LogManager.getLogger(StgPersonnelDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;

    public Boolean saveOrUpdatePersonnel(StgPersonnel personnel, Boolean isNewRecord, long logId,
                                         AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            validateStgPersonnel(personnel, logId, agentInfo, logs);
            if (isNewRecord) {
                session.save(personnel);
            } else {
                session.update(personnel);
            }
            tx.commit();
            response = true;
        } catch (Exception e) {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved Personnel record: " + personnel.getFirstname() + "; Exception: " + e.getMessage(), logs);
            logger.error(e);
            if(tx!= null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return response;
    }

    private void validateStgPersonnel(StgPersonnel stgPersonnel, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Date currentTime = dateUtils.getCurrentDBDate();
        stgPersonnel.setTmAcRecord(stgPersonnel.validate("TM_AC_RECORD", stgPersonnel.getTmAcRecord(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnel.setrStatus(stgPersonnel.validate("R_STATUS", stgPersonnel.getrStatus(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnel.setTransType(stgPersonnel.validate("TRANS_TYPE", stgPersonnel.getTransType(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnel.setPersonnelId(stgPersonnel.validate("PERSONNEL_ID", stgPersonnel.getPersonnelId(), 20, false, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnel.setLoginid(stgPersonnel.validate("LOGINID", stgPersonnel.getLoginid(), 8, false, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnel.setLoginidAlias(stgPersonnel.validate("LOGINID_ALIAS", stgPersonnel.getLoginidAlias(), 50, false, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnel.setFirstname(stgPersonnel.validate("FIRSTNAME", stgPersonnel.getFirstname(), 80, false, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnel.setMiddleInitial(stgPersonnel.validate("MIDDLE_INITIAL", stgPersonnel.getMiddleInitial(), 1, false, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnel.setLastname(stgPersonnel.validate("LASTNAME", stgPersonnel.getLastname(), 80, false, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnel.setPhone(stgPersonnel.validate("PHONE", stgPersonnel.getPhone(), 25, false, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnel.setPhoneExtension(stgPersonnel.validate("PHONE_EXTENSION", stgPersonnel.getPhoneExtension(), 10, false, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnel.setEmail(stgPersonnel.validate("EMAIL", stgPersonnel.getEmail(), 100, false, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnel.setPersonnelType(stgPersonnel.validate("PERSONNEL_TYPE", stgPersonnel.getPersonnelType(), 20, false, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnel.setPersonnelClass(stgPersonnel.validate("PERSONNEL_CLASS", stgPersonnel.getPersonnelClass(), 20, false, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnel.setInspStampId(stgPersonnel.validate("INSP_STAMP_ID", stgPersonnel.getInspStampId(), 20, false, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnel.setWorkCenter(stgPersonnel.validate("WORK_CENTER", stgPersonnel.getWorkCenter(), 30, false, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnel.setValidDl(stgPersonnel.validate("VALID_DL", stgPersonnel.getValidDl(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnel.setDevPlanCreated(stgPersonnel.validate("DEV_PLAN_CREATED", stgPersonnel.getDevPlanCreated(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnel.setDfltBusinessUnit(stgPersonnel.validate("DFLT_BUSINESS_UNIT", stgPersonnel.getDfltBusinessUnit(), 3, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnel.setShowStatus(stgPersonnel.validate("SHOW_STATUS", stgPersonnel.getShowStatus(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnel.setReceiveAmEmail(stgPersonnel.validate("RECEIVE_AM_EMAIL", stgPersonnel.getReceiveAmEmail(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnel.setReceiveCaEmail(stgPersonnel.validate("RECEIVE_CA_EMAIL", stgPersonnel.getReceiveCaEmail(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnel.setReceiveChEmail(stgPersonnel.validate("RECEIVE_CH_EMAIL", stgPersonnel.getReceiveChEmail(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnel.setReceiveDmEmail(stgPersonnel.validate("RECEIVE_DM_EMAIL", stgPersonnel.getReceiveDmEmail(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnel.setReceiveNcEmail(stgPersonnel.validate("RECEIVE_NC_EMAIL", stgPersonnel.getReceiveNcEmail(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnel.setReceiveTmEmail(stgPersonnel.validate("RECEIVE_TM_EMAIL", stgPersonnel.getReceiveTmEmail(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnel.setReceiveSprEmail(stgPersonnel.validate("RECEIVE_SPR_EMAIL", stgPersonnel.getReceiveSprEmail(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnel.setReceiveRiEmail(stgPersonnel.validate("RECEIVE_RI_EMAIL", stgPersonnel.getReceiveRiEmail(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnel.setReceiveGtEmail(stgPersonnel.validate("RECEIVE_GT_EMAIL", stgPersonnel.getReceiveGtEmail(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnel.setErrorMsg(stgPersonnel.validate("ERROR_MSG", stgPersonnel.getErrorMsg(), 23, false, logId, agentInfo, agentLog, currentTime, logs));
        stgPersonnel.setHostMrpType(stgPersonnel.validate("HOST_MRP_TYPE", stgPersonnel.getHostMrpType(), 20, true, logId, agentInfo, agentLog, currentTime, logs));
    }

    public List<StgPersonnel> getStgPersonnelList(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(StgPersonnel.class);
        cr.add(Restrictions.eq("dfltBusinessUnit", businessUnit));
        String rStatusArr[] = {"A", "I"};
        cr.add(Restrictions.in("rStatus", rStatusArr));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        List<StgPersonnel> stgPersonnelList = (List<StgPersonnel>) cr.list();       
        return  stgPersonnelList;
    }

    public TmPersonnel getTmPersonnel(String loginid, String personnelId) throws Exception{
        List<QueryCondition> conditions = new ArrayList();
        if(!StringHelper.isNullorEmpty(loginid)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginid));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "loginid", null));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "personnelId", personnelId));
        TmPersonnel tmPersonnel = (TmPersonnel) querySingle(TmPersonnel.class, conditions);
        if(Objects.isNull(tmPersonnel)) {
            tmPersonnel = new TmPersonnel();
            tmPersonnel.setRStatus("A");
        }
        return tmPersonnel;
    }
}
