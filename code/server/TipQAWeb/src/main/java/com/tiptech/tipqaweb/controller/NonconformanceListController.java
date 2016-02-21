//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaweb.dto.NonconformanceListRequestDTO;
import com.tiptech.tipqaweb.dto.NonconformanceListResponseDTO;
import com.tiptech.tipqaweb.service.NonconformanceListService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class NonconformanceListController {
    
    final static Logger logger = LogManager.getLogger(NonconformanceListController.class);
    
    @Autowired
    private NonconformanceListService nonconformanceListService;
    
    @RequestMapping(value = "/getNonconformanceList", method = RequestMethod.PUT)
    public NonconformanceListResponseDTO getNonconformanceList(@RequestBody NonconformanceListRequestDTO request) {
        try {
            NonconformanceListResponseDTO response = nonconformanceListService.getNonconformanceList(request);
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            NonconformanceListResponseDTO response = new NonconformanceListResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
    }   
}
