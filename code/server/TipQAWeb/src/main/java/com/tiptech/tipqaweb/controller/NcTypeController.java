// LINT_TAG 4EDD5ADCEC27789D4B84232A5B5B2AB0D1C5C331D5BF11741CF3F81F839F9432
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.NcTypeCaRelationRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcTypeCaRelationResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.CreateOrUpdateNcApprovalGroupRequestDTO;
import com.tiptech.tipqaservices.dto.GetApprovalGroupByNcTypeListRequestDTO;
import com.tiptech.tipqaservices.dto.GetDispositionCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.GetTaskPlanTemplateListForNcTypeRequestDTO;
import com.tiptech.tipqaservices.dto.GetTaskPlanTemplateListForNcTypeResponseDTO;
import com.tiptech.tipqaservices.dto.NcTypeHistoryListResponseDTO;
import com.tiptech.tipqaservices.dto.NcTypeRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateTaskPlanTemplateListForNcTypeRequestDTO;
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
    
    @RequestMapping(value = "nc/getApprovalGroupByNcType", method = RequestMethod.PUT)
    public @ResponseBody GetApprovalGroupByNcTypeListRequestDTO getApprovalGroupByNcType(@RequestBody NcTypeRequestDTO aRequest) {
        GetApprovalGroupByNcTypeListRequestDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = ncTypeService.getApprovalGroupByNcType(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetApprovalGroupByNcTypeListRequestDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "nc/createUpdateDeleteNcApproval", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO createOrUpdateNcApproval(@RequestBody CreateOrUpdateNcApprovalGroupRequestDTO aRequest) {
        BaseDTO response = null;
        try {
            response = ncTypeService.createOrUpdateNcApprovalGroup(aRequest);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "nc/getDispositionCodeListForNcType", method = RequestMethod.PUT)
    public @ResponseBody GetDispositionCodeListResponseDTO getDispositionCodeListForNcType(@RequestBody NcTypeRequestDTO aRequest) {
        GetDispositionCodeListResponseDTO response = null;
        try {
            response = ncTypeService.getDispositionCodeListForNcType(aRequest);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetDispositionCodeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "nc/getTaskPlanTemplateListForNcType", method = RequestMethod.PUT)
    public @ResponseBody GetTaskPlanTemplateListForNcTypeResponseDTO getTaskPlanTemplateListForNcType(@RequestBody GetTaskPlanTemplateListForNcTypeRequestDTO aRequest) {
        GetTaskPlanTemplateListForNcTypeResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = ncTypeService.getTaskPlanTemplateListForNcType(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetTaskPlanTemplateListForNcTypeResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "nc/updateTaskPlanTemplateListForNcType", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO updateTaskPlanTemplateListForNcType(@RequestBody UpdateTaskPlanTemplateListForNcTypeRequestDTO aRequest) {
        BaseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = ncTypeService.updateTaskPlanTemplateListForNcType(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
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
