// LINT_TAG AC67AF5CE7DE7A2D6771074A6FBD558951DAC2F7E74645DD6C0E1FB757301768
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.NcTypeCaRelationRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcTypeCaRelationResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.NcTypeHistoryListResponseDTO;
import com.tiptech.tipqaservices.dto.NcTypeRequestDTO;
import com.tiptech.tipqaservices.service.NcTypeService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

/**
 *
 * @author Dhaivat
 */
@Controller(value = "NcTypeController")
public class NcTypeController {
    
    final static Logger logger = LogManager.getLogger(NcTypeController.class);

    @Autowired
    private NcTypeService ncTypeService;
    
    @RequestMapping(value = "nc/getNcTypeHistList", method = RequestMethod.PUT)
    public @ResponseBody NcTypeHistoryListResponseDTO getNcTypeHistList(@RequestBody NcTypeRequestDTO aRequest) {
        NcTypeHistoryListResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = ncTypeService.getNcTypeHistList(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NcTypeHistoryListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "nc/getNcTypeCaRelation", method = RequestMethod.PUT)
    public @ResponseBody NcTypeCaRelationResponseDTO getNcTypeCaRelation(@RequestBody NcTypeCaRelationRequestDTO aRequest) {
        NcTypeCaRelationResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = ncTypeService.getNcTypeCaRelation(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NcTypeCaRelationResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
