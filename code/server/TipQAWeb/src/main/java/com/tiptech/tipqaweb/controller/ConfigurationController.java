/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.CapabilityCodesListResponseDTO;
import com.tiptech.tipqaservices.dto.CodeCreateRequestDTO;
import com.tiptech.tipqaservices.dto.CodeDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.CodeRequestDTO;
import com.tiptech.tipqaservices.dto.CodeUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.CodeUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierStatusCodeUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SrQICCodeListingResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierStatusCodesListResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierStatusCreateRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierTypeListingResponseDTO;
import com.tiptech.tipqaservices.dto.SurveyApprovalListingResponseDTO;
import com.tiptech.tipqaservices.service.ConfigurationService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author Dhaivat
 */

@RestController(value = "ConfigurationController")
public class ConfigurationController {
    final static Logger logger = LogManager.getLogger(ConfigurationController.class);
    
    @Autowired
    ConfigurationService configurationService;
    
    @RequestMapping(value = "/configuration/capability/list", method = RequestMethod.PUT)
    public CapabilityCodesListResponseDTO getCapabilityCodeList(@RequestBody CodeRequestDTO req) {
        CapabilityCodesListResponseDTO response;
        try {
            response = configurationService.getCapabilities(req);
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new CapabilityCodesListResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/configuration/capability/create", method = RequestMethod.PUT)
    public CodeUpdateResponseDTO createCapabilityCode(@RequestBody CodeCreateRequestDTO req) {
        CodeUpdateResponseDTO response;
        try {
            response = configurationService.createCapabilityCode(req);
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new CodeUpdateResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/configuration/capability/update", method = RequestMethod.PUT)
    public CodeUpdateResponseDTO updateCapabilityCode(@RequestBody CodeUpdateRequestDTO req) {
        CodeUpdateResponseDTO response;
        try {
            response = configurationService.updateCapabilityCode(req);
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new CodeUpdateResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    @RequestMapping(value = "/configuration/capability/reactivate", method = RequestMethod.PUT)
    public CodeUpdateResponseDTO ReactivateCapabilityCode(@RequestBody CodeUpdateRequestDTO req) {
        CodeUpdateResponseDTO response;
        try {
            response = configurationService.reactivateCapabilityCode(req);
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new CodeUpdateResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/configuration/capability/delete", method = RequestMethod.PUT)
    public CodeUpdateResponseDTO deleteCapabilityCodeList(@RequestBody CodeUpdateRequestDTO req) {
        CodeUpdateResponseDTO response;
        try {
            response = configurationService.updateCapabilityCode(req);
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new CodeUpdateResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/configuration/supplierType/list", method = RequestMethod.PUT)
    public SupplierTypeListingResponseDTO getSupplierTypeList(@RequestBody CodeRequestDTO req) {
        SupplierTypeListingResponseDTO response;
        try {
            response = null;
            response = configurationService.getSupplierTypes(req);
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SupplierTypeListingResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/configuration/supplierType/create", method = RequestMethod.PUT)
    public CodeUpdateResponseDTO createSupplierType(@RequestBody CodeCreateRequestDTO req) {
        CodeUpdateResponseDTO response;
        try {
            response = configurationService.createSupplierType(req);
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new CodeUpdateResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/configuration/supplierType/update", method = RequestMethod.PUT)
    public CodeUpdateResponseDTO updateSupplierType(@RequestBody CodeUpdateRequestDTO req) {
        CodeUpdateResponseDTO response;
        try {
            response = configurationService.updateSupplierType(req);
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new CodeUpdateResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/configuration/supplierType/reactivate", method = RequestMethod.PUT)
    public CodeUpdateResponseDTO reactivateSupplierType(@RequestBody CodeUpdateRequestDTO req) {
        CodeUpdateResponseDTO response;
        try {
            response = configurationService.reactivateSupplierType(req);
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new CodeUpdateResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/configuration/supplierType/delete", method = RequestMethod.PUT)
    public CodeUpdateResponseDTO deleteSupplierType(@RequestBody CodeUpdateRequestDTO req) {
        CodeUpdateResponseDTO response;
        try {
            response = configurationService.updateSupplierType(req);
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new CodeUpdateResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/configuration/surveyApproval/list", method = RequestMethod.PUT)
    public SurveyApprovalListingResponseDTO getSurveyApprovalList(@RequestBody CodeRequestDTO req) {
        SurveyApprovalListingResponseDTO response;
        try {
            response = configurationService.getSurveyApprovalClasses(req);
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SurveyApprovalListingResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/configuration/surveyApproval/create", method = RequestMethod.PUT)
    public CodeUpdateResponseDTO createSurveyApprovalClass(@RequestBody CodeCreateRequestDTO req) {
        CodeUpdateResponseDTO response;
        try {
            response = configurationService.createSurveyApprovalClass(req);
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new CodeUpdateResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/configuration/surveyApproval/update", method = RequestMethod.PUT)
    public CodeUpdateResponseDTO updateSurveyApproval(@RequestBody CodeUpdateRequestDTO req) {
        CodeUpdateResponseDTO response;
        try {
            response = configurationService.updateSurveyApprovalClass(req);
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new CodeUpdateResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
     @RequestMapping(value = "/configuration/surveyApproval/reactivate", method = RequestMethod.PUT)
    public CodeUpdateResponseDTO reactivateSurveyApproval(@RequestBody CodeUpdateRequestDTO req) {
        CodeUpdateResponseDTO response;
        try {
            response = configurationService.reactivateSurveyApprovalClass(req);
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new CodeUpdateResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/configuration/surveyApproval/delete", method = RequestMethod.PUT)
    public CodeUpdateResponseDTO deleteSurveyApproval(@RequestBody CodeUpdateRequestDTO req) {
        CodeUpdateResponseDTO response;
        try {
            response = configurationService.updateSurveyApprovalClass(req);
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new CodeUpdateResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/configuration/supplierStatus/list", method = RequestMethod.PUT)
    public SupplierStatusCodesListResponseDTO getSupplierStatusCodeList(@RequestBody CodeRequestDTO req) {
        SupplierStatusCodesListResponseDTO response;
        try {
            response = configurationService.getSupplierStatusList(req);
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SupplierStatusCodesListResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/configuration/supplierStatus/create", method = RequestMethod.PUT)
    public CodeUpdateResponseDTO createSupplierStatusCode(@RequestBody SupplierStatusCreateRequestDTO req) {
        CodeUpdateResponseDTO response;
        try {
            response = configurationService.createSupplierStatusCode(req);
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new CodeUpdateResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/configuration/supplierStatus/update", method = RequestMethod.PUT)
    public CodeUpdateResponseDTO updateSupplierStatusCode(@RequestBody SupplierStatusCodeUpdateRequestDTO req) {
        CodeUpdateResponseDTO response;
        try {
            response = configurationService.updateSupplierStatusCode(req);
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new CodeUpdateResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/configuration/supplierStatus/reactivate", method = RequestMethod.PUT)
    public CodeUpdateResponseDTO reactivateSupplierStatusCode(@RequestBody SupplierStatusCodeUpdateRequestDTO req) {
        CodeUpdateResponseDTO response;
        try {
            response = configurationService.reactivateSupplierStatusCode(req);
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new CodeUpdateResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/configuration/supplierStatus/delete", method = RequestMethod.PUT)
    public CodeUpdateResponseDTO deleteSupplierStatusCodeList(@RequestBody SupplierStatusCodeUpdateRequestDTO req) {
        CodeUpdateResponseDTO response;
        try {
            response = configurationService.updateSupplierStatusCode(req);
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new CodeUpdateResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/configuration/qicCodes/list", method = RequestMethod.PUT)
    public SrQICCodeListingResponseDTO getSrQICCodesList(@RequestBody CodeRequestDTO req) {
        SrQICCodeListingResponseDTO response;
        try {
            response = configurationService.getSrQICCodeList(req);
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SrQICCodeListingResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
}
        return response;
    }

    @RequestMapping(value = "/configuration/qicCodes/create", method = RequestMethod.PUT)
    public CodeUpdateResponseDTO createSrQICCode(@RequestBody CodeCreateRequestDTO req) {
        CodeUpdateResponseDTO response;
        try {
            response = configurationService.createSrQICCode(req);
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new CodeUpdateResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/configuration/qicCodes/update", method = RequestMethod.PUT)
    public CodeUpdateResponseDTO updateSrQICCode(@RequestBody CodeUpdateRequestDTO req) {
        CodeUpdateResponseDTO response;
        try {
            response = configurationService.updateSrQICCode(req);
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new CodeUpdateResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/configuration/qicCodes/delete", method = RequestMethod.PUT)
    public CodeUpdateResponseDTO deleteSrQICCode(@RequestBody CodeUpdateRequestDTO req) {
        CodeUpdateResponseDTO response;
        try {
            response = configurationService.updateSrQICCode(req);
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new CodeUpdateResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/configuration/qicCodes/reactivate", method = RequestMethod.PUT)
    public CodeUpdateResponseDTO reactivateSrQICCode(@RequestBody CodeUpdateRequestDTO req) {
        CodeUpdateResponseDTO response;
        try {
            response = configurationService.reactivateSrQICCode(req);
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new CodeUpdateResponseDTO();
            response.setMessage("Exception Occured: " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
