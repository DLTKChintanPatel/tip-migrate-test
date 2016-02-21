//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaweb.dto.NonconformanceTaskLoadRequestDTO;
import com.tiptech.tipqaweb.dto.NonconformanceTaskLoadResponseDTO;
import com.tiptech.tipqaweb.dto.NonconformanceTaskSaveRequestDTO;
import com.tiptech.tipqaweb.dto.NonconformanceTaskSaveResponseDTO;
import com.tiptech.tipqaweb.service.NonconformanceTaskService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class NonconformanceTaskController {
    
    final static Logger logger = LogManager.getLogger(NonconformanceTaskController.class);
    
    @Autowired
    NonconformanceTaskService nonconformanceTaskService;

    @RequestMapping(value = "/loadNonconformanceTask", method = RequestMethod.PUT)
    public NonconformanceTaskLoadResponseDTO loadNonconformanceTask(@RequestBody NonconformanceTaskLoadRequestDTO request){
        try{
            NonconformanceTaskLoadResponseDTO response = nonconformanceTaskService.loadNonconformanceTask(request);
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            NonconformanceTaskLoadResponseDTO response = new NonconformanceTaskLoadResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
    }
    
    @RequestMapping(value = "/saveNonconformanceTask", method = RequestMethod.PUT)
    public NonconformanceTaskSaveResponseDTO saveNonconformanceTask(@RequestBody NonconformanceTaskSaveRequestDTO request){
        try{
            NonconformanceTaskSaveResponseDTO response = nonconformanceTaskService.saveNonconformanceTask(request);
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            NonconformanceTaskSaveResponseDTO response = new NonconformanceTaskSaveResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
    }
}
