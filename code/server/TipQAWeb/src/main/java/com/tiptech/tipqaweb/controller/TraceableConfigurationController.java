//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.ApproveDeviceApprovalRequestDTO;
import com.tiptech.tipqaweb.dto.TraceableConfigurationGetRequestDTO;
import com.tiptech.tipqaweb.dto.TraceableConfigurationGetResponseDTO;
import com.tiptech.tipqaweb.dto.TraceableConfigurationPickListRequestDTO;
import com.tiptech.tipqaweb.dto.TraceableConfigurationPickListResponseDTO;
import com.tiptech.tipqaweb.dto.TraceableConfigurationListRequestDTO;
import com.tiptech.tipqaweb.dto.TraceableConfigurationListResponseDTO;
import com.tiptech.tipqaweb.dto.TraceableConfigurationSetupRequestDTO;
import com.tiptech.tipqaweb.dto.TraceableConfigurationSetupResponseDTO;
import com.tiptech.tipqaweb.service.TraceableConfigurationListService;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalRequestDTO;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalResponseDTO;
import com.tiptech.tipqaweb.dto.PartNumberValidationResponseDTO;
import com.tiptech.tipqaweb.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaweb.dto.TraceableConfigurationApplyChangesRequestDTO;
import com.tiptech.tipqaweb.dto.TraceableConfigurationApplyChangesResponseDTO;
import com.tiptech.tipqaweb.dto.UlLlDupCheckResponseDTO;
import com.tiptech.tipqaweb.dto.UserLoginRequestDTO;
import com.tiptech.tipqaweb.service.DeviceApprovalService;
import com.tiptech.tipqaweb.service.RecordLockingService;
import com.tiptech.tipqaweb.service.UserService;
import com.tiptech.tipqaweb.service.ValidationService;
import javax.servlet.http.HttpServletRequest;
import org.apache.commons.beanutils.BeanUtils;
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

    @Autowired
    DeviceApprovalService deviceApprovalService;
    
    @Autowired
    ValidationService validationService;

    @Autowired
    private UserService userService;
    
    @Autowired
    private RecordLockingService recordLockingService;
    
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
            TraceableConfigurationGetResponseDTO traceableConfigurationGetResponseDTO = traceableConfigurationListService.getTraceableConfiguration(request);
            return traceableConfigurationGetResponseDTO;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            TraceableConfigurationGetResponseDTO traceableConfigurationGetResponseDTO = new TraceableConfigurationGetResponseDTO();
            traceableConfigurationGetResponseDTO.setMessage("Service failed due to unexpected exception.");
            return traceableConfigurationGetResponseDTO;
        }
    }

    @RequestMapping(value = "/traceableConfiguration/drillUp", method = RequestMethod.PUT)
    public TraceableConfigurationGetResponseDTO drillUp(@RequestBody TraceableConfigurationGetRequestDTO request) throws Exception {
        try {
            TraceableConfigurationGetResponseDTO traceableConfigurationGetResponseDTO = traceableConfigurationListService.drillUp(request);
            return traceableConfigurationGetResponseDTO;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            TraceableConfigurationGetResponseDTO traceableConfigurationGetResponseDTO = new TraceableConfigurationGetResponseDTO();
            traceableConfigurationGetResponseDTO.setMessage("Service failed due to unexpected exception.");
            return traceableConfigurationGetResponseDTO;
        }
    }
    
    @RequestMapping(value = "/traceableConfiguration/getPickListValues", method = RequestMethod.PUT)
    public TraceableConfigurationPickListResponseDTO getPickListValues(@RequestBody TraceableConfigurationPickListRequestDTO requestDTO) throws Exception {
        try {
            TraceableConfigurationPickListResponseDTO responseDTO =  traceableConfigurationListService.getPickListValues(requestDTO);
            BeanUtils.copyProperties(responseDTO, requestDTO);
            return responseDTO;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            TraceableConfigurationPickListResponseDTO responseDTO = new TraceableConfigurationPickListResponseDTO();
            responseDTO.setMessage("Service failed due to unexpected exception.");
            return responseDTO;
        }
    }

    @RequestMapping(value = "/traceableConfiguration/validatePartNumber", method = RequestMethod.PUT)
    public PartNumberValidationResponseDTO validatePartNumber(@RequestBody TraceableConfigurationPickListRequestDTO requestDTO) throws Exception {
        try {
            PartNumberValidationResponseDTO responseDTO = validationService.validatePartNumber(requestDTO.getPartNumber(), requestDTO.getBusinessUnit(), requestDTO.getMasterBusinessUnit());
            return responseDTO;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            PartNumberValidationResponseDTO responseDTO = new PartNumberValidationResponseDTO();
            responseDTO.setMessage("Service failed due to unexpected exception.");
            return responseDTO;
        }
    }

    @RequestMapping(value = "/traceableConfiguration/checkDupSNPNinLL", method = RequestMethod.PUT)
    public UlLlDupCheckResponseDTO checkDupSNPNinLL(@RequestBody TraceableConfigurationGetRequestDTO requestDTO) throws Exception {
        try {
            UlLlDupCheckResponseDTO responseDTO = validationService.upperLevelLowerLevelDupCheck(requestDTO);
            return responseDTO;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            UlLlDupCheckResponseDTO responseDTO = new UlLlDupCheckResponseDTO();
            responseDTO.setMessage("Service failed due to unexpected exception.");
            return responseDTO;
        }
    }

    @RequestMapping(value = "/traceableConfiguration/configurationApplyChanges", method = RequestMethod.PUT)
    public TraceableConfigurationApplyChangesResponseDTO configurationApplyChanges(@RequestBody TraceableConfigurationApplyChangesRequestDTO requestDTO) throws Exception {
        try {
            TraceableConfigurationApplyChangesResponseDTO responseDTO = traceableConfigurationListService.configurationApplyChanges(requestDTO);
            return responseDTO;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            TraceableConfigurationApplyChangesResponseDTO responseDTO = new TraceableConfigurationApplyChangesResponseDTO();
            responseDTO.setMessage("Service failed due to unexpected exception.");
            return responseDTO;
        }
    }
    
    @RequestMapping(value = "/traceableConfiguration/cleanup", method = RequestMethod.PUT)
    public TraceableConfigurationApplyChangesResponseDTO configurationCleanup(@RequestBody TraceableConfigurationApplyChangesRequestDTO requestDTO, HttpServletRequest request){
        TraceableConfigurationApplyChangesResponseDTO responseDTO = null;
        try {
            UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
            userLoginRequestDTO.setLoginId(requestDTO.getLoginId());
            userLoginRequestDTO.setBusinessUnit(requestDTO.getBusinessUnit());
            userService.logout(userLoginRequestDTO, request.getRemoteHost());
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            th.printStackTrace();
        }
        try {
            responseDTO = traceableConfigurationListService.configurationApplyChanges(requestDTO);
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            th.printStackTrace();
        }
        try {
            Long lockSN = requestDTO.getUlsn();
            String moduleCode = "SN";
            String loginId = requestDTO.getLoginId();
            String businessUnit = requestDTO.getBusinessUnit();
            recordLockingService.unLockRecord(lockSN, moduleCode, loginId, businessUnit);       
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            th.printStackTrace();
        }
        return responseDTO;
    }    
    
    @RequestMapping(value = "/checkDeviceApproval", method = RequestMethod.PUT)
    public @ResponseBody
    DeviceApprovalResponseDTO getDeviceApproval(@RequestBody DeviceApprovalRequestDTO req) {
        try {
            return deviceApprovalService.getDeviceApproval(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            DeviceApprovalResponseDTO response = new DeviceApprovalResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }

    @RequestMapping(value = "/approveDeviceApproval", method = RequestMethod.PUT)
    public @ResponseBody
    DeviceApprovalResponseDTO approveDeviceApproval(@RequestBody ApproveDeviceApprovalRequestDTO req) {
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
