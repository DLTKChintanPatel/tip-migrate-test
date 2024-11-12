// LINT_TAG 1DF4CF8F5E109B7D72AFE4602FC71886BD428F2BBC37FFDC7F341074055AFA12
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.ApproveDeviceApprovalRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ConfigHistReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalRequestDTO;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalResponseDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.TcBOMRequestDTO;
import com.tiptech.tipqadatamodel.dto.TcBOMResponseDTO;
import com.tiptech.tipqadatamodel.dto.TcBOMUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.TcBOMUpperQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.TcCreateRequestDTO;
import com.tiptech.tipqadatamodel.dto.TcCreateResponseDTO;
import com.tiptech.tipqadatamodel.dto.TcGetLowerRequestDTO;
import com.tiptech.tipqadatamodel.dto.TraceableIndenturedListsRequestDTO;
import com.tiptech.tipqadatamodel.dto.TraceableIndenturedViewRequestDTO;
import com.tiptech.tipqadatamodel.dto.UpdateTraceableConfigurationFromNcRequestDTO;
import com.tiptech.tipqadatamodel.dto.UpperLevelConfigListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ValidatePNReqestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.GetTcBomRecordsRequestDTO;
import com.tiptech.tipqaservices.dto.GetUpperLevelForUpdateFromNcRequestDTO;
import com.tiptech.tipqaservices.dto.LowerConfigurationDTO;
import com.tiptech.tipqaservices.dto.LowerLevelListResponseDTO;
import com.tiptech.tipqaservices.dto.LowerLevelRowValidationResponseDTO;
import com.tiptech.tipqaservices.dto.PartNumberValidationResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.SnBOMResponseListDTO;
import com.tiptech.tipqaservices.dto.SnBomLowerRequestDTO;
import com.tiptech.tipqaservices.dto.SnUpperLevelListRepsonseDTO;
import com.tiptech.tipqaservices.dto.StandaloneTcCreateRequestDTO;
import com.tiptech.tipqaservices.dto.TcBOMDrilldownRequestDTO;
import com.tiptech.tipqaservices.dto.TcBOMLowerRequestDTO;
import com.tiptech.tipqaservices.dto.TcBOMLowerResponseDTO;
import com.tiptech.tipqaservices.dto.TcBOMUpperRequestDTO;
import com.tiptech.tipqaservices.dto.TcBOMUpperResponseDTO;
import com.tiptech.tipqaservices.dto.TcCheckUlValidationRequestDTO;
import com.tiptech.tipqaservices.dto.TcCheckUlValidationResponseDTO;
import com.tiptech.tipqaservices.dto.TcCompletionApprovalRecordsRequestDTO;
import com.tiptech.tipqaservices.dto.TcConfigListResponseDTO;
import com.tiptech.tipqaservices.dto.TcFilterRequestDTO;
import com.tiptech.tipqaservices.dto.TcFilterResponseDTO;
import com.tiptech.tipqaservices.dto.TcGetLowerAuditRequestDTO;
import com.tiptech.tipqaservices.dto.TcGetRequestDTO;
import com.tiptech.tipqaservices.dto.TcGetResponseDTO;
import com.tiptech.tipqaservices.dto.TcInventoryUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.TcLatestInventoryShelfLifeDataRequestDTO;
import com.tiptech.tipqaservices.dto.TcLatestInventoryShelfLifeDataResponseDTO;
import com.tiptech.tipqaservices.dto.TcListRequestDTO;
import com.tiptech.tipqaservices.dto.TcLowerLevelListsForMassCompleteRequestDTO;
import com.tiptech.tipqaservices.dto.TcLowerLevelListsForMassCompleteResponseDTO;
import com.tiptech.tipqaservices.dto.TcMassApproveRequestDTO;
import com.tiptech.tipqaservices.dto.TcMassApproveCompleteResponseDTO;
import com.tiptech.tipqaservices.dto.TcMassCompleteRequestDTO;
import com.tiptech.tipqaservices.dto.TcShelfLifeUpdateDataRequestDTO;
import com.tiptech.tipqaservices.dto.TcShelfLifeUpdateDataResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationApplyChangesRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationApplyChangesResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationGetRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationGetResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationListRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationListResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationLotCodeRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationLotCodeResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationLotHeatCodeRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationLotHeatCodeResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationLowerLevelAuditTrailRepsonseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationLowerLevelAuditTrailRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationPickListRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationPickListResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationReportRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationSetupRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationSetupResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationUpdateLowerLevelRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationUpdateLowerLevelResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationUpperLevelAuditTrailRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableIndenturedListsResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableIndenturedViewResponseDTO;
import com.tiptech.tipqaservices.dto.UlLlDupCheckResponseDTO;
import com.tiptech.tipqaservices.dto.UpdateDrillDownOperationsRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateSnUpperLevelRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateSnUpperLevelResponseDTO;
import com.tiptech.tipqaservices.dto.UpdateTcBomRecordsRequestDTO;
import com.tiptech.tipqaservices.dto.UpperLowerPartRevRequestDTO;
import com.tiptech.tipqaservices.dto.UpperLowerPartRevResponseDTO;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.dto.ValidateInventoryForSingleUseItemNumberRequestDTO;
import com.tiptech.tipqaservices.dto.ValidateInventoryForSingleUseItemNumberResponseDTO;
import com.tiptech.tipqaservices.dto.ValidateLowerLevelRequestDTO;
import com.tiptech.tipqaservices.dto.ValidateLowerLevelResponseDTO;
import com.tiptech.tipqaservices.dto.traceableConfigurationCompleteRequestDTO;
import com.tiptech.tipqaservices.service.DeviceApprovalService;
import com.tiptech.tipqaservices.service.RecordLockingService;
import com.tiptech.tipqaservices.service.TraceableConfigurationListService;
import com.tiptech.tipqaservices.service.TraceableConfigurationReportService;
import com.tiptech.tipqaservices.service.UserInfo;
import com.tiptech.tipqaservices.service.UserService;
import com.tiptech.tipqaservices.service.ValidationService;
import org.apache.commons.beanutils.BeanUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ContentDisposition;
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

