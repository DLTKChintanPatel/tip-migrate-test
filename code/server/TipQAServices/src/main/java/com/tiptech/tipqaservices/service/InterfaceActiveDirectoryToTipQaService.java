package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.domain.ActiveDirectoryConfigurationObj;
import com.tiptech.tipqadatamodel.domain.GHostTableDates;
import com.tiptech.tipqadatamodel.domain.HostToQAOptions;
import com.tiptech.tipqadatamodel.domain.SAPOptions;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentProcessRequestDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceAgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.ldap.core.LdapTemplate;
import org.springframework.ldap.core.support.LdapContextSource;
import org.springframework.stereotype.Repository;

import java.util.Date;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

@Repository(value = "InterfaceActiveDirectoryToTipQaService")
@Scope("singleton")
public class InterfaceActiveDirectoryToTipQaService extends InterfaceERPService {
    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private InterfaceService interfaceService;

    Boolean integrateActiveDirectoryIntoPersonnelAgent(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        InterfaceAgentLogDTO logDTO = new InterfaceAgentLogDTO(agentInfo, logId);
        try {
            HostToQAOptions hostToQAOptions = agentInfo.getInterfaceOptions().hostToQAOptions;
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Integrating Active Directory into Personnel Agent");
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "PERSONNEL");
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            Date hostLastImportDate = dateUtils.getCurrentDBDate();
            LdapTemplate activeDirectoryContext = interfaceService.createActiveDirectoryContext(agentInfo.getInterfaceOptions().hostToQAOptions.activeDirectoryConfigurationObj);
            try {

            }  finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceActiveDirectoryToTipQaService.integrateActiveDirectoryIntoPersonnelAgent", logDTO);
        } finally {
            agentLog.pushAgentLog(logDTO.getLogs(), true);
            agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Integration of Active Directory into Personnel Agent");
        }
        return response;
    }
}
