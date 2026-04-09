// LINT_TAG 5916F92DAB5185ED8FC137A764FDDFC66C12BBB722D897631E7A9BF5740C59C9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller.codemaintenance;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SpcMachineDeleteOrReactivateRequestDTO;
import com.tiptech.tipqadatamodel.dto.SpcMachineListRequestDTO;
import com.tiptech.tipqadatamodel.dto.SpcPointListRequestDTO;
import com.tiptech.tipqadatamodel.dto.SpcSubgroupListRequestDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.SpcCriteriaListRequestDTO;
import com.tiptech.tipqaservices.dto.SpcCriteriaListResponseDTO;
import com.tiptech.tipqaservices.dto.SpcCriteriaUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SpcCriteriaUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.SpcMachineListResponseDTO;
import com.tiptech.tipqaservices.dto.SpcMachineUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SpcMachineUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.SpcNumResultListRequestDTO;
import com.tiptech.tipqaservices.dto.SpcNumResultListResponseDTO;
import com.tiptech.tipqaservices.dto.SpcNumResultRegisterRequestDTO;
import com.tiptech.tipqaservices.dto.SpcNumResultRegisterResponseDTO;
import com.tiptech.tipqaservices.dto.SpcNumResultsRegisterRequestDTO;
import com.tiptech.tipqaservices.dto.SpcNumResultsRegisterResponseDTO;
import com.tiptech.tipqaservices.dto.SpcPointListResponseDTO;
import com.tiptech.tipqaservices.dto.SpcPwAdminResponseDTO;
import com.tiptech.tipqaservices.dto.SpcSessionLinkCheckRequestDTO;
import com.tiptech.tipqaservices.dto.SpcSessionLinkCheckResponseDTO;
import com.tiptech.tipqaservices.dto.SpcSessionListRequestDTO;
import com.tiptech.tipqaservices.dto.SpcSessionListResponseDTO;
import com.tiptech.tipqaservices.dto.SpcSessionUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SpcSessionUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.SpcSetupListRequestDTO;
import com.tiptech.tipqaservices.dto.SpcSetupListResponseDTO;
import com.tiptech.tipqaservices.dto.SpcSetupSaveRequestDTO;
import com.tiptech.tipqaservices.dto.SpcSetupSaveResponseDTO;
import com.tiptech.tipqaservices.dto.SpcSubgroupListResponseDTO;
import com.tiptech.tipqaservices.service.SpcService;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

/**
 *
 * @author rs
 */
@RestController(value = "SpcController")
public class SpcController {

    final static Logger logger = LogManager.getLogger(SpcController.class);

    private final SpcService spcService;

    @Autowired
    private HttpSession httpSession;

    @Autowired
    public SpcController(SpcService spcService) {
        this.spcService = spcService;
    }

