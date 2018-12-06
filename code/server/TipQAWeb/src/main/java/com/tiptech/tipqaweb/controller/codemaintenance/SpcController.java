// LINT_TAG 9239DA72892E03DB46CCA1D23CF38422C9DEF6907842A33257F25BC7F0CDCC44
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller.codemaintenance;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SpcMachineDeleteOrReactivateRequestDTO;
import com.tiptech.tipqadatamodel.dto.SpcMachineListRequestDTO;
import com.tiptech.tipqadatamodel.dto.SpcMachineListResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.SpcMachineUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SpcMachineUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.SpcSetupListRequestDTO;
import com.tiptech.tipqaservices.dto.SpcSetupListResponseDTO;
import com.tiptech.tipqaservices.dto.SpcSetupSaveRequestDTO;
import com.tiptech.tipqaservices.dto.SpcSetupSaveResponseDTO;
import com.tiptech.tipqaservices.service.SpcService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author rs
 */
@RestController(value = "SpcController")
public class SpcController {

    final static Logger logger = LogManager.getLogger(SpcController.class);

    @Autowired
    private SpcService spcService;

    @RequestMapping(value = "/spc/listSpcSetups", method = RequestMethod.PUT)
    public SpcSetupListResponseDTO listSpcSetups(@RequestBody SpcSetupListRequestDTO request) {
        SpcSetupListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = spcService.listSpcSetups(request);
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
        try {
            if (request != null && request.validate()) {
                response = spcService.saveSpcSetup(request);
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
        try {
            if (req != null && req.validate()) {
                response = spcService.listSpcMachines(req);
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
        try {
            if (request != null && request.validate()) {
                response = spcService.updateSaveSpcMachine(request);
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
        try {
            if (req != null && req.validate()) {
                response = spcService.deleteOrReactivateSpcMachine(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