import jakarta.servlet.ServletContext;
import jakarta.servlet.http.HttpServletRequest;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static java.util.Objects.isNull;

import jakarta.servlet.http.HttpSession;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;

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
    private UserInfo userInfo;

    @Autowired
    private TraceableConfigurationReportService traceableConfigurationReportService;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "/traceableConfiguration/updateDrillDownOperations", method = RequestMethod.PUT)
    public BaseDTO updateDrillDownOperations(@RequestBody UpdateDrillDownOperationsRequestDTO req) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (!isNull(req)) {
                    response = traceableConfigurationListService.updateDrillDownOperations(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
            
    @RequestMapping(value = "/traceableConfiguration/updateSnUpperLevel", method = RequestMethod.PUT)
    public UpdateSnUpperLevelResponseDTO updateSnUpperLevel(@RequestBody UpdateSnUpperLevelRequestDTO requestDTO) throws Exception {
        UpdateSnUpperLevelResponseDTO responseDTO = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (requestDTO != null) {
                    responseDTO = traceableConfigurationListService.updateSnUpperLevel(requestDTO);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            responseDTO = new UpdateSnUpperLevelResponseDTO();
            responseDTO.setMessage(e.getMessage());
        }
        return responseDTO;
    }

    @RequestMapping(value = "/traceableConfiguration/snLowerLevelAuditTrail", method = RequestMethod.PUT)
    public TraceableConfigurationLowerLevelAuditTrailRepsonseDTO getTraceableConfigurationLowerLevelAuditTrail(@RequestBody TraceableConfigurationLowerLevelAuditTrailRequestDTO request) throws Exception {
        TraceableConfigurationLowerLevelAuditTrailRepsonseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = traceableConfigurationListService.getTraceableConfigurationLowerLevelAuditTrail(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TraceableConfigurationLowerLevelAuditTrailRepsonseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/traceableConfiguration/snUpperLevelAuditTrail", method = RequestMethod.PUT)
    public TcConfigListResponseDTO getTraceableConfigurationUpperLevelAuditTrail(@RequestBody TraceableConfigurationUpperLevelAuditTrailRequestDTO request) throws Exception {
        TcConfigListResponseDTO response = null;
        System.out.println("req"+request.toString());
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = traceableConfigurationListService.getTraceableConfigurationUpperLevelAuditTrail(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TcConfigListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/getTraceableConfigurationList", method = RequestMethod.PUT)
    public TraceableConfigurationListResponseDTO getTraceableConfigurationList(@RequestBody TraceableConfigurationListRequestDTO request) throws Exception {
        TraceableConfigurationListResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (request != null && request.validate()) {
                response = traceableConfigurationListService.getTraceableConfigurationList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TraceableConfigurationListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/traceableConfiguration/setup", method = RequestMethod.PUT)
    public TraceableConfigurationSetupResponseDTO setupTraceableConfiguration(@RequestBody TraceableConfigurationSetupRequestDTO request) throws Exception {
        TraceableConfigurationSetupResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = traceableConfigurationListService.getTraceableConfigurationSetup(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TraceableConfigurationSetupResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/traceableConfiguration/get", method = RequestMethod.PUT)
    public TraceableConfigurationGetResponseDTO getTraceableConfiguration(@RequestBody TraceableConfigurationGetRequestDTO request) throws Exception {
        TraceableConfigurationGetResponseDTO traceableConfigurationGetResponseDTO = null;
        //this end-point is not being called from front-end
        try {
            if (request != null && request.validate()) {
                traceableConfigurationGetResponseDTO = traceableConfigurationListService.getTraceableConfiguration(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            traceableConfigurationGetResponseDTO = new TraceableConfigurationGetResponseDTO();
            traceableConfigurationGetResponseDTO.setMessage(e.getMessage());
        }
        return traceableConfigurationGetResponseDTO;
    }

    @RequestMapping(value = "/traceableConfiguration/drillUp", method = RequestMethod.PUT)
    public TraceableConfigurationGetResponseDTO drillUp(@RequestBody TraceableConfigurationGetRequestDTO request) throws Exception {
        TraceableConfigurationGetResponseDTO traceableConfigurationGetResponseDTO = null;
        //this end-point is not being called from front-end
        try {
            if (request != null && request.validate()) {
                traceableConfigurationGetResponseDTO = traceableConfigurationListService.drillUp(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            traceableConfigurationGetResponseDTO = new TraceableConfigurationGetResponseDTO();
            traceableConfigurationGetResponseDTO.setMessage(e.getMessage());
        }
        return traceableConfigurationGetResponseDTO;
    }

    @RequestMapping(value = "/traceableConfiguration/getPickListValues", method = RequestMethod.PUT)
    public TraceableConfigurationPickListResponseDTO getPickListValues(@RequestBody TraceableConfigurationPickListRequestDTO requestDTO) throws Exception {
        TraceableConfigurationPickListResponseDTO responseDTO = null;
        //this end-point is not being called from front-end
        try {
            if (requestDTO != null && requestDTO.validate()) {
                responseDTO = traceableConfigurationListService.getPickListValues(requestDTO);
                BeanUtils.copyProperties(responseDTO, requestDTO);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            responseDTO = new TraceableConfigurationPickListResponseDTO();
            responseDTO.setMessage(e.getMessage());
        }
        return responseDTO;
    }

    @RequestMapping(value = "/traceableConfiguration/validateLowerLevelRowInputs", method = RequestMethod.PUT)
    public LowerLevelRowValidationResponseDTO validateLowerLevelRowInputs(@RequestBody TraceableConfigurationPickListRequestDTO requestDTO) throws Exception {
        LowerLevelRowValidationResponseDTO responseDTO = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (requestDTO != null && requestDTO.validate()) {
                    Map<String, List<Integer>> invalidFieldResultMap = new HashMap<>();
                    Map<String, List<Integer>> notFoundFieldResultMap = new HashMap<>();
                    Map<Integer, String> notValidSnPnCombination = new HashMap<>();
                    responseDTO = validationService.validateLowerLevelRowInputs(
                            requestDTO, invalidFieldResultMap, notFoundFieldResultMap, notValidSnPnCombination);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            responseDTO = new LowerLevelRowValidationResponseDTO();
            responseDTO.setMessage(e.getMessage());
        }
        return responseDTO;
    }

    @RequestMapping(value = "/traceableConfiguration/checkDupSNPNinLL", method = RequestMethod.PUT)
    public UlLlDupCheckResponseDTO checkDupSNPNinLL(@RequestBody TraceableConfigurationGetRequestDTO requestDTO) throws Exception {
        UlLlDupCheckResponseDTO responseDTO = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (requestDTO != null && requestDTO.validate()) {
                    responseDTO = validationService.upperLevelLowerLevelDupCheck(requestDTO);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            responseDTO = new UlLlDupCheckResponseDTO();
            responseDTO.setMessage(e.getMessage());
        }
        return responseDTO;
    }

    //Check part numbers and duplicate SN/PN for groups of lower levels.
    @RequestMapping(value = "/traceableConfiguration/validateLowerLevel", method = RequestMethod.PUT)
    public ValidateLowerLevelResponseDTO validateLowerLevel(@RequestBody ValidateLowerLevelRequestDTO requestDTO) throws Exception {
        ValidateLowerLevelResponseDTO responseDTO = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (requestDTO != null && requestDTO.validate()) {
                    responseDTO = new ValidateLowerLevelResponseDTO();
                    responseDTO.setLlCheckRows(new ArrayList());
                    boolean done = false;
                    Map<String, List<Integer>> invalidFieldResultMap = new HashMap<>();
                    Map<String, List<Integer>> notFoundFieldResultMap = new HashMap<>();
                    Map<Integer, String> notValidSnPnCombination = new HashMap<>();

                    for (int i = 0; i < requestDTO.getLowerConfigurationList().size() && !done; i++) {
                        LowerConfigurationDTO lowerRec = requestDTO.getLowerConfigurationList().get(i);
                        TraceableConfigurationPickListRequestDTO lowerLevelInputsCheckRequest = new TraceableConfigurationPickListRequestDTO();
                        lowerLevelInputsCheckRequest.setBusinessUnit(requestDTO.getBusinessUnit());
                        lowerLevelInputsCheckRequest.setWorkOrder(lowerRec.getWorkOrder());
                        lowerLevelInputsCheckRequest.setPartNumber(lowerRec.getLlPartNumber());
                        lowerLevelInputsCheckRequest.setSerialNumber(lowerRec.getLlSerialNumber());
                        lowerLevelInputsCheckRequest.setLotCode(lowerRec.getLotCode());
                        lowerLevelInputsCheckRequest.setDateCode(lowerRec.getDateCode());
                        lowerLevelInputsCheckRequest.setTraceCode(lowerRec.getTraceCode());
                        lowerLevelInputsCheckRequest.setHeatCode(lowerRec.getHeatCode());
                        lowerLevelInputsCheckRequest.setComponentBomConfigID(lowerRec.getLlComponentBomConfigId());
                        lowerLevelInputsCheckRequest.setValidateLotCode(lowerRec.isValidateLotCode());
                        lowerLevelInputsCheckRequest.setValidateDateCode(lowerRec.isValidateDateCode());
                        lowerLevelInputsCheckRequest.setValidateTraceCode(lowerRec.isValidateTraceCode());
                        lowerLevelInputsCheckRequest.setValidateHeatCode(lowerRec.isValidateHeatCode());
                        lowerLevelInputsCheckRequest.setValidateReceiverNumber(lowerRec.isValidateReceiverNumber());
                        lowerLevelInputsCheckRequest.setValidateSerialNumber(lowerRec.isValidateSerialNumber());
                        lowerLevelInputsCheckRequest.setValidatePartNumber(lowerRec.isValidatePartNumber());
                        lowerLevelInputsCheckRequest.setId(lowerRec.getId());
                        lowerLevelInputsCheckRequest.setMasterBusinessUnit(userInfo.getMasterBusinessUnit());
                        lowerLevelInputsCheckRequest.setShelfLifeExpiration(lowerRec.getShelfLifeExpiration());
                        lowerLevelInputsCheckRequest.setShelfLifeWipExpiration(lowerRec.getShelfLifeWipExpiration());
                        lowerLevelInputsCheckRequest.setInventoryItemNumber(lowerRec.getInventoryItemNumber());
                        lowerLevelInputsCheckRequest.setValidateInventoryItemNumber(lowerRec.isValidateInventoryItemNumber());
                        lowerLevelInputsCheckRequest.setValidateShelfLifeExpire(lowerRec.isValidateShelfLifeExpire());
                        lowerLevelInputsCheckRequest.setValidateShelfLifeWipExpire(lowerRec.isValidateShelfLifeWipExpire());

//                    if (lowerRec.isIsInserted() || "0".equals(lowerRec.getLlComponentBomConfigId())) {
                        //Part Number validation.
                        LowerLevelRowValidationResponseDTO llRowInputValidateResponse = validationService.validateLowerLevelRowInputs(lowerLevelInputsCheckRequest, invalidFieldResultMap, notFoundFieldResultMap, notValidSnPnCombination);
                        llRowInputValidateResponse.setId(lowerLevelInputsCheckRequest.getId());
                        done = !llRowInputValidateResponse.isIsValid();  //Stop checking if the part is not valid.
                        if (done) {
                            responseDTO.setLowerLevelRowValidationResponseDTO(llRowInputValidateResponse);
                            responseDTO.setLlPartNumber(lowerRec.getLlPartNumber());
                        }
//                    }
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
//                    if (!done) {
//                        ResultAndMessage serialNumberValidationResult = validationService.validateLLSerialNumber(lowerRec, requestDTO.getBusinessUnit(), requestDTO.getMasterBusinessUnit());
//                        if (!serialNumberValidationResult.isIsSuccessful()) {
//                            done = true;
//                            responseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//                            responseDTO.setMessage(serialNumberValidationResult.getMessage());
//                        }
//                    }
//                    if (!done) {
//                        List<String> results = traceableConfigurationListService.getCheckNonconform(requestDTO, lowerRec);
//                        if (results.size() > 0) {
//                            done = true;
//                            responseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//                            responseDTO.setMessage(results.toString());
//                        }
//                    }
                    }
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            responseDTO = new ValidateLowerLevelResponseDTO();
            responseDTO.setMessage(e.getMessage());
        }
        return responseDTO;
    }

    @RequestMapping(value = "/traceableConfiguration/populateLowerLevelLotHeatData", method = RequestMethod.PUT)
    public TraceableConfigurationLotHeatCodeResponseDTO autoPopulateLowerLevelLotHeatData(@RequestBody TraceableConfigurationLotHeatCodeRequestDTO requestDTO) throws Exception {
        TraceableConfigurationLotHeatCodeResponseDTO responseDTO = null;
        //this end-point is not being called from front-end
        try {
            if (requestDTO != null && requestDTO.validate()) {
                responseDTO = validationService.autoPopulateLotAndHeatCode(requestDTO);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            responseDTO = new TraceableConfigurationLotHeatCodeResponseDTO();
            responseDTO.setMessage(e.getMessage());
        }
        return responseDTO;

    }

    @RequestMapping(value = "/traceableConfiguration/lookupLotCode", method = RequestMethod.PUT)
    public TraceableConfigurationLotCodeResponseDTO lookupLotCode(@RequestBody TraceableConfigurationLotCodeRequestDTO requestDTO) throws Exception {
        TraceableConfigurationLotCodeResponseDTO responseDTO = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnTestInsp5","SFEfrmSfeProcess822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (requestDTO != null && requestDTO.validate()) {
                    responseDTO = traceableConfigurationListService.lookupLotCode(requestDTO);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            responseDTO = new TraceableConfigurationLotCodeResponseDTO();
            responseDTO.setMessage(e.getMessage());
        }
        return responseDTO;

    }

    @RequestMapping(value = "/traceableConfiguration/configurationApplyChanges", method = RequestMethod.PUT)
    public TraceableConfigurationApplyChangesResponseDTO configurationApplyChanges(@RequestBody TraceableConfigurationApplyChangesRequestDTO requestDTO) throws Exception {
        TraceableConfigurationApplyChangesResponseDTO responseDTO = null;
        //this end-point is not being called from front-end
        try {
            if (requestDTO != null && requestDTO.validate()) {
                responseDTO = traceableConfigurationListService.configurationApplyChanges(requestDTO);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            responseDTO = new TraceableConfigurationApplyChangesResponseDTO();
            responseDTO.setMessage(e.getMessage());
        }
        return responseDTO;
    }

    @RequestMapping(value = "/traceableConfiguration/updateLowerLevel", method = RequestMethod.PUT)
    public TraceableConfigurationUpdateLowerLevelResponseDTO updateLowerLevel(@RequestBody TraceableConfigurationUpdateLowerLevelRequestDTO requestDTO) throws Exception {
        TraceableConfigurationUpdateLowerLevelResponseDTO responseDTO = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5","SNfrmSnTestInsp5","SFEfrmSfeProcess822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (requestDTO != null && requestDTO.validate()) {
                    responseDTO = traceableConfigurationListService.updateLowerLevel(requestDTO);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            responseDTO = new TraceableConfigurationUpdateLowerLevelResponseDTO();
            responseDTO.setMessage(e.getMessage());
        }
        return responseDTO;
    }

    @RequestMapping(value = "/traceableConfiguration/cleanup", method = RequestMethod.PUT)
    public TraceableConfigurationApplyChangesResponseDTO configurationCleanup(@RequestBody TraceableConfigurationApplyChangesRequestDTO requestDTO, HttpServletRequest request) {
        TraceableConfigurationApplyChangesResponseDTO responseDTO = null;
        //this end-point is not being called from front-end
        try {
            if (requestDTO != null && requestDTO.validate()) {
                UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
                userLoginRequestDTO.setLoginId(requestDTO.getLoginId());
                userLoginRequestDTO.setBusinessUnit(requestDTO.getBusinessUnit());
                userService.logout(userLoginRequestDTO, request.getRemoteHost(), context.getRealPath(""), EnumTypes.APPLICATION_ID.SFS.toString(), false, request.getSession().getId());
            }
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            responseDTO = new TraceableConfigurationApplyChangesResponseDTO();
            responseDTO.setMessage(th.getMessage());
        }
        try {
            if (requestDTO != null && requestDTO.validate()) {
                responseDTO = traceableConfigurationListService.configurationApplyChanges(requestDTO);
            }
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            responseDTO = new TraceableConfigurationApplyChangesResponseDTO();
            responseDTO.setMessage(th.getMessage());
        }
        try {
            if (requestDTO != null && requestDTO.validate()) {
                Long lockSN = requestDTO.getUlsn();
                String moduleCode = "SN";
                String loginId = requestDTO.getLoginId();
                String businessUnit = requestDTO.getBusinessUnit();
                recordLockingService.unLockRecord(lockSN, moduleCode, loginId, businessUnit);
            }
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            responseDTO = new TraceableConfigurationApplyChangesResponseDTO();
            responseDTO.setMessage(th.getMessage());
        }
        return responseDTO;
    }

    @RequestMapping(value = "/checkDeviceApproval", method = RequestMethod.PUT)
    public @ResponseBody
    DeviceApprovalResponseDTO getDeviceApproval(@RequestBody DeviceApprovalRequestDTO req) {
        DeviceApprovalResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return deviceApprovalService.getDeviceApproval(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DeviceApprovalResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "deviceApproval/snUpperLevelHistory", method = RequestMethod.PUT)
    public @ResponseBody
    SnUpperLevelListRepsonseDTO getDeviceApproval(@RequestBody TcGetRequestDTO req) {
        SnUpperLevelListRepsonseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = deviceApprovalService.getSnUpperLevelHistory(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SnUpperLevelListRepsonseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/approveDeviceApproval", method = RequestMethod.PUT)
    public @ResponseBody
    DeviceApprovalResponseDTO approveDeviceApproval(@RequestBody ApproveDeviceApprovalRequestDTO req) {
        DeviceApprovalResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return deviceApprovalService.approveDeviceApproval(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DeviceApprovalResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/validatePartNumber", method = RequestMethod.PUT)
    public @ResponseBody
    PartNumberValidationResponseDTO validatePartNumber(@RequestBody ValidatePNReqestDTO req) {
        PartNumberValidationResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnTestInsp5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = validationService.validatePartNumber(req.getPartNumber(), userInfo.getBusinessUnit());
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new PartNumberValidationResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/tc/list", method = RequestMethod.PUT)
    public TcConfigListResponseDTO traceableConfigurationList(@RequestBody TcListRequestDTO request) {
        TcConfigListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SFEfrmSfeProcess822","SNfrmSnTestInsp5","SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = traceableConfigurationListService.getTcList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new TcConfigListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/tc/getValidationResultForUpplorLevel", method = RequestMethod.PUT)
    public BaseDTO getValidationResultForUpplorLevel(@RequestBody ConfigHistReportRequestDTO request) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null) {
                    response = traceableConfigurationListService.getValidationResultForUpplerLevel(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new TcConfigListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }


    @RequestMapping(value = "/tc/getConfigurationOrHistoryReport", consumes = MediaType.APPLICATION_FORM_URLENCODED_VALUE, method = RequestMethod.POST)
    public ResponseEntity<byte[]> downloadConfigOrHistoryReport(@ModelAttribute ConfigHistReportRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {

                    ReportResponseDTO attachment = traceableConfigurationReportService.generateConfigurationOrHistoryReport(req);

                    byte[] contents = attachment.getAttachment();

                    HttpHeaders headers = new HttpHeaders();
                    headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                    String filename = attachment.getFilename();
                    headers.setContentDispositionFormData("attachment", filename);
                    headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                    headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                    response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);

        }
        return response;
    }
    
    @RequestMapping(value = "tc/queryTcList", method = RequestMethod.PUT)
    public TcConfigListResponseDTO traceableConfigurationList(@RequestBody QueryRequestDTO request) {
        TcConfigListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = traceableConfigurationListService.queryTcList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }

        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new TcConfigListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "tc/getLowerAudit", method = RequestMethod.PUT)
    public TcGetResponseDTO traceableConfigurationGet(@RequestBody TcGetLowerAuditRequestDTO request) throws Exception {
        TcGetResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = traceableConfigurationListService.getTraceableLowerAudit(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TcGetResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/tc/get", method = RequestMethod.PUT)
    public TcGetResponseDTO traceableConfigurationGet(@RequestBody TcGetLowerRequestDTO request) throws Exception {
        TcGetResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnTestInsp5", "SFEfrmSfeProcess822", "SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = traceableConfigurationListService.getTraceableConfiguration(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TcGetResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/tc/getConfigurationForNonTraceableIP", method = RequestMethod.PUT)
    public TcGetResponseDTO traceableConfigurationForIP(@RequestBody TcGetLowerRequestDTO request) throws Exception {
        TcGetResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = traceableConfigurationListService.getConfigurationForNonTraceableIP(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TcGetResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/tc/getConfigurationForNonTraceableRI", method = RequestMethod.PUT)
    public TcGetResponseDTO traceableConfigurationForRI(@RequestBody TcGetLowerRequestDTO request) throws Exception {
        TcGetResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = traceableConfigurationListService.getConfigurationForNonTraceableRI(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TcGetResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/tc/filter", method = RequestMethod.PUT)
    public TcFilterResponseDTO traceableConfigurationFilter(@RequestBody TcFilterRequestDTO request) throws Exception {
        TcFilterResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5", "SNfrmSnTestInsp5", "SFEfrmSfeProcess822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = traceableConfigurationListService.filterTraceableConfiguration(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TcFilterResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/tc/getConfigurationPartRev", method = RequestMethod.PUT)
    public UpperLowerPartRevResponseDTO getConfigurationPartRev(@RequestBody UpperLowerPartRevRequestDTO request) throws Exception {
        UpperLowerPartRevResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4", "RIfrmRIInspect2", "SNfrmSnConfiguration5", "SFEfrmGSerialAssignments822", "SNfrmSnTestInsp5","SFEfrmSfeProcess822", "SNfrmGSerialAssignments5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request.validate()) {
                    response = traceableConfigurationListService.getConfigurationPartRev(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new UpperLowerPartRevResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/tc/getTraceableBOMUpper", method = RequestMethod.PUT)
    public TcBOMUpperResponseDTO getTraceableBOMUpper(@RequestBody TcBOMUpperRequestDTO request) throws Exception {
        TcBOMUpperResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4", "RIfrmRIInspect2", "SFEfrmGSerialAssignments822", "SNfrmSnTestInsp5","SFEfrmSfeProcess822", "ACfrmExportLicense330", "SNfrmGSerialAssignments5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = traceableConfigurationListService.getTraceableBOMUpper(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TcBOMUpperResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/tc/getTraceableBOMDrilldown", method = RequestMethod.PUT)
    public TcBOMLowerResponseDTO getTraceableBOMDrilldown(@RequestBody TcBOMDrilldownRequestDTO request) throws Exception {
        TcBOMLowerResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsDisposition349", "NCtsCreatePreNew349", "NCtsCreatePreSupRvw349", "NCtsCreatePrePredis349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = traceableConfigurationListService.getTraceableBOMDrilldown(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TcBOMLowerResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/tc/getTraceableBOMLower", method = RequestMethod.PUT)
    public TcBOMLowerResponseDTO getTraceableBOM(@RequestBody TcBOMLowerRequestDTO request) throws Exception {
        TcBOMLowerResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SFEfrmGSerialAssignments822","SNfrmGSerialAssignments5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = traceableConfigurationListService.getTraceableBOMLower(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TcBOMLowerResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/tc/create", method = RequestMethod.PUT)
    public TcCreateResponseDTO traceableConfigurationCreate(@RequestBody TcCreateRequestDTO request) throws Exception {
        TcCreateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4", "RIfrmRIInspect2", "SFEfrmGSerialAssignments822", "SNfrmSnTestInsp5","SFEfrmSfeProcess822", "SNfrmGSerialAssignments5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                //if (request != null && request.validate()) {
                response = traceableConfigurationListService.createTraceableConfiguration(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
            //}
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TcCreateResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/tc/standaloneCreate", method = RequestMethod.PUT)
    public TcCreateResponseDTO traceableConfigurationStandaloneCreate(@RequestBody StandaloneTcCreateRequestDTO request) throws Exception {
        TcCreateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = traceableConfigurationListService.createTraceableStandAloneConfiguration(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TcCreateResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/tc/drillup", method = RequestMethod.PUT)
    public TcGetResponseDTO traceableConfigurationDrillUp(@RequestBody TcGetLowerRequestDTO request) throws Exception {
        TcGetResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = traceableConfigurationListService.drillUp(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TcGetResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/getTraceableIndenturedView", method = RequestMethod.PUT)
    public TraceableIndenturedViewResponseDTO getTraceableIndenturedView(@RequestBody TraceableIndenturedViewRequestDTO req) throws Exception {
        TraceableIndenturedViewResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = traceableConfigurationListService.getTraceableIndenturedView(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TraceableIndenturedViewResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/getTraceableIndenturedLists", method = RequestMethod.PUT)
    public TraceableIndenturedListsResponseDTO getTraceableIndenturedLists(@RequestBody TraceableIndenturedListsRequestDTO req) throws Exception {
        TraceableIndenturedListsResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = traceableConfigurationListService.getTraceableIndenturedLists(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TraceableIndenturedListsResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/tc/checkUlValidation", method = RequestMethod.PUT)
    public TcCheckUlValidationResponseDTO checkUlValidation(@RequestBody TcCheckUlValidationRequestDTO req) throws Exception {
        TcCheckUlValidationResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = traceableConfigurationListService.checkUlValidation(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TcCheckUlValidationResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/tc/complete", method = RequestMethod.PUT)
    public  TcGetResponseDTO traceableConfigurationComplete(@RequestBody traceableConfigurationCompleteRequestDTO req) throws Exception {
        TcGetResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = traceableConfigurationListService.traceableConfigurationComplete(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TcGetResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/tc/getSnBOMLower", method = RequestMethod.PUT)
    public @ResponseBody SnBOMResponseListDTO getAllLowerLevelSnBOM(@RequestBody SnBomLowerRequestDTO request) throws Exception {
        SnBOMResponseListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmExportLicense330"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
//            if (request != null && request.validate()) {
                response = traceableConfigurationListService.getAllLowerLevelSnBOM(request);
//            }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SnBOMResponseListDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/tc/getTraceableBOMUpperList", method = RequestMethod.PUT)
    public TcBOMUpperResponseDTO getTraceableBOMUpperList(@RequestBody TcBOMUpperQueryRequestDTO request) throws Exception {
        TcBOMUpperResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnBOM5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = traceableConfigurationListService.getTraceableBOMUpperList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TcBOMUpperResponseDTO();
            String message = StringUtils.isEmpty(e.getMessage()) ? e.getClass().getName() : e.getMessage();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);

        }
        return response;
    }
    
    @RequestMapping(value = "/tc/getTraceableBOM", method = RequestMethod.PUT)
    public TcBOMResponseDTO getTraceableBOM(@RequestBody TcBOMRequestDTO request) throws Exception {
        TcBOMResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnBOM5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = traceableConfigurationListService.getTraceableBOM(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TcBOMResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/tc/updateTraceableBOM", method = RequestMethod.PUT)
    public TcBOMResponseDTO updateTraceableBOM(@RequestBody TcBOMUpdateRequestDTO request) throws Exception {
        TcBOMResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnBOM5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = traceableConfigurationListService.updateTraceableBOM(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            e.printStackTrace();
            logger.error(e.getMessage(), e);
            response = new TcBOMResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/tc/getTraceableBOMAuditList", method = RequestMethod.PUT)
    public TcBOMUpperResponseDTO getTraceableBOMAuditList(@RequestBody TcBOMRequestDTO request) throws Exception {
        TcBOMUpperResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnBOM5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = traceableConfigurationListService.getTraceableBOMAuditList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TcBOMUpperResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/tc/deleteRecord", method = RequestMethod.PUT)
    public BaseDTO deleteTcRecord(@RequestBody TcGetRequestDTO request) throws Exception {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = traceableConfigurationListService.deleteTraceableConfigRecord(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "tc/downloadTraceableConfigCSV", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> csvTransactionOutCsvGenerate(@RequestBody TraceableConfigurationReportRequestDTO request) {
        ResponseEntity<byte[]> response = null;
        //this end-point is not being called from front-end
        try {
            ReportResponseDTO attachment = traceableConfigurationListService.traceableConfigurationCsvGenerate(null, request, null);
            byte[] contents = attachment.getAttachment();

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
            String filename = attachment.getFilename();
            ContentDisposition contentDisposition = ContentDisposition.builder("inline")
            .filename(filename)
            .build();
            headers.setContentDisposition(contentDisposition);
            headers.add("Access-Control-Expose-Headers", "Content-Disposition");
            headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
            response = new ResponseEntity<>(contents, headers, HttpStatus.OK);

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "tc/traceableConfigurationPrintFunction", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> traceableCofigurationPrintFunction (@RequestBody TraceableConfigurationReportRequestDTO request) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    ReportResponseDTO attachment = traceableConfigurationListService.traceableConfigurationPrintFunction(request);
                    byte[] contents = attachment.getAttachment();

                    HttpHeaders headers = new HttpHeaders();
                    headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                    String filename = attachment.getFilename();
                    ContentDisposition contentDisposition = ContentDisposition.builder("inline")
                            .filename(filename)
                            .build();
                    headers.setContentDisposition(contentDisposition);
                    headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                    headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                    response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }

    @RequestMapping(value = "tc/getLowerLevelListByPartNumber", method = RequestMethod.PUT)
    public @ResponseBody
    LowerLevelListResponseDTO getLowerLevelListByPartNumber(@RequestBody GetTcBomRecordsRequestDTO request) throws Exception {
        LowerLevelListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmItemMaster953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = traceableConfigurationListService.getAllLowerLevelListByPN(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LowerLevelListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "tc/updateTcBomRecordsForItemMasterTcReqChange", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO updateTcBomRecordsForItemMasterTcReqChange(@RequestBody UpdateTcBomRecordsRequestDTO request) throws Exception {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmItemMaster953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = traceableConfigurationListService.updateTcBomRecordsForItemMasterTcReqChange(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "tc/getTcShelfLifeUpdateData", method = RequestMethod.PUT)
    public @ResponseBody
    TcShelfLifeUpdateDataResponseDTO getTcShelfLifeUpdateData(@RequestBody TcShelfLifeUpdateDataRequestDTO request) {
        TcShelfLifeUpdateDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = traceableConfigurationListService.getTcShelfLifeUpdateData(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "tc/getLatestInventoryShelfLifeData", method = RequestMethod.PUT)
    public @ResponseBody
    TcLatestInventoryShelfLifeDataResponseDTO getLatestInventoryShelfLifeData(@RequestBody TcLatestInventoryShelfLifeDataRequestDTO request) {
        TcLatestInventoryShelfLifeDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = traceableConfigurationListService.getLatestInventoryShelfLifeData(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "tc/updateInventoryFromTC", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO updateInventoryFromTC(@RequestBody TcInventoryUpdateRequestDTO request) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = traceableConfigurationListService.updateInventoryFromTC(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }


    @RequestMapping(value = "/tc/getTcDrillDownData", method = RequestMethod.PUT)
    public TcGetResponseDTO getTcDrillDownData(@RequestBody TcGetLowerRequestDTO request) {
        TcGetResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = traceableConfigurationListService.getTcDrillDownData(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TcGetResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "tc/validateLowerTcForSingleUseItemNumber", method = RequestMethod.PUT)
    public ValidateInventoryForSingleUseItemNumberResponseDTO validateLowerTcForSingleUseItemNumber(@RequestBody ValidateInventoryForSingleUseItemNumberRequestDTO req) {
        ValidateInventoryForSingleUseItemNumberResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnTestInsp5", "SFEfrmSfeProcess822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = traceableConfigurationListService.validateLowerTcForSingleUseItemNumber(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ValidateInventoryForSingleUseItemNumberResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "tc/getTcCompletionApprovalRecords", method = RequestMethod.PUT)
    public SnUpperLevelListRepsonseDTO traceableConfigurationList(@RequestBody TcCompletionApprovalRecordsRequestDTO request) {
        SnUpperLevelListRepsonseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = traceableConfigurationListService.getTcCompletionApprovalRecords(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new SnUpperLevelListRepsonseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "tc/massApproveTc", method = RequestMethod.PUT)
    public TcMassApproveCompleteResponseDTO massApproveTc (@RequestBody TcMassApproveRequestDTO request) {
        TcMassApproveCompleteResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    return deviceApprovalService.massApproveTc(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TcMassApproveCompleteResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "tc/massCompleteTc", method = RequestMethod.PUT)
    public TcMassApproveCompleteResponseDTO massCompleteTc (@RequestBody TcMassCompleteRequestDTO request) {
        TcMassApproveCompleteResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    return traceableConfigurationListService.massCompleteTc(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TcMassApproveCompleteResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "tc/getLowerLevelListByUlsnList", method = RequestMethod.PUT)
    public TcLowerLevelListsForMassCompleteResponseDTO getLowerLevelListByUlsnList (@RequestBody TcLowerLevelListsForMassCompleteRequestDTO request) {
        TcLowerLevelListsForMassCompleteResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    return traceableConfigurationListService.getLowerLevelListByUlsnList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TcLowerLevelListsForMassCompleteResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "tc/getUpperLevelListForUpdateFromNc", method = RequestMethod.PUT)
    public UpperLevelConfigListResponseDTO getUpperLevelListForUpdateFromNc(@RequestBody GetUpperLevelForUpdateFromNcRequestDTO request) {
        UpperLevelConfigListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = traceableConfigurationListService.getUpperLevelListForUpdateFromNc(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new UpperLevelConfigListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "tc/updateConfigurationFromNc", method = RequestMethod.PUT)
    public TraceableConfigurationUpdateLowerLevelResponseDTO updateConfigurationFromNc(@RequestBody UpdateTraceableConfigurationFromNcRequestDTO request) {
        TraceableConfigurationUpdateLowerLevelResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = traceableConfigurationListService.updateConfigurationFromNc(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TraceableConfigurationUpdateLowerLevelResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
}
