// LINT_TAG A8B35CBBCD76B3C0136934F686E1D27AA7C0A457CE73D12C76F9553ED08462A6
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgSnTransTmp;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.ClassValidationDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.sql.SQLException;
import java.util.Date;
import java.util.List;

@Repository(value = "StgSnTransTmpDAO")
@Transactional
public class StgSnTransTmpDAO extends BaseDAO {
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private DateUtils dateUtils;

    private void validateStgSnTransTmp(StgSnTransTmp stgSnTransTmp, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(stgSnTransTmp, logId, agentInfo, currentTime, logs);
        stgSnTransTmp.validateAllStringColumns(validationDto);
    }

    public boolean saveOrUpdateStgSnTransTmp(StgSnTransTmp stgSnTransTmp, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Boolean isSuccess = false;
        
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            validateStgSnTransTmp(stgSnTransTmp, logId, agentInfo, logs);
            if (stgSnTransTmp.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                session.saveOrUpdate(stgSnTransTmp);

                tx.commit();
                isSuccess = true;
            }
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }

        return isSuccess;
    }

    public boolean saveOrUpdateStgSnTransTmp(List<StgSnTransTmp> stgSnTransTmpList, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Boolean isSuccess = false;
        
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(5000);
            for (StgSnTransTmp stgSnTransTmp: stgSnTransTmpList) {
                validateStgSnTransTmp(stgSnTransTmp, logId, agentInfo, logs);
                if (stgSnTransTmp.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                    session.saveOrUpdate(stgSnTransTmp);
                }
            }
            tx.commit();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        
        return isSuccess;
    }
}
