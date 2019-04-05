// LINT_TAG E071EDF779941694C695F4A9D0D7E63FD1E07365590464BE116A9021C6455069
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.domain.GInterfaceProfileBu;
import com.tiptech.tipqadatamodel.dto.AgentInfoListResponseDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogListResponseDTO;
import com.tiptech.tipqadatamodel.dto.AgentServersResponseDTO;
import com.tiptech.tipqadatamodel.dto.AgentsInfoRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.DbConnectionRequestDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileListResponseDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileRequestDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.dto.MrpTypesResponseDTO;
import com.tiptech.tipqadatamodel.dto.MrpVersionsRequestDTO;
import com.tiptech.tipqadatamodel.dto.MrpVersionsResponseDTO;
import com.tiptech.tipqaservices.service.InterfaceService;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author mob
 */
@RestController(value = "InterfaceController")
public class InterfaceController {
    
    final static Logger logger = LogManager.getLogger(InterfaceController.class);
    
    @Autowired
    private InterfaceService interfaceService;

    @RequestMapping(value = "/interface/getProfile", method = RequestMethod.PUT)
    public @ResponseBody
    InterfaceProfileListResponseDTO getInterfaceProfile(@RequestBody InterfaceProfileRequestDTO request) {
        InterfaceProfileListResponseDTO response = new InterfaceProfileListResponseDTO();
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
        try {
            if (request != null && request.validate()) {
                response = interfaceService.getInterfaceProfiles(request.getBusinessUnit());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new InterfaceProfileListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/interface/saveProfile", method = RequestMethod.PUT)
    public @ResponseBody
    Boolean saveInterfaceProfile(@RequestBody InterfaceProfileRequestDTO request) {
        Boolean response = false;
        try {
            if (request != null && request.validate()) {
                response = interfaceService.saveInterfaceProfile(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            //response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/interface/deleteProfile", method = RequestMethod.PUT)
    public @ResponseBody
    Boolean deleteInterfaceProfile(@RequestBody InterfaceProfileRequestDTO request) {
        Boolean response = false;
        try {
            if (request != null && request.validate()) {
                response = interfaceService.saveInterfaceProfile(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            //response.setMessage(e.getMessage());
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
        try {
            if (request != null && request.validate()) {
                response = interfaceService.testDbConnection(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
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

    @RequestMapping(value = "/interface/getAgentsInfo", method = RequestMethod.PUT)
    public @ResponseBody
    AgentInfoListResponseDTO getAgentsInfo(@RequestBody AgentsInfoRequestDTO request) {
        AgentInfoListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = interfaceService.getAgentsInfo(request.getAgentServer(), request.getBusinessUnit(), request.getServiceType());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AgentInfoListResponseDTO();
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
                response = interfaceService.getAgentLog(request.getBusinessUnit(), request.getServiceType(), request.getProcessType(), request.getAgentType());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AgentLogListResponseDTO();
            response.setMessage(e.getMessage());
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

}
