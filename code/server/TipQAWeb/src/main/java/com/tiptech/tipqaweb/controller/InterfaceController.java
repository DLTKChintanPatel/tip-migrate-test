// LINT_TAG E05F8429214FA6680587A96261A107E1398A4D8FC4F295E9537E761324CC82CD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.domain.GInterfaceProfileBu;
import com.tiptech.tipqadatamodel.dto.AgentInfoListResponseDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogListResponseDTO;
import com.tiptech.tipqadatamodel.dto.AgentProcessRequestDTO;
import com.tiptech.tipqadatamodel.dto.AgentServersResponseDTO;
import com.tiptech.tipqadatamodel.dto.AgentsInfoRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.D365RestConnectionRequestDTO;
import com.tiptech.tipqadatamodel.dto.DbConnectionRequestDTO;
import com.tiptech.tipqadatamodel.dto.DeltekRestConnectionRequestDTO;
import com.tiptech.tipqadatamodel.dto.EmailMsgRequestDTO;
import com.tiptech.tipqadatamodel.dto.EmailMsgResponseDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileListResponseDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileRequestDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.dto.MrpTypesResponseDTO;
import com.tiptech.tipqadatamodel.dto.MrpVersionsRequestDTO;
import com.tiptech.tipqadatamodel.dto.MrpVersionsResponseDTO;
import com.tiptech.tipqadatamodel.dto.RefreshSendAndCompleteResponseAndBUDTO;
import com.tiptech.tipqadatamodel.dto.ResponseDTO;
import com.tiptech.tipqadatamodel.dto.RestConnectionRequestDTO;
import com.tiptech.tipqadatamodel.dto.SAPAgentProcessRequestDTO;
import com.tiptech.tipqadatamodel.dto.SoapConnectionRequestDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ActiveDirectoryConnectionTestReqDTO;
import com.tiptech.tipqaservices.dto.ActiveDirectoryStgTableMapReqDTO;
import com.tiptech.tipqaservices.dto.ActiveDirectoryStgTableMapRespDTO;
import com.tiptech.tipqaservices.dto.AgentLogUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.AgentLogUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.AgentsAdministrationRequestDTO;
import com.tiptech.tipqaservices.dto.AgentsAdministrationResponseDTO;
import com.tiptech.tipqaservices.dto.AgentsAdministrationSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ChangeAgentStatusRequestDTO;
import com.tiptech.tipqaservices.dto.CpwwsgenericmoduleServiceClientBaseResponseDTO;
import com.tiptech.tipqaservices.dto.GetAgentMaintenanceGridColumnsRequestDTO;
import com.tiptech.tipqaservices.dto.GetAgentMaintenanceGridColumnsresponseDTO;
import com.tiptech.tipqaservices.dto.GetAgentMaintenanceGridDataRequestDTO;
import com.tiptech.tipqaservices.dto.GetAgentMaintenanceGridDataResponseDTO;
import com.tiptech.tipqaservices.dto.GetAgentOverwriteSettingsRequestDTO;
import com.tiptech.tipqaservices.dto.GetAgentOverwriteSettingsResponseDTO;
import com.tiptech.tipqaservices.dto.ResendErroredEmailRequest;
import com.tiptech.tipqaservices.dto.SaveAgentGridMaintenanceDataRequestDTO;
import com.tiptech.tipqaservices.dto.SmtpConnectionTestRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateAgentStatusViewRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateAgentStatusViewResponseDTO;
import com.tiptech.tipqaservices.dto.UpdateHostOrganizationRequestDTO;
import com.tiptech.tipqaservices.service.*;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;
import com.tiptech.tipqadatamodel.util.AESUtil;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author mob
 */
@RestController(value = "InterfaceController")
public class InterfaceController {
    
    final static Logger logger = LogManager.getLogger(InterfaceController.class);
    
    @Autowired
    private InterfaceService interfaceService;

    @Autowired
    private InterfaceOracleToTipQaService interfaceOracleToTipQaService;

    @Autowired
    private InterfaceTipQaToOracleService interfaceTipQaToOracleService;

