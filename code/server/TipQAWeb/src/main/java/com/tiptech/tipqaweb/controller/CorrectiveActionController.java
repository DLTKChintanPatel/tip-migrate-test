/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import com.tiptech.tipqaservices.dto.CaListRequestDTO;
import com.tiptech.tipqaservices.dto.CaListResponseDTO;
import com.tiptech.tipqaservices.dto.CaPartNumberResponseDTO;
import com.tiptech.tipqaservices.dto.CaPartNumbertRequestDTO;
import com.tiptech.tipqaservices.dto.CorrectiveActionRequestDTO;
import com.tiptech.tipqaservices.dto.CorrectiveActionResponseDTO;
import com.tiptech.tipqaservices.service.CorrectiveActionService;
import static com.tiptech.tipqaweb.controller.NonconformanceController.logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author Anand
 */
@RestController(value = "CorrectiveActionController")
public class CorrectiveActionController {
    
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
    
    @RequestMapping(value = "/ca/validateAndGetPart", method = RequestMethod.PUT)
    public @ResponseBody CaPartNumberResponseDTO getCaPartNumber(@RequestBody CaPartNumbertRequestDTO req){
        CaPartNumberResponseDTO response = null;
        try {
            response = correctiveActionService.getCaPartNumber(req);
        } catch (Exception e) {
            response = new CaPartNumberResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
}
