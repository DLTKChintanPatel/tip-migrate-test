//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaweb.dto.TraceableConfigurationGetRequestDTO;
import com.tiptech.tipqaweb.dto.TraceableConfigurationGetResponseDTO;
import com.tiptech.tipqaweb.dto.TraceableConfigurationHeatCodeRequestDTO;
import com.tiptech.tipqaweb.dto.TraceableConfigurationHeatCodeResponseDTO;
import com.tiptech.tipqaweb.dto.TraceableConfigurationListRequestDTO;
import com.tiptech.tipqaweb.dto.TraceableConfigurationListResponseDTO;
import com.tiptech.tipqaweb.dto.TraceableConfigurationSetupRequestDTO;
import com.tiptech.tipqaweb.dto.TraceableConfigurationSetupResponseDTO;
import com.tiptech.tipqaweb.service.TraceableConfigurationListService;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalRequestDTO;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalResponseDTO;
import com.tiptech.tipqaweb.service.DeviceApprovalService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TraceableConfigurationController {

    final static Logger logger = LogManager.getLogger(TraceableConfigurationController.class);

    @Autowired
    TraceableConfigurationListService traceableConfigurationListService;

    @RequestMapping(value = "/getTraceableConfigurationList", method = RequestMethod.PUT)
    public TraceableConfigurationListResponseDTO getTraceableConfigurationList(@RequestBody TraceableConfigurationListRequestDTO request) throws Exception {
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
    public TraceableConfigurationSetupResponseDTO setupTraceableConfiguration(@RequestBody TraceableConfigurationSetupRequestDTO request) throws Exception {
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

    @RequestMapping(value = "/traceableConfiguration/get", method = RequestMethod.PUT)
    public TraceableConfigurationGetResponseDTO getTraceableConfiguration(@RequestBody TraceableConfigurationGetRequestDTO request) throws Exception {
        try {
            logger.info("/traceableConfiguration/get");
            logger.warn("/traceableConfiguration/get");
            logger.error("/traceableConfiguration/get");
            
            TraceableConfigurationGetResponseDTO traceableConfigurationGetResponseDTO = traceableConfigurationListService.getTraceableConfiguration(request);
            return traceableConfigurationGetResponseDTO;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            TraceableConfigurationGetResponseDTO traceableConfigurationGetResponseDTO = new TraceableConfigurationGetResponseDTO();
            traceableConfigurationGetResponseDTO.setMessage("Service failed due to unexpected exception.");
            return traceableConfigurationGetResponseDTO;
        }
    }

    @RequestMapping(value = "/traceableConfiguration/getheatcodes", method = RequestMethod.PUT)
    public TraceableConfigurationHeatCodeResponseDTO getTraceableConfiguration(@RequestBody TraceableConfigurationHeatCodeRequestDTO requestDTO) throws Exception {
        try {
            TraceableConfigurationHeatCodeResponseDTO responseDTO = traceableConfigurationListService.getTraceableConfigurationHeatCodes(requestDTO);
            return responseDTO;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            TraceableConfigurationHeatCodeResponseDTO responseDTO = new TraceableConfigurationHeatCodeResponseDTO();
            responseDTO.setMessage("Service failed due to unexpected exception.");
            return responseDTO;
        }
    }

    @Autowired
    DeviceApprovalService deviceApprovalService;

    @RequestMapping(value = "/checkDeviceApproval", method = RequestMethod.PUT)
    public @ResponseBody
    DeviceApprovalResponseDTO getDeviceApproval(@RequestBody DeviceApprovalRequestDTO req) {
        try {
            return deviceApprovalService.getDeviceApproval(req);
        } catch (Exception e) {
            logger.error(e.getMessage());
            DeviceApprovalResponseDTO response = new DeviceApprovalResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }

    @RequestMapping(value = "/approveDeviceApproval", method = RequestMethod.PUT)
    public @ResponseBody
    DeviceApprovalResponseDTO approveDeviceApproval(@RequestBody DeviceApprovalRequestDTO req) {
        try {
            return deviceApprovalService.approveDeviceApproval(req);
        } catch (Exception e) {
            logger.error(e.getMessage());
            DeviceApprovalResponseDTO response = new DeviceApprovalResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }

}
