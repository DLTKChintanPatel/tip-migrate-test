// LINT_TAG 78C1C0D9CA4E2FC5060E97F4A2AE71110717CBDB4B05C053487D42A8E6426E6E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.SFEInstructionDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.SpecificInstructionQueryResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.DeleteSpecificInstructionRequestDTO;
import com.tiptech.tipqaservices.dto.SaveSpecificInstructionRequestDTO;
import com.tiptech.tipqaservices.dto.SaveSpecificInstructionResponseDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.service.ShopFloorService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;


@RestController(value = "SpecificInstructionController")
public class SpecificInstructionController {
    final static Logger logger = LogManager.getLogger(OperationCodeController.class);
    
    @Autowired
    private ShopFloorService shopFloorService;
    
    @RequestMapping(value = "/getspecificinstructionqueryresult", method = RequestMethod.PUT)
    public SpecificInstructionQueryResponseDTO getSpecificInstruction(@RequestBody SFEInstructionDataRequestDTO request) {
        SpecificInstructionQueryResponseDTO response = null;
        
        try {
            response = shopFloorService.getSpecificInstructionQueryResult(request);
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new SpecificInstructionQueryResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "/saveorupdatespecificinstructiondata", method = RequestMethod.PUT)
    public SaveSpecificInstructionResponseDTO saveOrUpdateSpecificInstructionData(@RequestBody SaveSpecificInstructionRequestDTO request) {
        SaveSpecificInstructionResponseDTO response = null;
        try {
            response = shopFloorService.saveOrUpdateSpecificInstruction(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveSpecificInstructionResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/deletespecificinstructiondata", method = RequestMethod.PUT)
    public SuccessDTO deletespecificinstructiondata(@RequestBody DeleteSpecificInstructionRequestDTO request) {
        SuccessDTO response = null;
        try {
            response = shopFloorService.deleteSpecificInstructionData(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SuccessDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
}
