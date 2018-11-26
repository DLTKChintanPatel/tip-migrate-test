// LINT_TAG 9826D37267B235441B8C5FC96EA679E8BA7315B351721117785DDAC5AB49291C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

//import com.tiptech.tipqadatamodel.util.EnumTypes;
//import com.tiptech.tipqaservices.dto.RiCommonCritListResponseDTO;
//import com.tiptech.tipqaservices.dto.RiCommonCritQueryRequestDTO;
//import com.tiptech.tipqaservices.dto.RiCriteriaDetailDropDownInfoResponseDTO;
//import com.tiptech.tipqaservices.dto.SaveDeleteRiCommonCritRequestDTO;
//import com.tiptech.tipqaservices.service.ReceivingInspectionCodeMaintenanceService;
//import org.apache.logging.log4j.LogManager;
//import org.apache.logging.log4j.Logger;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.web.bind.annotation.RequestBody;
//import org.springframework.web.bind.annotation.RequestMapping;
//import org.springframework.web.bind.annotation.RequestMethod;
//import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author Dhaivat
 */
@RestController(value = "ReceivingInspectionCodeMaintenanceController")
public class ReceivingInspectionCodeMaintenanceController {
    
//    final static Logger logger = LogManager.getLogger(ReceivingInspectionCodeMaintenanceController.class);
//    
//    @Autowired
//    private ReceivingInspectionCodeMaintenanceService riCodeMaintenanceService;
//    
//    @RequestMapping(value = "/ri/commonCriteriaQuery", method = RequestMethod.PUT)
//    public @ResponseBody
//    RiCommonCritListResponseDTO createNonconformanceFromLinked(@RequestBody RiCommonCritQueryRequestDTO aRequest) {
//        RiCommonCritListResponseDTO response = null;
//        try {
//            if (aRequest != null && aRequest.validate()) {
//                response = riCodeMaintenanceService.getRiCommonCriteriaQueryResult(aRequest);
//            }
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new RiCommonCritListResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//        return response;
//    }
//    
//    @RequestMapping(value = "/ri/getCommonCritDetailDropDownInfo", method = RequestMethod.PUT)
//    public RiCriteriaDetailDropDownInfoResponseDTO getSpecCritDetailDropDownInfo(){
//        RiCriteriaDetailDropDownInfoResponseDTO response = null;
//        try {
//            response = riCodeMaintenanceService.getRiCritDetailDropDownInfo();
//        } catch (Exception e) {
//            logger.error("Exception Occured : " + e.getMessage(), e);
//            response = new RiCriteriaDetailDropDownInfoResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//        return response;
//    }
//    
//    @RequestMapping(value = "/ri/getCommonCritDetailDropDownInfo", method = RequestMethod.PUT)
//    public SaveDeleteRiCommonCritRequestDTO saveDeleteRiCommonCriteria(SaveDeleteRiCommonCritRequestDTO request){
//        SaveDeleteRiCommonCritRequestDTO response = null;
//        try {
//            response = riCodeMaintenanceService.saveDeleteRiCommonCriteria(request);
//        } catch (Exception e) {
//            logger.error("Exception Occured : " + e.getMessage(), e);
//            response = new SaveDeleteRiCommonCritRequestDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//        return response;
//    }
}
