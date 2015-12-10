//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaweb.dto.NonconformanceTaskRequestDTO;
import com.tiptech.tipqaweb.dto.NonconformanceTaskResponseDTO;
import com.tiptech.tipqaweb.service.NonconformanceTaskService;
import org.apache.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class NonconformanceTaskController {
    
    final static Logger logger = Logger.getLogger(FindPersonOrApprGrpController.class);
    
    @Autowired
    NonconformanceTaskService nonconformanceTaskService;

    @RequestMapping(value = "/getNonconformanceTask", method = RequestMethod.PUT)
    public NonconformanceTaskResponseDTO getNonconformanceTask(@RequestBody NonconformanceTaskRequestDTO request){
        try{
            NonconformanceTaskResponseDTO response = nonconformanceTaskService.getNonconformanceTask(request);
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            NonconformanceTaskResponseDTO response = new NonconformanceTaskResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
}
