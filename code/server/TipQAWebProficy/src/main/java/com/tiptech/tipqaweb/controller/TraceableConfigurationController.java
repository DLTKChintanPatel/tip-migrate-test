//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.ApproveDeviceApprovalRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationGetRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationGetResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationPickListRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationPickListResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationListRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationListResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationSetupRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationSetupResponseDTO;
import com.tiptech.tipqaservices.service.TraceableConfigurationListService;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalRequestDTO;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.LowerConfigurationDTO;
import com.tiptech.tipqaservices.dto.LowerLevelRowValidationResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationApplyChangesRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationApplyChangesResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationLotHeatCodeRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationLotHeatCodeResponseDTO;
import com.tiptech.tipqaservices.dto.UlLlDupCheckResponseDTO;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.dto.ValidateLowerLevelRequestDTO;
import com.tiptech.tipqaservices.dto.ValidateLowerLevelResponseDTO;
import com.tiptech.tipqaservices.service.DeviceApprovalService;
import com.tiptech.tipqaservices.service.RecordLockingService;
import com.tiptech.tipqaservices.service.UserService;
import com.tiptech.tipqaservices.service.ValidationService;
import com.tiptech.tipqaservices.util.ResultAndMessage;
import java.util.ArrayList;
import java.util.List;
import javax.servlet.ServletContext;
import javax.servlet.http.HttpServletRequest;
import org.apache.commons.beanutils.BeanUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "TraceableConfigurationController")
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
    private ServletContext context;
    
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
    
    @RequestMapping(value = "/traceableConfiguration/validateLowerLevelRowInputs", method = RequestMethod.PUT)
    public LowerLevelRowValidationResponseDTO validateLowerLevelRowInputs(@RequestBody TraceableConfigurationPickListRequestDTO requestDTO) throws Exception {
        LowerLevelRowValidationResponseDTO responseDTO = null;
        try {
            responseDTO = validationService.validateLowerLevelRowInputs(
                    requestDTO.getPartNumber(),
                    requestDTO.getSerialNumber(),
                    requestDTO.getLotCode(),
                    requestDTO.getBusinessUnit(), 
                    requestDTO.getMasterBusinessUnit(),
                    requestDTO.isValidateLotCode());
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            responseDTO = new LowerLevelRowValidationResponseDTO();
            responseDTO.setMessage("Service failed due to unexpected exception.");
        }
        return responseDTO;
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
    
    //Check part numbers and duplicate SN/PN for groups of lower levels.
    @RequestMapping(value = "/traceableConfiguration/validateLowerLevel", method = RequestMethod.PUT)
    public ValidateLowerLevelResponseDTO validateLowerLevel(@RequestBody ValidateLowerLevelRequestDTO requestDTO) throws Exception {
        ValidateLowerLevelResponseDTO responseDTO = null;
        try {
            responseDTO = new ValidateLowerLevelResponseDTO();
            responseDTO.setLlCheckRows(new ArrayList());
            boolean done = false;
            
            for (int i=0; i < requestDTO.getLowerConfigurationList().size() && !done; i++) {                
                LowerConfigurationDTO lowerRec = requestDTO.getLowerConfigurationList().get(i);
                
                if (lowerRec.isIsInserted() || "0".equals(lowerRec.getLlComponentBomConfigId())) {
                   //Part Number validation.
                   LowerLevelRowValidationResponseDTO llRowInputValidateResponse = validationService.validateLowerLevelRowInputs(
                           lowerRec.getLlPartNumber(), lowerRec.getLlSerialNumber(), lowerRec.getLotCode(), requestDTO.getBusinessUnit(), requestDTO.getMasterBusinessUnit(), lowerRec.isValidateLotCode()); 
                   
                   done = !llRowInputValidateResponse.isIsValid();  //Stop checking if the part is not valid. 
                   if (done) {
                       responseDTO.setLowerLevelRowValidationResponseDTO(llRowInputValidateResponse);
                       responseDTO.setLlPartNumber(lowerRec.getLlPartNumber());
                   }
                }                
                if (!done && !StringUtils.isEmpty(lowerRec.getLlSerialNumber())) {
                    ValidateLowerLevelResponseDTO.LlCheckRows llCheckRow = new ValidateLowerLevelResponseDTO.LlCheckRows();
                    llCheckRow.setLowerConfigurationRecord(lowerRec);

                    //Duplicate UL/LL check.
                    TraceableConfigurationGetRequestDTO dupCheckRequest = new TraceableConfigurationGetRequestDTO();
                    dupCheckRequest.setUlsn(lowerRec.getLlUlsn());
                    dupCheckRequest.setPartNumber(lowerRec.getLlPartNumber());
                    dupCheckRequest.setSerialNumber(lowerRec.getLlSerialNumber());
                    dupCheckRequest.setBusinessUnit(requestDTO.getBusinessUnit());
                    dupCheckRequest.setMasterBusinessUnit(requestDTO.getMasterBusinessUnit());
                    UlLlDupCheckResponseDTO dupCheckResponse = validationService.upperLevelLowerLevelDupCheck(dupCheckRequest);
                    llCheckRow.setUlLlDupCheckResponseDTO(dupCheckResponse);
                    responseDTO.getLlCheckRows().add(llCheckRow);
                }
                if (!done) {
                    ResultAndMessage serialNumberValidationResult = validationService.validateLLSerialNumber(lowerRec, requestDTO.getBusinessUnit(), requestDTO.getMasterBusinessUnit());
                    if (!serialNumberValidationResult.isIsSuccessful()) {
                        done = true;
                        responseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                        responseDTO.setMessage(serialNumberValidationResult.getMessage());
                    }
                }
                /*if (!done) {
                    ResultAndMessage lotValidationResult = validationService.validateLotCode(lowerRec.getLotCode(), lowerRec.getLlPartNumber(), lowerRec.getTraceByLotCode(), requestDTO.getBusinessUnit());
                    if (!lotValidationResult.isIsSuccessful()) {
                        done = true;
                        responseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                        responseDTO.setMessage(lotValidationResult.getMessage());
                    }
                }*/
                if (!done) {
                    List<String> results = traceableConfigurationListService.getCheckNonconform(requestDTO, lowerRec);
                    if (results.size() > 0) {
                        done = true;
                        responseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                        responseDTO.setMessage(results.toString());                        
                    }
                }
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            responseDTO = new ValidateLowerLevelResponseDTO();
            responseDTO.setMessage("Service failed due to unexpected exception.");
        }
        return responseDTO;
    }

    @RequestMapping(value = "/traceableConfiguration/populateLowerLevelLotHeatData", method = RequestMethod.PUT)
    public TraceableConfigurationLotHeatCodeResponseDTO configurationApplyChanges(@RequestBody TraceableConfigurationLotHeatCodeRequestDTO requestDTO) throws Exception {
        TraceableConfigurationLotHeatCodeResponseDTO responseDTO = null;
        try {
            responseDTO = validationService.autoPopulateLotAndHeatCode(requestDTO);
            return responseDTO;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            responseDTO = new TraceableConfigurationLotHeatCodeResponseDTO();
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
            userService.logout(userLoginRequestDTO, request.getRemoteHost(),context.getRealPath(""), EnumTypes.APPLICATION_ID.SFS.toString());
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
            logger.error(e.getMessage(), e);
            DeviceApprovalResponseDTO response = new DeviceApprovalResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }

}
