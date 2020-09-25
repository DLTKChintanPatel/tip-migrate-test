// LINT_TAG 7F83229E4403DA904D73BEA43B99411331E14EF454DBEE0BF8DB0EF8617CFEE5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CaSubscriptionDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaSubscriptionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaSubscriptionUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.ChSubscriptionDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.ChSubscriptionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.ChSubscriptionUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcSubscriptionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcSubscriptionUpdateRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ApqSubscriptionListRequestDTO;
import com.tiptech.tipqaservices.dto.ApqSubscriptionListResponseDTO;
import com.tiptech.tipqaservices.dto.NcSubscriptionListResponseDTO;
import com.tiptech.tipqaservices.dto.NcSubscriptionSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcSubscriptionDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.CaSubscriptionListResponseDTO;
import com.tiptech.tipqaservices.dto.CaSubscriptionSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ChSubscriptionListResponseDTO;
import com.tiptech.tipqaservices.dto.ChSubscriptionSaveRequestDTO;
import com.tiptech.tipqaservices.service.SubscriptionService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

/**
 *
 * @author lgh
 */
@RestController(value = "SubscriptionController")
public class SubscriptionController {

    final static Logger logger = LogManager.getLogger(SubscriptionController.class);

    @Autowired
    private SubscriptionService subscriptionService;

    @RequestMapping(value = "/subscription/getNcSubscriptionList", method = RequestMethod.PUT)
    public @ResponseBody
    NcSubscriptionListResponseDTO getNcSubscriptionList(@RequestBody NcSubscriptionListRequestDTO aRequest) {
        NcSubscriptionListResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = subscriptionService.getNcSubscriptionList(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NcSubscriptionListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/subscription/updateNcSubscriptionRelation", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO updateNcSubscriptionRelation(@RequestBody NcSubscriptionUpdateRequestDTO aRequest) {
        BaseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = subscriptionService.updateNcSubscriptionRelation(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/subscription/saveNcSubscriptionRelation", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO saveNcSubscriptionRelation(@RequestBody NcSubscriptionSaveRequestDTO aRequest) {
        BaseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = subscriptionService.saveNcSubscriptionRelation(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/subscription/deleteNcSubscriptionRelation", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO deleteNcSubscriptionRelation(@RequestBody NcSubscriptionDeleteRequestDTO aRequest) {
        BaseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = subscriptionService.deleteNcSubscriptionRelation(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/subscription/getCaSubscriptionList", method = RequestMethod.PUT)
    public @ResponseBody
    CaSubscriptionListResponseDTO getCaSubscriptionList(@RequestBody CaSubscriptionListRequestDTO aRequest) {
        CaSubscriptionListResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = subscriptionService.getCaSubscriptionList(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaSubscriptionListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/subscription/updateCaSubscriptionRelation", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO updateCaSubscriptionRelation(@RequestBody CaSubscriptionUpdateRequestDTO aRequest) {
        BaseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = subscriptionService.updateCaSubscriptionRelation(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/subscription/saveCaSubscriptionRelation", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO saveCaSubscriptionRelation(@RequestBody CaSubscriptionSaveRequestDTO aRequest) {
        BaseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = subscriptionService.saveCaSubscriptionRelation(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/subscription/deleteCaSubscriptionRelation", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO deleteCaSubscriptionRelation(@RequestBody CaSubscriptionDeleteRequestDTO aRequest) {
        BaseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = subscriptionService.deleteCaSubscriptionRelation(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/subscription/getChSubscriptionList", method = RequestMethod.PUT)
    public @ResponseBody
    ChSubscriptionListResponseDTO getChSubscriptionList(@RequestBody ChSubscriptionListRequestDTO aRequest) {
        ChSubscriptionListResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = subscriptionService.getChSubscriptionList(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ChSubscriptionListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/subscription/updateChSubscriptionRelation", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO updateChSubscriptionRelation(@RequestBody ChSubscriptionUpdateRequestDTO aRequest) {
        BaseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = subscriptionService.updateChSubscriptionRelation(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/subscription/saveChSubscriptionRelation", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO saveChSubscriptionRelation(@RequestBody ChSubscriptionSaveRequestDTO aRequest) {
        BaseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = subscriptionService.saveChSubscriptionRelation(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/subscription/deleteChSubscriptionRelation", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO deleteChSubscriptionRelation(@RequestBody ChSubscriptionDeleteRequestDTO aRequest) {
        BaseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = subscriptionService.deleteChSubscriptionRelation(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/subscription/getApqSubscriptionList", method = RequestMethod.PUT)
    public @ResponseBody
    ApqSubscriptionListResponseDTO getCaSubscriptionList(@RequestBody ApqSubscriptionListRequestDTO aRequest) {
        ApqSubscriptionListResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = subscriptionService.getApqSubscriptionList(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ApqSubscriptionListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
}