    @Autowired
    private InterfaceTipQaToDeltekService interfaceTipQaToDeltekService;

    @Autowired
    private InterfaceDeltekToTipQaService interfaceDeltekToTipQaService;

    @Autowired
    private InterfaceToTipQaService interfaceToTipQaService;

    @Autowired
    private InterfaceCronsService interfaceCronsService;
    
    @Autowired
    private InterfaceReportsService interfaceReportsService;

    @Autowired
    private TipQaCommodityAgent tipQaCommodityAgent;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    ProcessAgentService processAgentService;

    @Autowired
    InterfaceSAPToTipQaService interfaceSAPToTipQaService;

    @Autowired
    InterfaceD365ToTipQaService interfaceD365ToTipQaService;

    @Autowired
    InterfaceTipQaToSAPService interfaceTipQaToSAPService;

    @Autowired
    InterfaceTipQaToD365Service interfaceTipQaToD365Service;
    
    @RequestMapping(value = "/interface/getProfile", method = RequestMethod.PUT)
    public @ResponseBody
    InterfaceProfileListResponseDTO getInterfaceProfile(@RequestBody InterfaceProfileRequestDTO request) {
        InterfaceProfileListResponseDTO response = new InterfaceProfileListResponseDTO();
        //this end-point is not being called from front-end
        try {
            if (request != null && request.validate()) {
                List<InterfaceProfileToBuDTO> list = new ArrayList<>();
                list.add(interfaceService.getInterfaceProfile(request.getProfileName(), request.getBusinessUnit()));
                response.setInterfaceProfileToBuDTO(list);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/interface/getProfiles", method = RequestMethod.PUT)
    public @ResponseBody
    InterfaceProfileListResponseDTO getInterfaceProfiles(@RequestBody InterfaceProfileRequestDTO request) {
        InterfaceProfileListResponseDTO response = null;
        AESUtil aesUtil = new AESUtil();
        try {
            if (request != null && request.validate()) {
                response = interfaceService.getInterfaceProfiles(null, request.getBusinessUnit());
                List<InterfaceProfileToBuDTO> interfaceProfileToBuDTOList = response.getInterfaceProfileToBuDTO();
                if(interfaceProfileToBuDTOList != null && interfaceProfileToBuDTOList.size() > 0) {
                    for (InterfaceProfileToBuDTO interfaceProfileToBuDTO : interfaceProfileToBuDTOList) {
                        if(interfaceProfileToBuDTO.getSchemaPassword()!= null && !interfaceProfileToBuDTO.getSchemaPassword().isEmpty()) {
                            interfaceProfileToBuDTO.setSchemaPassword(aesUtil.encrypt("passphrase", interfaceProfileToBuDTO.getSchemaPassword()));
                        }
                        if(interfaceProfileToBuDTO.getDbConnUrl()!= null && !interfaceProfileToBuDTO.getDbConnUrl().isEmpty() && !interfaceProfileToBuDTO.getDbConnUrl().equalsIgnoreCase("N/A")) {
                            interfaceProfileToBuDTO.setDbConnUrl(aesUtil.encrypt("passphrase", interfaceProfileToBuDTO.getDbConnUrl()));
                        }
                        if(interfaceProfileToBuDTO.getSchemaName() != null && !interfaceProfileToBuDTO.getSchemaName().isEmpty()) {
                            interfaceProfileToBuDTO.setSchemaName(aesUtil.encrypt("passphrase", interfaceProfileToBuDTO.getSchemaName()));
                        }
                    }
                }
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new InterfaceProfileListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/interface/saveProfile", method = RequestMethod.PUT)
    public ResponseDTO saveInterfaceProfile(@RequestBody InterfaceProfileRequestDTO request) {
        ResponseDTO response = new ResponseDTO();
        AESUtil aesUtil = new AESUtil();
        try {
            if (request != null && request.validate()) {
                if(request.getSchemaName()!= null && !request.getSchemaName().isEmpty()) {
                    request.setSchemaName(aesUtil.decrypt("passphrase", request.getSchemaName()));
                }
                if(request.getSchemaPassword()!= null && !request.getSchemaPassword().isEmpty()) {
                    request.setSchemaPassword(aesUtil.decrypt("passphrase", request.getSchemaPassword()));
                }
                if(request.getDbConnUrl()!= null && !request.getDbConnUrl().isEmpty()  && !request.getDbConnUrl().equalsIgnoreCase("N/A")) {
                    request.setDbConnUrl(aesUtil.decrypt("passphrase", request.getDbConnUrl()));
                }

                response.setData(interfaceService.saveInterfaceProfile(request));
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/interface/deleteProfile", method = RequestMethod.PUT)
    public @ResponseBody
    ResponseDTO deleteInterfaceProfile(@RequestBody InterfaceProfileRequestDTO request) {
        ResponseDTO response = new ResponseDTO();
        try {
            if (request != null && request.validate()) {
                response.setData(interfaceService.saveInterfaceProfile(request));
            }
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
            response.setMessage(ex.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/interface/getMrpTypes", method = RequestMethod.PUT)
    public @ResponseBody
    MrpTypesResponseDTO getMrpTypes() {
        MrpTypesResponseDTO response;
        try {
            response = interfaceService.getMrpTypes();
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new MrpTypesResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }


    @RequestMapping(value = "/interface/getMrpVersions", method = RequestMethod.PUT)
    public @ResponseBody
    MrpVersionsResponseDTO getMrpVersions(@RequestBody MrpVersionsRequestDTO request) {
        MrpVersionsResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = interfaceService.getMrpVersions(request.getMrpType());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new MrpVersionsResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/interface/testDbConnection", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO testDbConnection(@RequestBody DbConnectionRequestDTO request) {
        BaseDTO response = null;
        AESUtil aesUtil = new AESUtil();
        try {
            if (request != null && request.validate()) {
                if (request.getSchemaName() != null && !request.getSchemaName().isEmpty()) {
                    request.setSchemaName(aesUtil.decrypt("passphrase", request.getSchemaName()));
                }
                if (request.getSchemaPassword() != null && !request.getSchemaPassword().isEmpty()) {
                    request.setSchemaPassword(aesUtil.decrypt("passphrase", request.getSchemaPassword()));
                }
                if (request.getDbConnUrl() != null && !request.getDbConnUrl().isEmpty()
                        && !request.getDbConnUrl().equalsIgnoreCase("N/A")) {
                    request.setDbConnUrl(aesUtil.decrypt("passphrase", request.getDbConnUrl()));
                }
                response = interfaceService.testDbConnection(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.toString());
        }
        return response;
    }


    @RequestMapping(value = "/interface/testRestConnection", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO testRestConnection(@RequestBody RestConnectionRequestDTO request) {
        BaseDTO response = null;
        try {
            response = interfaceService.testRestConnection(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.toString());
        }
        return response;
    }

    @RequestMapping(value = "/interface/testD365RestConnection", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO testD365RestConnection(@RequestBody D365RestConnectionRequestDTO request) {
        BaseDTO response = null;
        try {
            response = interfaceService.testD365RestConnection(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.toString());
        }
        return response;
    }

    @RequestMapping(value = "/interface/testDeltekRestConnection", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO testDeltekRestConnection(@RequestBody DeltekRestConnectionRequestDTO request) {
        BaseDTO response = null;
        try {
            response = interfaceService.testRestConnection(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.toString());
        }
        return response;
    }

    @RequestMapping(value = "/interface/getAgentServers", method = RequestMethod.PUT)
    public @ResponseBody
    AgentServersResponseDTO getAgentServers() {
        AgentServersResponseDTO response;
        try {
            response = interfaceService.getAgentServers();
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AgentServersResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/interface/getAgentInfo", method = RequestMethod.PUT)
    public @ResponseBody
    AgentInfoListResponseDTO getAgentInfo(@RequestBody UpdateAgentStatusViewRequestDTO request) {
        AgentInfoListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = interfaceService.getAgentInfo(request.getAgentStatusPk());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AgentInfoListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/interface/getAgentsInfo", method = RequestMethod.PUT)
    public @ResponseBody
    AgentInfoListResponseDTO getAgentsInfo(@RequestBody AgentsInfoRequestDTO request) {
        AgentInfoListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = interfaceService.getAgentsInfo(request.getBusinessUnit(), request.getServiceType());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AgentInfoListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/interface/getAgentDetail", method = RequestMethod.PUT)
    public @ResponseBody
    AgentInfoListResponseDTO getAgentDetail(@RequestBody AgentsInfoRequestDTO request) {
        AgentInfoListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = interfaceService.getAgentDetail(request.getBusinessUnit(), request.getAgentType(), request.getInterfaceType(), request.getServiceType());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AgentInfoListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/interface/getEmailMsg", method = RequestMethod.PUT)
    public @ResponseBody
    EmailMsgResponseDTO getEmailMsg(@RequestBody EmailMsgRequestDTO request) {
        EmailMsgResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = interfaceService.getEmailMsg(request.getBusinessUnit());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new EmailMsgResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/interface/saveAgentsInfo", method = RequestMethod.PUT)
    public @ResponseBody
    UpdateAgentStatusViewResponseDTO saveAgentsInfo(@RequestBody UpdateAgentStatusViewRequestDTO request) {
        UpdateAgentStatusViewResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = interfaceService.saveAgentsInfo(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new UpdateAgentStatusViewResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/interface/getAgentOverwriteSettings", method = RequestMethod.PUT)
    public @ResponseBody
    GetAgentOverwriteSettingsResponseDTO getAgentOverwriteSettings(@RequestBody GetAgentOverwriteSettingsRequestDTO request) {
        GetAgentOverwriteSettingsResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = interfaceService.getAgentOverwriteSettings(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetAgentOverwriteSettingsResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/interface/saveAgentOverwriteSettings", method = RequestMethod.PUT)
    public @ResponseBody
    GetAgentOverwriteSettingsResponseDTO saveAgentOverwriteSettings(@RequestBody GetAgentOverwriteSettingsResponseDTO request) {
        GetAgentOverwriteSettingsResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = interfaceService.saveAgentOverwriteSettings(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetAgentOverwriteSettingsResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/interface/updateHostOrganizationForAgents", method = RequestMethod.PUT)
    public @ResponseBody
    AgentInfoListResponseDTO updateHostOrganizationForAgents(@RequestBody UpdateHostOrganizationRequestDTO request) {
        AgentInfoListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = interfaceService.updateHostOrganizationForAgents(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AgentInfoListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/interface/changeAgentStatus", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO changeAgentStatus(@RequestBody ChangeAgentStatusRequestDTO request) {
        BaseDTO response = null;
        try {
            //if (request != null && request.validate()) {
                response = interfaceService.changeAgentStatus(request);
            //}
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/interface/getAgentLog", method = RequestMethod.PUT)
    public @ResponseBody
    AgentLogListResponseDTO getAgentLog(@RequestBody AgentsInfoRequestDTO request) {
        AgentLogListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = agentLog.getAgentLog(request.getBusinessUnit(), request.getServiceType(), request.getProcessType(), request.getAgentType(), request.getSkipRows(), request.getTakeRows(), request.getRequireTotalCount());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AgentLogListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/interface/pushAgentLog", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO pushAgentLog(@RequestBody AgentLogDTO request) {
        BaseDTO response = new BaseDTO();
        long logId = 0L;
        try {
            if (request != null && request.validate()) {
                logId = agentLog.pushAgentLog(request, false);
                if (logId > 0L) {
                    response.setMessage("Log posted: " + logId);
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                }
            }

        }
        catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }    

    @RequestMapping(value = "/interface/pushAgentLogDetail", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO pushAgentLogDetail(@RequestBody AgentLogDTO request) {
        BaseDTO response = new BaseDTO();
        long logId = 0L;
        try {
            if (request != null && request.validate()) {
                logId = agentLog.pushAgentLog(request, true);
                if (logId > 0L) {
                    response.setMessage("Log posted: " + logId);
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                }
            }
        }
        catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }    

    @RequestMapping(value = "/interface/processAgent", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO processAgent(@RequestBody AgentProcessRequestDTO request) {
        BaseDTO response = new BaseDTO();
        InterfaceERPService processHandlerService = null;
        try {
            if (request != null && request.validate()) {
                if (request.getMrpType().equals(EnumTypes.MRP_TYPE.ORACLE.getValue())
                        && request.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.ORACLETOQA.getValue())) {
                    processHandlerService = interfaceOracleToTipQaService;
                } else if (request.getMrpType().equals(EnumTypes.MRP_TYPE.DELTEK.getValue())
                        && request.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.DELTEKTOQA.getValue())) {
                    processHandlerService = interfaceDeltekToTipQaService;
                } else if (request.getMrpType().equals(EnumTypes.MRP_TYPE.DELTEK.getValue())
                        && request.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.QATODELTEK.getValue())) {
                    processHandlerService = interfaceTipQaToDeltekService;
                } else if (request.getMrpType().equals(EnumTypes.MRP_TYPE.ORACLE.getValue())
                            && request.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.QATOORACLE.getValue())) {
                    processHandlerService = interfaceTipQaToOracleService;
                } else if (request.getMrpType().equals(EnumTypes.MRP_TYPE.CRONS.getValue())) {
                    processHandlerService =  interfaceCronsService;
                }  else if (request.getMrpType().equals(EnumTypes.MRP_TYPE.REPORTS.getValue())) {
                    processHandlerService = interfaceReportsService;
                } else if (request.getMrpType().equals(EnumTypes.MRP_TYPE.TIPQA.getValue())
                        && request.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.HOSTTOQA.getValue())) {
                    processHandlerService = interfaceToTipQaService;
                } else if(request.getMrpType().equals(EnumTypes.MRP_TYPE.SAP.getValue())
                        && request.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.SAPTOQA.getValue())) {
                    processHandlerService = interfaceSAPToTipQaService;
                } else if(request.getMrpType().equals(EnumTypes.MRP_TYPE.SAP.getValue())
                        && request.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.QATOSAP.getValue())) {
                    processHandlerService = interfaceTipQaToSAPService;
                } else if(request.getMrpType().equals(EnumTypes.MRP_TYPE.D365.getValue())
                        && request.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.D365TOQA.getValue())) {
                    processHandlerService = interfaceD365ToTipQaService;
                } else if(request.getMrpType().equals(EnumTypes.MRP_TYPE.D365.getValue())
                        && request.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.QATOD365.getValue())) {
                    processHandlerService = interfaceTipQaToD365Service;
                }

                processAgentService.processAgentRunOnce(request, processHandlerService);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                response.setMessage("PROCESS_STARTED_CLICK_REFRESH");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage("Error processing agent " + request.getAgentType() + ": "+ e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/interface/forceStopAgent", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO forceStopAgent(@RequestBody AgentProcessRequestDTO request) {
        BaseDTO response = new BaseDTO();
        try {
            response = interfaceService.forceStopAgent(request);
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
            response.setMessage("Error force stopping agent " + request.getAgentType() + ": "+ ex.getMessage());
        }
        return response;
    }

    //for debugging only!
    @RequestMapping(value = "/interface/processAgentSAP", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO processAgentSAP(@RequestBody SAPAgentProcessRequestDTO request) {
        BaseDTO response = new BaseDTO();
        Boolean result = true;
        try {
            if (request != null && request.validate()) { 
                if (request.getMrpType().equals(EnumTypes.MRP_TYPE.SAP.getValue())) {
                    result = (tipQaCommodityAgent.processCommodity(request));
                }    
                if (result) {
                    response.setMessage("processed Agent successfully!");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                } else {
                    response.setMessage("Error processing agent " + request.getAgentType());
                }
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage("Error processing agent " + request.getAgentType() + ": "+ e.getMessage());
        }
        return response;
    }

    //for debugging
    @RequestMapping(value = "/interface/getProfileBu", method = RequestMethod.PUT)
    public @ResponseBody
    List<GInterfaceProfileBu> getInterfaceProfileBu(@RequestBody InterfaceProfileRequestDTO request) {
        List<GInterfaceProfileBu> response = null;
        try {
            if (request != null && request.validate()) {
                response = interfaceService.getInterfaceProfileBu(request.getBusinessUnit());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
        }
        return response;
    }
    
    @RequestMapping(value = "/interface/resendErroredEmail", method = RequestMethod.PUT)
    public @ResponseBody
    EmailMsgResponseDTO resendErroredEmail(@RequestBody ResendErroredEmailRequest request) {
        EmailMsgResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = interfaceService.resendErroredEmail(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new EmailMsgResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/interface/testSMTPConnection", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO testSMTPConnection(@RequestBody SmtpConnectionTestRequestDTO request) {
        BaseDTO response = null;
        try {
            if (request != null) {
                response = interfaceService.testSMTPConnection(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
 @RequestMapping(value = "/interface/getAgentMaintenanceGridColumns", method = RequestMethod.PUT)
    public @ResponseBody
    GetAgentMaintenanceGridColumnsresponseDTO getAgentMaintenanceGridColumns(@RequestBody GetAgentMaintenanceGridColumnsRequestDTO request) {
        GetAgentMaintenanceGridColumnsresponseDTO response = new GetAgentMaintenanceGridColumnsresponseDTO();
        try {
            if(request != null && request.validate()) {
                response = interfaceService.getAgentMaintenanceGridColumns(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(),e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    
    @RequestMapping(value = "/interface/getAgentMaintenanceGridData", method = RequestMethod.PUT)
    public @ResponseBody
    GetAgentMaintenanceGridDataResponseDTO getAgentMaintenanceGridData(@RequestBody GetAgentMaintenanceGridDataRequestDTO request) {
        GetAgentMaintenanceGridDataResponseDTO response = new GetAgentMaintenanceGridDataResponseDTO();
        try {
            if(request != null && request.validate()) {
                response = interfaceService.getAgentMaintenanceGridData(request);
            }
        } catch(Exception e) {
            logger.error(e.getMessage(),e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/interface/saveOrUpdateAgentGridMaintenanceData", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO saveOrUpdateAgentGridMaintenanceData(@RequestBody SaveAgentGridMaintenanceDataRequestDTO request) {
        BaseDTO response = new BaseDTO();
        try {
            if(request != null && request.validate() && !interfaceService.saveOrUpdateAgentGridMaintenanceData(request)) {
                response.setMessage("DATA SAVED FAILED");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(),e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/interface/getAgentLogUpdate", method = RequestMethod.PUT)
    public @ResponseBody AgentLogUpdateResponseDTO getAgentLogUpdate(@RequestBody AgentLogUpdateRequestDTO request) {
        AgentLogUpdateResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                //response = interfaceService.testSMTPConnection(request);
                response = new AgentLogUpdateResponseDTO();
                response.setAgentLogList(agentLog.getAgentLogUpdates(request.getBusinessUnit(), 
                        request.getServiceType(), request.getProcessType(), request.getAgentType(), 
                        request.getLastLogId()));
                response.setAgentInfoList(interfaceService.getAgentInfo(request.getAgentStatusPk()).getAgentInfoList());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AgentLogUpdateResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/interface/testSoapMethod", method = RequestMethod.PUT)
    public @ResponseBody
    CpwwsgenericmoduleServiceClientBaseResponseDTO testSoapMethod(@RequestBody SoapConnectionRequestDTO request) {
        CpwwsgenericmoduleServiceClientBaseResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = interfaceService.testSoapMethod(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CpwwsgenericmoduleServiceClientBaseResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/interface/fetchSoapMethodXml", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO fetchSoapMethodXml() {
        BaseDTO response = null;
        try {
            response = InterfaceTipQaToDeltekService.fetchSoapMethodXml();
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/interface/getSendCompleteInspectionEnabled", method = RequestMethod.PUT)
    public @ResponseBody RefreshSendAndCompleteResponseAndBUDTO getSendCompleteInspectionEnabled(@RequestBody BaseRequestDTO request) {
        RefreshSendAndCompleteResponseAndBUDTO response = null;
        try {
            if(request != null && request.validate()) {
                response = interfaceService.refreshSendCompleteInspectionEnabledAndBU(request);
            }
        } catch(Exception e) {
            logger.error(e.getMessage(),e);
            response = new RefreshSendAndCompleteResponseAndBUDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/interface/getStgTableMappingWithActiveDir", method = RequestMethod.PUT)
    public @ResponseBody
    ActiveDirectoryStgTableMapRespDTO getStgTableColumnsListForMapping(@RequestBody ActiveDirectoryStgTableMapReqDTO request) {
        ActiveDirectoryStgTableMapRespDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = interfaceService.getActiveDirMappingObjectForAgent(request);
            }
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
            response = new ActiveDirectoryStgTableMapRespDTO();
            response.setMessage(ex.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/interface/testActiveDirectoryConnection", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO testActiveDirectoryConnection(@RequestBody ActiveDirectoryConnectionTestReqDTO request) {
        BaseDTO response = null;
        try {
            if (request != null) {
                response = interfaceService.connectToActiveDirectory(request.getActiveDirectoryConfigurationObj(), null);
            }
        } catch (Throwable ex) {
            logger.error(ex.getMessage(), ex);
            response = new BaseDTO();
            response.setMessage(ex.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/interface/getActiveDirectoryAttributesList", method = RequestMethod.PUT)
    public @ResponseBody
    ActiveDirectoryStgTableMapRespDTO getActiveDirectoryAttributesList(@RequestBody ActiveDirectoryConnectionTestReqDTO request) {
        ActiveDirectoryStgTableMapRespDTO response = null;
        try {
            if (request != null) {
                response = interfaceService.getActiveDirectoryAttributesList(request.getActiveDirectoryConfigurationObj());
            }
        } catch (Throwable ex) {
            logger.error(ex.getMessage(), ex);
            response = new ActiveDirectoryStgTableMapRespDTO();
            response.setMessage(ex.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/interface/refreshAgentServers", method = RequestMethod.PUT)
    public @ResponseBody
    AgentServersResponseDTO refreshAgentServers() {
        AgentServersResponseDTO response;
        try {
            response = interfaceService.refreshAgentServers();
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AgentServersResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/interface/removeAgentServers", method = RequestMethod.PUT)
    public @ResponseBody
    AgentServersResponseDTO removeAgentServers(@RequestBody AgentServersResponseDTO request) {
        AgentServersResponseDTO response;
        try {
            response = interfaceService.removeAgentServers(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AgentServersResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/interface/getAgentsAdministrationInfo", method = RequestMethod.PUT)
    public @ResponseBody
    AgentsAdministrationResponseDTO getAgentsAdministrationInfo(@RequestBody AgentsAdministrationRequestDTO request) {
        AgentsAdministrationResponseDTO response = new AgentsAdministrationResponseDTO();
        try {
            if (request != null && request.validate()) {
                response = interfaceService.getAgentsAdministrationInfo(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);

            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/interface/saveAgentsAdministrationInfo", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO saveAgentsAdministrationInfo(@RequestBody AgentsAdministrationSaveRequestDTO request) {
        BaseDTO response = new BaseDTO();
        try {
            if (request != null && request.validate()) {
                interfaceService.saveAgentsAdministrationInfo(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/interface/deleteAgentGridMaintenanceData", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO deleteAgentGridMaintenanceData(@RequestBody SaveAgentGridMaintenanceDataRequestDTO request) {
        BaseDTO response = new BaseDTO();
        try {
            if(request != null && request.validate() && !interfaceService.deleteAgentGridMaintenanceData(request)) {
                response.setMessage("DATA DELETION FAILED");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(),e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
}
