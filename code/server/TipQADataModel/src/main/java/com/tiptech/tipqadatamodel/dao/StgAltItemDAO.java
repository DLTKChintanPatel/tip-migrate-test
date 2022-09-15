// LINT_TAG 71122B8D7AD9C8CD10EA8B0B46E1D51C4516EB5563629AC1CD3641FE7489F30C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgAltItem;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.ClassValidationDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

/**
 *
 * @author mob
 */
@Repository(value = "StgAltItemDAO")
@Transactional
public class StgAltItemDAO extends BaseDAO{

    final static Logger logger = LogManager.getLogger(StgAltItemDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;

    public List<StgAltItem> getAltItem(String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<StgAltItem> criteria = builder.createQuery(StgAltItem.class);
        Root<StgAltItem> root = criteria.from(StgAltItem.class);
        List<String> transTypes = new ArrayList<>();
        transTypes.add("A");
        transTypes.add("U");
        transTypes.add("D");

        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), businessUnit),
                builder.equal(root.get("rStatus"), "A"),
                builder.in(root.get("transType")).value(transTypes)
        );
        List<StgAltItem> response = session.createQuery(criteria).getResultList();
        return response;
    }

    public Boolean saveAltItem(StgAltItem altItem, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception{
        Boolean response = false;
        Transaction tx = null;

        Session session = sessionFactory.openSession();
        try {
            validateAltItem(altItem, logId, agentInfo, logs);
            if (altItem.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(altItem);
                }
                else{
                    session.update(altItem);
                }

                tx.commit();
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Alternate Item: Part Number: " + altItem.getPartNumber() + "; Sequence: " + altItem.getAltPartSeqNo()
                                + "; Mfg. PN: " + altItem.getMfgPartNumber() + "; Supplier PN: " + altItem.getSupplierPartNumber() , logs);
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail: " + altItem , logs);
            }
            response = true;
        }
        catch (Exception e) {
            altItem.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved Alternate Item: Part Number: " + altItem.getPartNumber() + "; Sequence: " + altItem.getAltPartSeqNo()
                            + "; Mfg. PN: " + altItem.getMfgPartNumber() + "; Supplier PN: " + altItem.getSupplierPartNumber() + "; Exception: " + e.getMessage(), logs);
            if (tx != null) {
                tx.rollback();
            }
            logger.error("StgAltItemDAO.saveAltItem Exception : ", e);
            throw e;
        } finally {
            session.close();
        }
        return response;
    }

    public Long geMaxAltPartSeqNo(String partNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgAltItem.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("partNumber", partNumber));
        cr.setProjection(Projections.max("altPartSeqNo"));
        Long altPartSeqNo = (Long) cr.uniqueResult();
        return altPartSeqNo == null ? 0 : altPartSeqNo;
    }

    private void validateAltItem(StgAltItem altItem, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(altItem, logId, agentInfo, currentTime, logs, null, null);
        altItem.validateAllStringColumns(validationDto);
    }
}