    @RequestMapping(value = "/spc/listSpcSetups", method = RequestMethod.PUT)
    public SpcSetupListResponseDTO listSpcSetups(@RequestBody SpcSetupListRequestDTO request) {
        SpcSetupListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SPCfrmSpcSetup481"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = spcService.listSpcSetups(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SpcSetupListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/spc/getSpcSetup", method = RequestMethod.PUT)
    public SpcSetupListResponseDTO getSpcSetup(@RequestBody SpcSetupListRequestDTO request) {
        SpcSetupListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4", "RIfrmRIInspect2", "SFEfrmSfeProcess822", "SNfrmSnTestInsp5","SPCfrmSpcPastResults302"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = spcService.getSpcSetup(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SpcSetupListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/spc/saveSpcSetup", method = RequestMethod.PUT)
    public SpcSetupSaveResponseDTO saveSpcSetup(@RequestBody SpcSetupSaveRequestDTO request) {
        SpcSetupSaveResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SPCfrmSpcSetup481"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = spcService.saveSpcSetup(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SpcSetupSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/spc/listSpcMachines", method = RequestMethod.PUT)
    public SpcMachineListResponseDTO listSpcMachines(@RequestBody SpcMachineListRequestDTO req) {
        SpcMachineListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmMachineCode953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = spcService.listSpcMachines(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SpcMachineListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/spc/updateSaveSpcMachine", method = RequestMethod.PUT)
    public SpcMachineUpdateResponseDTO updateSaveSpcMachine(@RequestBody SpcMachineUpdateRequestDTO request) {
        SpcMachineUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmMachineCode953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = spcService.updateSaveSpcMachine(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SpcMachineUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/spc/deleteOrReactivateSpcMachine", method = RequestMethod.PUT)
    public BaseDTO deleteOrReactivateSpcMachine(@RequestBody SpcMachineDeleteOrReactivateRequestDTO req) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmMachineCode953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = spcService.deleteOrReactivateSpcMachine(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/spc/listPoints", method = RequestMethod.PUT)
    public SpcPointListResponseDTO listPoints(@RequestBody SpcPointListRequestDTO req) {
        SpcPointListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SPCfrmSpcPastResults302"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = spcService.listPoints(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SpcPointListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/spc/listSubgroups", method = RequestMethod.PUT)
    public SpcSubgroupListResponseDTO listSubgroups(@RequestBody SpcSubgroupListRequestDTO req) {
        SpcSubgroupListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SPCfrmSpcPastResults302"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = spcService.listSubgroups(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SpcSubgroupListResponseDTO();
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/spc/listCriteria", method = RequestMethod.PUT)
    public SpcCriteriaListResponseDTO listCriteria(@RequestBody SpcCriteriaListRequestDTO req) {
        SpcCriteriaListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2","SNfrmSnTestInsp5", "SFEfrmSfeProcess822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = spcService.listCriteria(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SpcCriteriaListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/spc/listSessions", method = RequestMethod.PUT)
    public SpcSessionListResponseDTO listSessions(@RequestBody SpcSessionListRequestDTO req) {
        SpcSessionListResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                response = spcService.listSessions(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SpcSessionListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/spc/listNumResults", method = RequestMethod.PUT)
    public SpcNumResultListResponseDTO listNumResults(@RequestBody SpcNumResultListRequestDTO req) {
        SpcNumResultListResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                response = spcService.listNumResults(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SpcNumResultListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/spc/updateSaveCriteria", method = RequestMethod.PUT)
    public SpcCriteriaUpdateResponseDTO updateSaveCriteria(@RequestBody SpcCriteriaUpdateRequestDTO req) {
        SpcCriteriaUpdateResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                response = spcService.updateSaveCriteria(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SpcCriteriaUpdateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/spc/updateSaveSession", method = RequestMethod.PUT)
    public SpcSessionUpdateResponseDTO updateSaveSession(@RequestBody SpcSessionUpdateRequestDTO req) {
        SpcSessionUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4", "RIfrmRIInspect2", "SNfrmSnTestInsp5", "SFEfrmSfeProcess822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = spcService.updateSaveSession(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SpcSessionUpdateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/spc/registerNumResult", method = RequestMethod.PUT)
    public SpcNumResultRegisterResponseDTO registerNumResult(@RequestBody SpcNumResultRegisterRequestDTO req) {
        SpcNumResultRegisterResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnTestInsp5", "SFEfrmSfeProcess822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = spcService.registerNumResult(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SpcNumResultRegisterResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/spc/registerNumResults", method = RequestMethod.PUT)
    public SpcNumResultsRegisterResponseDTO registerNumResults(@RequestBody SpcNumResultsRegisterRequestDTO req) {
        SpcNumResultsRegisterResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4", "RIfrmRIInspect2", "SNfrmSnTestInsp5", "SFEfrmSfeProcess822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = spcService.registerNumResults(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SpcNumResultsRegisterResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/spc/checkSpcSessionLink", method = RequestMethod.PUT)
    public SpcSessionLinkCheckResponseDTO checkSpcSessionLink(@RequestBody SpcSessionLinkCheckRequestDTO request) {
        SpcSessionLinkCheckResponseDTO response = new SpcSessionLinkCheckResponseDTO();
        try {
            response = spcService.checkSpcSessionLink(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setHasSpcSession(false);
            response.setSpcParam("N");
        }
        return response;
    }

    @RequestMapping(value = "spc/pwAdmin", method = RequestMethod.PUT)
    public @ResponseBody
    SpcPwAdminResponseDTO getPwAdmin(@RequestBody pwAdminRequestDTO req) {
        SpcPwAdminResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmGMotd326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = spcService.getPwAdmin(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new SpcPwAdminResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
}
