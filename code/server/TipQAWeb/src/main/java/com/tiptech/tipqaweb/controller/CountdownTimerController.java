/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.CountDownTimerResponseDTO;
import com.tiptech.tipqaservices.dto.CountdownRequestDTO;
import com.tiptech.tipqaservices.service.CountDownTimerService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author Dhaivat
 */
@RestController(value = "CountdownTimerController")
public class CountdownTimerController {
    
    final static Logger logger = LogManager.getLogger(CountdownTimerController.class);
    
    @Autowired
    private CountDownTimerService countDownService;
    
    @RequestMapping(value = "/countdowntimer/getCountdownInfo", method = RequestMethod.PUT)
    public @ResponseBody CountDownTimerResponseDTO getCountdownInfo(@RequestBody CountdownRequestDTO req){
        CountDownTimerResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = countDownService.getCountdownInfo(req);
            }
        } catch (Exception e) {
            response = new CountDownTimerResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
}
