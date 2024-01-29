//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dao.SnSetupDAO;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.dto.ApproveDeviceApprovalRequestDTO;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalRequestDTO;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.AsBuiltRptRequestDTO;
import com.tiptech.tipqaservices.dto.LowerConfigurationDTO;
import com.tiptech.tipqaservices.dto.LowerLevelRowValidationResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.SnPwadminRequestDTO;
import com.tiptech.tipqaservices.dto.SnPwadminResponseDTO;
import com.tiptech.tipqaservices.dto.SnSetupRequestDTO;
import com.tiptech.tipqaservices.dto.SnSetupResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationApplyChangesRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationApplyChangesResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationGetRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationGetResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationListRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationListResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationLotHeatCodeRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationLotHeatCodeResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationPickListRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationPickListResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationSetupRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationSetupResponseDTO;
import com.tiptech.tipqaservices.dto.UlLlDupCheckResponseDTO;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.dto.ValidateLowerLevelRequestDTO;
import com.tiptech.tipqaservices.dto.ValidateLowerLevelResponseDTO;
import com.tiptech.tipqaservices.service.DeviceApprovalService;
import com.tiptech.tipqaservices.service.RecordLockingService;
import com.tiptech.tipqaservices.service.TraceableConfigurationListService;
import com.tiptech.tipqaservices.service.UserService;
import com.tiptech.tipqaservices.service.ValidationService;
import com.tiptech.tipqaservices.service.ViewConfigurationService;
import com.tiptech.tipqaservices.util.ResultAndMessage;
import org.apache.commons.beanutils.BeanUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import javax.servlet.ServletContext;
import javax.servlet.http.HttpServletRequest;
import java.util.ArrayList;
import java.util.List;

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
    
    @Autowired
    private SnSetupDAO snSetupDAO;
    
    @Autowired
    private ViewConfigurationService viewConfigurationService;
      
    @RequestMapping(value = "/getTraceableConfigurationList", method = RequestMethod.PUT)
    public TraceableConfigurationListResponseDTO getTraceableConfigurationList(@RequestBody TraceableConfigurationListRequestDTO request) throws Exception {
        TraceableConfigurationListResponseDTO response = null;
        try {
            response = traceableConfigurationListService.getTraceableConfigurationList(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TraceableConfigurationListResponseDTO();
            response.setMessage("Service failed due to unexpected exception : "+e.getMessage());
        }
        return response;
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
            
            SnSetup snSetup = snSetupDAO.getSnSetup(requestDTO.getBusinessUnit());
            boolean useExtension = false;
            if ("T".equals(snSetup.getActivateRevDiffValidation())) {
                useExtension = true;
            }
                        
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
                if (!done) {
                    List<String> results = traceableConfigurationListService.getCheckNonconform(requestDTO, lowerRec);
                    if (results.size() > 0) {
                        done = true;
                        responseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                        responseDTO.setMessage(results.toString());                        
                    }
                }
                if (!done) {
                    if ("T".equals(snSetup.getActivateRevDiffCheck()) && !"T".equals(lowerRec.getAllowRevDifference())) {
                        boolean revMatch = TipUtils.revEquals(lowerRec.getLlDesignRevision(), lowerRec.getLlPartRevision(), useExtension);
                        if ( !revMatch ) {
                            done = true;
                            responseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                            responseDTO.setMessage("Design and Build revisions are not a match"); 
                        }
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
    public TraceableConfigurationLotHeatCodeResponseDTO autoPopulateLowerLevelLotHeatData(@RequestBody TraceableConfigurationLotHeatCodeRequestDTO requestDTO) throws Exception {
        TraceableConfigurationLotHeatCodeResponseDTO responseDTO;
        try {
            responseDTO = validationService.autoPopulateLotAndHeatCode(requestDTO);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            responseDTO = new TraceableConfigurationLotHeatCodeResponseDTO();
            responseDTO.setMessage("Service failed due to unexpected exception.");
        }
        return responseDTO;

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

    
    @RequestMapping(value = "/tc/getAsBuiltReport", consumes = MediaType.APPLICATION_FORM_URLENCODED_VALUE, method = RequestMethod.POST)
    public ResponseEntity<byte[]> getAsBuiltReport(@ModelAttribute AsBuiltRptRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        try {
            if (req != null) {

                ReportResponseDTO rr = viewConfigurationService.getAsBuiltReport(req);

                byte[] contents = rr.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                String filename = rr.getFilename();
                headers.setContentDispositionFormData("attachment", filename);
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            //response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/getSnPwadmin", method = RequestMethod.PUT)
    public SnPwadminResponseDTO getSnPwadmin(@RequestBody SnPwadminRequestDTO request){
        SnPwadminResponseDTO response = null;
        try{
            response = traceableConfigurationListService.getSnPwadmin(request);
            
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SnPwadminResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/getSnSetup", method = RequestMethod.PUT)
    public SnSetupResponseDTO getSnSetup(@RequestBody SnSetupRequestDTO req){
        SnSetupResponseDTO response = null;
        try{
            response = traceableConfigurationListService.getSnSetup(req);

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SnSetupResponseDTO();
            response.setMessage("Service failed due to unexpected exception. " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
