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
import com.tiptech.tipqaservices.dto.CAListRequestDTO;
import com.tiptech.tipqaservices.dto.CAListResponseDTO;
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
    public @ResponseBody CAListResponseDTO getCAList(@RequestBody CAListRequestDTO req){
        CAListResponseDTO response = null;
        try {
            response = correctiveActionService.getCAList(req);
        } catch (Exception e) {
            response = new CAListResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
}
