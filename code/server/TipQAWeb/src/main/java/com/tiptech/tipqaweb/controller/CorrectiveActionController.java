/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.CaCreateOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaCreateOrUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaTypesRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaTypesResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartNumberResponseDTO;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import com.tiptech.tipqaservices.dto.CaListRequestDTO;
import com.tiptech.tipqaservices.dto.CaListResponseDTO;
import com.tiptech.tipqaservices.dto.PartNumberRequestDTO;
import com.tiptech.tipqaservices.dto.CaProcessRequestDTO;
import com.tiptech.tipqaservices.dto.CaProcessResponseDTO;
import com.tiptech.tipqaservices.dto.CaStdLinesRequestDTO;
import com.tiptech.tipqaservices.dto.CaStdLinesResponseDTO;
import com.tiptech.tipqaservices.dto.CalineCaCoListDTO;
import com.tiptech.tipqaservices.dto.CalineClsListDTO;
import com.tiptech.tipqaservices.dto.CalineDListDTO;
import com.tiptech.tipqaservices.dto.CorrectiveActionRequestDTO;
import com.tiptech.tipqaservices.dto.CorrectiveActionResponseDTO;
import com.tiptech.tipqaservices.dto.CaTaskPlanListDTO;
import com.tiptech.tipqaservices.dto.CaTaskPlanRequestDTO;
import com.tiptech.tipqaservices.dto.CaTaskPlanTemplateDTO;
import com.tiptech.tipqaservices.dto.CaTaskPlanTemplateResponseDTO;
import com.tiptech.tipqaservices.dto.CaTaskPlanTemplateRequestDTO;
import com.tiptech.tipqaservices.dto.CaTaskPlanUpdateDTO;
import com.tiptech.tipqaservices.service.CorrectiveActionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;


/**
 *
 * @author Anand
 */
@RestController(value = "CorrectiveActionController")
public class CorrectiveActionController {
    
    final static Logger logger = LogManager.getLogger(CorrectiveActionController.class);
    
    @Autowired
    private CorrectiveActionService correctiveActionService;
    
    @RequestMapping(value = "/ca/list", method = RequestMethod.PUT)
    public @ResponseBody CaListResponseDTO getCAList(@RequestBody CaListRequestDTO req){
        CaListResponseDTO response = null;
        try {
            response = correctiveActionService.getCAList(req);
        } catch (Exception e) {
            response = new CaListResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/get", method = RequestMethod.PUT)
    public @ResponseBody CorrectiveActionResponseDTO getCAList(@RequestBody CorrectiveActionRequestDTO req){
        CorrectiveActionResponseDTO response = null;
        try {
            response = correctiveActionService.getCorrectiveAction(req);
        } catch (Exception e) {
            response = new CorrectiveActionResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/getCaTypes", method = RequestMethod.PUT)
    public @ResponseBody CaTypesResponseDTO getCaTypes(@RequestBody CaTypesRequestDTO req){
        CaTypesResponseDTO response = null;
        try {
            response = correctiveActionService.getCaTypesToCreate(req);
        } catch (Exception e) {
            response = new CaTypesResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/getCaTaskPlan", method = RequestMethod.PUT)
    public @ResponseBody CaTaskPlanListDTO getCaTaskPlan(@RequestBody CaTaskPlanRequestDTO req){
        CaTaskPlanListDTO response = null;
        try {
            response = correctiveActionService.getCaTaskPlan(req);
        } catch (Exception e) {
            response = new CaTaskPlanListDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(),e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/getCaTaskPlanTemplate", method = RequestMethod.PUT)
    public @ResponseBody CaTaskPlanTemplateDTO getCaTaskPlanTemplate(@RequestBody CaTaskPlanTemplateRequestDTO req){
        CaTaskPlanTemplateDTO response = new CaTaskPlanTemplateDTO();
        List<CaTaskPlanTemplateResponseDTO> taskPlans = null;
        try {
            taskPlans = correctiveActionService.getTaskPlanTemplate(req);
            response.setTaskPlanTemplates(taskPlans);
        } catch (Exception e) {
            response = new CaTaskPlanTemplateDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(),e);
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/validateAndGetPart", method = RequestMethod.PUT)
    public @ResponseBody PartNumberResponseDTO getCaPartNumber(@RequestBody PartNumberRequestDTO req){
        PartNumberResponseDTO response = null;
        try {
            response = correctiveActionService.getPartNumber(req);
        } catch (Exception e) {
            response = new PartNumberResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/createOrUpdate", method = RequestMethod.PUT)
    public @ResponseBody CaCreateOrUpdateResponseDTO createOrUpdate(@RequestBody CaCreateOrUpdateRequestDTO req){
        CaCreateOrUpdateResponseDTO response = null;
        try {
            response = correctiveActionService.createOrUpdate(req);
        } catch (Exception e) {
            response = new CaCreateOrUpdateResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/saveDiscrepancy", method = RequestMethod.PUT)
    public @ResponseBody CalineDListDTO saveDiscrepancy(@RequestBody CalineDListDTO req){
        CalineDListDTO response = null;
        try {
            response = correctiveActionService.saveDiscrepancy(req);
        } catch (Exception e) {
            response = new CalineDListDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/saveTaskPlan", method = RequestMethod.PUT)
    public @ResponseBody CaTaskPlanListDTO saveTaskPlan(@RequestBody CaTaskPlanUpdateDTO req){
        CaTaskPlanListDTO response = null;
        try {
            response = correctiveActionService.updateCaTaskPlan(req);
        } catch (Exception e) {
            response = new CaTaskPlanListDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/saveCauseCorrectiveAction", method = RequestMethod.PUT)
    public @ResponseBody CalineCaCoListDTO saveCauseCorrectiveAction(@RequestBody CalineCaCoListDTO req){
        CalineCaCoListDTO response = null;
        try {
            response = correctiveActionService.saveCauseCorrectiveAction(req);
        } catch (Exception e) {
            response = new CalineCaCoListDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/saveClosure", method = RequestMethod.PUT)
    public @ResponseBody CalineClsListDTO saveClosure(@RequestBody CalineClsListDTO req){
        CalineClsListDTO response = null;
        try {
            response = correctiveActionService.saveClosure(req);
        } catch (Exception e) {
            response = new CalineClsListDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/processCa", method = RequestMethod.PUT)
    public @ResponseBody CaProcessResponseDTO processToNextCaState(@RequestBody CaProcessRequestDTO req){
        CaProcessResponseDTO response = null;
        try {
            response = correctiveActionService.processToNextCaState(req);
        } catch (Exception e) {
            response = new CaProcessResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/reassignCa", method = RequestMethod.PUT)
    public @ResponseBody CaProcessRequestDTO reassignCorrectiveAction(@RequestBody CaProcessRequestDTO req){
        CaProcessRequestDTO response = null;
        try {
            response = correctiveActionService.reassignCorrectiveAction(req);
        } catch (Exception e) {
            response = new CaProcessRequestDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/standardText", method = RequestMethod.PUT)
    public @ResponseBody CaStdLinesResponseDTO reassignCorrectiveAction(@RequestBody CaStdLinesRequestDTO req){
        CaStdLinesResponseDTO response = null;
        try {
            response = correctiveActionService.getStandardText(req);
        } catch (Exception e) {
            response = new CaStdLinesResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
}
