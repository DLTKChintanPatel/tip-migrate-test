// LINT_TAG 659861FF3C311F47F2BC3BACF2A62AF58CDD4F34588625D86ADF1D7E0C0DC14C
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgPoDistributions;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.sql.SQLException;

@Repository(value = "StgPoDistributionsDAO")
@Transactional
public class StgPoDistributionsDAO {
    final static Logger logger = LogManager.getLogger(StgPoDistributions.class);
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    @Transactional
    public Boolean savePoDistributions(StgPoDistributions poDistributions,Boolean isNewRecord, long logId,
                                       AgentInfoDTO agentInfo ) throws IOException, SQLException {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
//            validatePoDistribution(poDistributions,logId,agentInfo) @TODO
            if (poDistributions.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(poDistributions);
                }
                else{
                    session.update(poDistributions);
                }

                tx.commit();
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Po Distribution : " + poDistributions.getPoNumber());
            }
            response = true;
        } catch (Exception e) {
            poDistributions.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved Po Distribution: " +  poDistributions.getPoNumber() + "; Exception: " + e.getMessage());
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }finally {
            session.close();
        }
        return  response;
    }
}
