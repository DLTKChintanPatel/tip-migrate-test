//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaweb.dto.TraceableConfigurationGetRequestDTO;
import com.tiptech.tipqaweb.dto.TraceableConfigurationGetResponseDTO;
import com.tiptech.tipqaweb.dto.TraceableConfigurationListRequestDTO;
import com.tiptech.tipqaweb.dto.TraceableConfigurationListResponseDTO;
import com.tiptech.tipqaweb.dto.TraceableConfigurationSetupRequestDTO;
import com.tiptech.tipqaweb.dto.TraceableConfigurationSetupResponseDTO;
import com.tiptech.tipqaweb.service.TraceableConfigurationListService;
import java.util.List;
import org.apache.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TraceableConfigurationListController {
    
    final static Logger logger = Logger.getLogger(TraceableConfigurationListController.class);
    
    @Autowired 
    TraceableConfigurationListService traceableConfigurationListService;
    
    @RequestMapping(value = "/getTraceableConfigurationList", method = RequestMethod.PUT)
    public TraceableConfigurationListResponseDTO getTraceableConfigurationList(@RequestBody TraceableConfigurationListRequestDTO request) throws Exception{
        try {
            TraceableConfigurationListResponseDTO response = traceableConfigurationListService.getTraceableConfigurationList(request);
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            TraceableConfigurationListResponseDTO response = new TraceableConfigurationListResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
    @RequestMapping(value = "/traceableConfiguration/setup", method = RequestMethod.PUT)
    public TraceableConfigurationSetupResponseDTO setupTraceableConfiguration(@RequestBody TraceableConfigurationSetupRequestDTO request) throws Exception{
        try {
            TraceableConfigurationSetupResponseDTO response = traceableConfigurationListService.getTraceableConfigurationSetup(request);
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            TraceableConfigurationSetupResponseDTO response = new TraceableConfigurationSetupResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
/*
    @RequestMapping(value = "/traceableConfiguration/get", method = RequestMethod.PUT)
    public List<TraceableConfigurationGetResponseDTO> getTraceableConfiguration(@RequestBody TraceableConfigurationGetRequestDTO request) throws Exception{
        try {
            TraceableConfigurationGetResponseDTO response = traceableConfigurationListService.getTraceableConfiguration(request);
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            TraceableConfigurationSetupResponseDTO response = new TraceableConfigurationSetupResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
*/    
}
