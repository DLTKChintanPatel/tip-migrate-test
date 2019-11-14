// LINT_TAG 3D290344D6AD65B94622792F60D2110DD2DCE08C4CFCAA892F25F1D7074C885D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgCommCode;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author mob
 */
@Repository(value = "InterfaceSAPToTipQaDAO")
@Transactional
public class InterfaceSAPToTipQaDAO {
    
    final static Logger logger = LogManager.getLogger(InterfaceSAPToTipQaDAO.class);
    
    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private StgCommCodeDAO stgCommCodeDAO;

    @Autowired
    private AgentLog agentLog;

    public Boolean processAgentCommodity(AgentInfoDTO agentInfo, StgCommCode commodity, long logId) throws Exception {
        Boolean response = false;

        try {
            List<AgentLogDTO> logs = new ArrayList<>();
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Commodity");

            if (!isNull(commodity)) {
                try {
                    agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Commodity record: "+ commodity.getCommRefNum());
                    commodity.setTransType("A");
                    commodity.setrStatus("A");  //MSGFN
                    commodity.setBusinessUnit(agentInfo.getBusinessUnit());
                    commodity.setHostLastImportDate(dateUtils.getDateTime());
                    commodity.setHostMrpType(agentInfo.getMrpType());
                    commodity.setHostLastModifiedDate(dateUtils.getDateTime());

                    response = stgCommCodeDAO.saveCommodityCode(commodity, true, logId, agentInfo, logs);

                } finally {
                }
            }
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Commodity");

        } catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceSAPToTipQaDAO.processAgentCommodity Exception: " + e.getMessage());
        }
        return response;
    }

}
