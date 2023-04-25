// LINT_TAG 8D8BC2D72B3A9D982D057479B6B3F767C9399C09FC619D2822FCC840172E1BE4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.domain.ActionItemHistoryRequestDTO;
import com.tiptech.tipqadatamodel.domain.ActionItemHistoryResponseDTO;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.dto.ActionItemSaveUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.ActionItemSaveUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.AssignedSerialNumberForWorkOrderResponseDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.ExternalClockDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.ExternalClockDataResponseDTO;
import com.tiptech.tipqadatamodel.dto.ExternalClockedInDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetAllOpenGroupsResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetCustomElementsFromBothOpAndSpecInstResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetOpStepsInfoListForGroupCreationRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetOpStepsInfoListForGroupCreationResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetSfeBatchRecordsResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetSfeMultipleOperarionClockWarningDataResponseDTO;
import com.tiptech.tipqadatamodel.dto.MatAllocCureValidationForWoResponseDTO;
import com.tiptech.tipqadatamodel.dto.OpenWOWaitingOperationRoutingRecordAndRouteCodeTemplateRequestDTO;
import com.tiptech.tipqadatamodel.dto.OpenWOWithWaitingOperationRoutingRecordsUpdateDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.ReverseOpStatusResponseDTO;
import com.tiptech.tipqadatamodel.dto.RouteCodeTemplateListUpdateDTO;
import com.tiptech.tipqadatamodel.dto.SFEClockOnValidationsRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEClockRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEClockResponseDTO;
import com.tiptech.tipqadatamodel.dto.SFEClockStateForMultipleStepRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEInstructionDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFELowerLevelTransactMaterialGridDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFELowerLevelTransactMaterialGridDataResponseDTO;
import com.tiptech.tipqadatamodel.dto.SFEOperationNotesRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEOperationNotesResponseDTO;
import com.tiptech.tipqadatamodel.dto.SFEToolUsageDTO;
import com.tiptech.tipqadatamodel.dto.SFEToolUsageRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEToolUsageResponseDTO;
import com.tiptech.tipqadatamodel.dto.SFEToolUsageSaveResponseDTO;
import com.tiptech.tipqadatamodel.dto.SFEUpdateOperationNotesRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEWitnessTransSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveClockOffRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveDataClockOnClockOffRequestDTO;
import com.tiptech.tipqadatamodel.dto.SerialNumberByStepRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveMultipleDataClockOnClockOffRequestDTO;
import com.tiptech.tipqadatamodel.dto.SfeProductIdentRequestDTO;
import com.tiptech.tipqadatamodel.dto.SnTransHistReponseDTO;
import com.tiptech.tipqadatamodel.dto.SnTransactionsRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMAllocationStatusListResponseDTO;
import com.tiptech.tipqadatamodel.dto.UpdateGWorkOrdersPickListRequestDTO;
import com.tiptech.tipqadatamodel.dto.UpdateLotTransactionRecordRequestDTO;
import com.tiptech.tipqadatamodel.dto.UpdateSnTransactionRecordRequestDTO;
import com.tiptech.tipqadatamodel.dto.UpdateWorkOrderOperationStepsRequestDTO;
import com.tiptech.tipqadatamodel.dto.WoOpStepResultDTO;
import com.tiptech.tipqadatamodel.dto.WorkInstructionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationsListResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderResponseDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqadatamodel.dto.sfePwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.snSetupResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.BatchInformationForWorkOrdersRequestDTO;
import com.tiptech.tipqaservices.dto.CommonBooleanResponseDTO;
import com.tiptech.tipqaservices.dto.DataSegmentExportListResponseDTO;
import com.tiptech.tipqaservices.dto.DataSegmentOverrideRequestDTO;
import com.tiptech.tipqaservices.dto.DataSegmentOverrideResponseDTO;
import com.tiptech.tipqaservices.dto.GetGSerialAssignRecordsRequestDTO;
import com.tiptech.tipqaservices.dto.GetGroupManagementWoListRequestDTO;
import com.tiptech.tipqaservices.dto.GetGroupManagementWoListResponseDTO;
import com.tiptech.tipqaservices.dto.GetOpenWorkOrdersResponseDTO;
import com.tiptech.tipqaservices.dto.GetOperationRecordResponseDTO;
import com.tiptech.tipqaservices.dto.GetRouteOperationStepsForMassUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.GetRouteOperationStepsForMassUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.GetSfeBatchRecordsByPksResponseDTO;
import com.tiptech.tipqaservices.dto.GetSfeBatchRecordsRequestDTO;
import com.tiptech.tipqaservices.dto.GetSfeBatchesByPksRequestDTO;
import com.tiptech.tipqaservices.dto.GetWorkOrderOperationStepsForMassUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.GetWorkOrderOperationStepsForMassUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.MassUpdateRoutingWorkOrderRequestDTO;
import com.tiptech.tipqaservices.dto.MassUpdateWorkInstructionRouteCodeRequestDTO;
import com.tiptech.tipqaservices.dto.MassUpdateWorkInstructionWorkOrderRequestDTO;
import com.tiptech.tipqaservices.dto.MinStepSnRequestDTO;
import com.tiptech.tipqaservices.dto.MinStepSnResponseDTO;
import com.tiptech.tipqaservices.dto.OutboundRecordCreationNonTcmReqDTO;
import com.tiptech.tipqaservices.dto.RecordAssetNumberValidationRequestDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.RouteCodeTemplateAndOpenWOWaitingOperationRoutingRecordListResponseDTO;
import com.tiptech.tipqaservices.dto.SFEClockDTO;
import com.tiptech.tipqaservices.dto.SFEClockOnValidationsResponseDTO;
import com.tiptech.tipqaservices.dto.SFEClockStateForMultipleStepResponseDTO;
import com.tiptech.tipqaservices.dto.SFEClockedInForWOStepRequestDTO;
import com.tiptech.tipqaservices.dto.SFEFindWorkOrderRequestDTO;
import com.tiptech.tipqaservices.dto.SFEInstructionDataResponseDTO;
import com.tiptech.tipqaservices.dto.SFETraceabilityValidationRequestDTO;
import com.tiptech.tipqaservices.dto.SFETraceabilityValidationResponseDTO;
import com.tiptech.tipqaservices.dto.SFETraceableItemListResponseDTO;
import com.tiptech.tipqaservices.dto.SFEWitnessTransRequestDTO;
import com.tiptech.tipqaservices.dto.SFEWitnessTransResponseDTO;
import com.tiptech.tipqaservices.dto.SFEWorkOrderListResponseDTO;
import com.tiptech.tipqaservices.dto.SaveSfeGroupNotesRequestDTO;
import com.tiptech.tipqaservices.dto.SerialAssignGetRequestDTO;
import com.tiptech.tipqaservices.dto.SerialAssignGetResponseDTO;
import com.tiptech.tipqaservices.dto.SerialAssignRequestDTO;
import com.tiptech.tipqaservices.dto.SerialAssignResponseDTO;
import com.tiptech.tipqaservices.dto.SerialListResponseDTO;
import com.tiptech.tipqaservices.dto.SfeBatchLockRequestDTO;
import com.tiptech.tipqaservices.dto.SfeClockOnOffResponseDTO;
import com.tiptech.tipqaservices.dto.SfeInstructinoDataForGroupManagementResponseDTO;
import com.tiptech.tipqaservices.dto.SfeInstructionDataForGroupManagementRequestDTO;
import com.tiptech.tipqaservices.dto.SfeMultipleClockOnOffResponseDTO;
import com.tiptech.tipqaservices.dto.SfeSetWorkingQuantityRequestDTO;
import com.tiptech.tipqaservices.dto.SfeSetWorkingQuantityResponseDTO;
import com.tiptech.tipqaservices.dto.SfeWorkOrderGroupDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.SfeWorkOrderGroupsCreateRequestDTO;
import com.tiptech.tipqaservices.dto.SfeWorkOrderGroupsCreateResponseDTO;
import com.tiptech.tipqaservices.dto.SnTransactionsResponseDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.dto.SupervisorAuthenticateRequestDTO;
import com.tiptech.tipqaservices.dto.SupervisorAuthenticateResponseDTO;
import com.tiptech.tipqaservices.dto.TimeLapseOperationDataForAllBatchesResponseDTO;
import com.tiptech.tipqaservices.dto.TimeLapseOperationDataRequestDTO;
import com.tiptech.tipqaservices.dto.TimeLapseWarningDataRequestDTO;
import com.tiptech.tipqaservices.dto.TimeLapseWarningDataResponseDTO;
import com.tiptech.tipqaservices.dto.ValidateAllRecordAssetElementDataRequestDTO;
import com.tiptech.tipqaservices.dto.WitnessCompletionResponseDTO;
import com.tiptech.tipqaservices.dto.WoOperationStepCompletionQtyUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.WoOperationStepCompletionQtyUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.WoOperationStepUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.WorkInstructionListResponseDTO;
import com.tiptech.tipqaservices.dto.WorkOrderSnOperationsListRequestDTO;
import com.tiptech.tipqaservices.dto.WorkOrderSnOperationsListResponseDTO;
import com.tiptech.tipqaservices.dto.WorkOrderUpdateNotificationDTO;
import com.tiptech.tipqaservices.dto.WorkinstructionListForWorkOrderRequestDTO;
import com.tiptech.tipqaservices.service.RecordLockingService;
import com.tiptech.tipqaservices.service.ShopFloorService;
import com.tiptech.tipqaservices.service.UserInfo;
import com.tiptech.tipqaweb.service.PushNotificationService;
import org.apache.commons.lang.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import javax.servlet.http.HttpServletRequest;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

import static org.springframework.http.MediaType.APPLICATION_FORM_URLENCODED_VALUE;

/**
 *
 * @author Paul
 */
@RestController(value = "ShopFloorController")
public class ShopFloorController {

    final static Logger logger = LogManager.getLogger(ShopFloorController.class);

    @Autowired
    private ShopFloorService shopFloorService;

    @Autowired
    private PushNotificationService pushNotificationService;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private RecordLockingService recordLockingService;

    @RequestMapping(value = "sf/getWorkOrderList", method = RequestMethod.PUT)
    public SFEWorkOrderListResponseDTO getWorkOrderList(@RequestBody QueryRequestDTO req) {
        SFEWorkOrderListResponseDTO response;
        try {
            response = shopFloorService.getWorkOrderList(req);
        } catch (Throwable e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new SFEWorkOrderListResponseDTO();
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "sf/getTraceableItemList", method = RequestMethod.PUT)
    public SFETraceableItemListResponseDTO getTraceableItemList(@RequestBody QueryRequestDTO req) {
        SFETraceableItemListResponseDTO response;
        try {
            response = shopFloorService.getTraceableItemList(req);
        } catch (Throwable e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new SFETraceableItemListResponseDTO();
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "sf/supervisorValidate", method = RequestMethod.PUT)
    public SupervisorAuthenticateResponseDTO supervisorValidation(@RequestBody SupervisorAuthenticateRequestDTO req) {
        SupervisorAuthenticateResponseDTO response = null;
        try {
            response = shopFloorService.validateSupervisor(req);
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new SupervisorAuthenticateResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sf/supervisorValidateForSamlUsers", method = RequestMethod.PUT)
    public SupervisorAuthenticateResponseDTO supervisorValidationForSamlUsers(@RequestBody SupervisorAuthenticateRequestDTO req) {
        SupervisorAuthenticateResponseDTO response = null;
        try {
            response = shopFloorService.validateSupervisorForSamlUsers(req);
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new SupervisorAuthenticateResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "sfe/loginValidate", method = RequestMethod.PUT)
    public SupervisorAuthenticateResponseDTO loginValidation(@RequestBody SupervisorAuthenticateRequestDTO req) {
        SupervisorAuthenticateResponseDTO response = null;
        try {
            response = shopFloorService.loginValidate(req);
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new SupervisorAuthenticateResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sf/getAssignedSerialNumbersForWO", method = RequestMethod.PUT)
    public @ResponseBody
    AssignedSerialNumberForWorkOrderResponseDTO getAssignedSerialNumbersForWorkOrder(@RequestBody SerialNumberByStepRequestDTO req) {
        AssignedSerialNumberForWorkOrderResponseDTO response = null;
        try {
            response = shopFloorService.getAssignedSerialNumberForWOByStep(req);
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new AssignedSerialNumberForWorkOrderResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sf/assignSerialNumbersToWO", method = RequestMethod.PUT)
    public @ResponseBody
    AssignedSerialNumberForWorkOrderResponseDTO assignSerialNumbersToWO(@RequestBody SerialAssignRequestDTO request) {
        AssignedSerialNumberForWorkOrderResponseDTO response = new AssignedSerialNumberForWorkOrderResponseDTO();
        try {
            if (request != null && request.validate()) {
                response = shopFloorService.assignSerialNumbersToWO(request);
            }
        } catch (Exception e) {
            System.out.println(request.toString());
            logger.error(e.getMessage(), e);
            response = new AssignedSerialNumberForWorkOrderResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sf/autoGenerateSerialNumbers", method = RequestMethod.PUT)
    public @ResponseBody
    SerialAssignResponseDTO autoGenerateSerialNumbers(@RequestBody SerialAssignRequestDTO request) {
        SerialAssignResponseDTO response = new SerialAssignResponseDTO();
        try {
            if (request != null && request.validate()) {
                response = shopFloorService.autoGenerateSerialNumbers(request);
            }
        } catch (Exception e) {
            System.out.println(request.toString());
            logger.error(e.getMessage(), e);
            response = new SerialAssignResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "sf/autoAssignCustSerialNumbers", method = RequestMethod.PUT)
    public @ResponseBody
    AssignedSerialNumberForWorkOrderResponseDTO autoAssignCustSerialNumbers(@RequestBody SerialAssignRequestDTO request) {
        AssignedSerialNumberForWorkOrderResponseDTO response = new AssignedSerialNumberForWorkOrderResponseDTO();
        try {
            if (request != null && request.validate()) {
                boolean success = shopFloorService.autoAssignCustSerialNumbers(request);
                if (success == true) {
                    WorkOrderRequestDTO req = new WorkOrderRequestDTO();
                    req.setWorkOrder(request.getWorkOrder());
                    req.setBusinessUnit(request.getBusinessUnit());
                    response = shopFloorService.getAssignedSerialNumberForWO(req);
                } else {
                    
                }
            }
        } catch (Exception e) {
            System.out.println(request.toString());
            logger.error(e.getMessage(), e);
            response = new AssignedSerialNumberForWorkOrderResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sf/reassignSerialNumbersToWO", method = RequestMethod.PUT)
    public @ResponseBody
    AssignedSerialNumberForWorkOrderResponseDTO reassignSerialNumbersToWO(@RequestBody SerialAssignRequestDTO request) {
        AssignedSerialNumberForWorkOrderResponseDTO response = new AssignedSerialNumberForWorkOrderResponseDTO();
        try {
            if (request != null && request.validate()) {
                response = shopFloorService.reassignSerialNumbersToWO(request);
            }
        } catch (Exception e) {
            System.out.println(request.toString());
            logger.error(e.getMessage(), e);
            response = new AssignedSerialNumberForWorkOrderResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sf/unassignSerialNumbersFromWO", method = RequestMethod.PUT)
    public AssignedSerialNumberForWorkOrderResponseDTO unassignSerialNumbersFromWO(@RequestBody SerialAssignRequestDTO request) {
        AssignedSerialNumberForWorkOrderResponseDTO response = new AssignedSerialNumberForWorkOrderResponseDTO();
        try {
            if (request != null && request.validate()) {
                response = shopFloorService.unassignSerialNumbersFromWO(request);
            }
        } catch (Exception e) {
            System.out.println(request.toString());
            logger.error(e.getMessage(), e);
            response = new AssignedSerialNumberForWorkOrderResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sf/getGSerialAssignRecord", method = RequestMethod.PUT)
    public SerialAssignGetResponseDTO getGSerialAssignRecord(@RequestBody SerialAssignGetRequestDTO request) {
        SerialAssignGetResponseDTO response = new SerialAssignGetResponseDTO();
        try {
            if (request != null && request.validate()) {
                response = shopFloorService.getGSerialAssignRecord(request);
            }
        } catch (Exception e) {
            System.out.println(request.toString());
            logger.error(e.getMessage(), e);
            response = new SerialAssignGetResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sf/getClockedTime", method = RequestMethod.PUT)
    public @ResponseBody
    SFEClockResponseDTO getViewTimeList(@RequestBody SFEClockRequestDTO req) {
        SFEClockResponseDTO response = null;
        try {
            response = shopFloorService.getViewTime(req);
        } catch (Exception e) {
            response = new SFEClockResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }

    // TODO this will eventually have to deal with multiple clocked on records
    @RequestMapping(value = "sf/getClockState", method = RequestMethod.PUT)
    public @ResponseBody
    SFEClockDTO getClockState(@RequestBody SFEClockRequestDTO req) {
        SFEClockDTO response = null;
        try {
            response = shopFloorService.getClockState(req);
        } catch (Exception e) {
            response = new SFEClockDTO();
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }

    @RequestMapping(value = "sf/saveClockOnClockOffRecord", method = RequestMethod.PUT)
    public @ResponseBody
    SfeClockOnOffResponseDTO saveClockOnClockOffRecord(@RequestBody SaveDataClockOnClockOffRequestDTO req, HttpServletRequest request) {
        SfeClockOnOffResponseDTO response = null;
        String machineName = request.getRemoteHost();
        try {
            if (req.validate()) {
                req.getSfeClock().setClockFromMachine(machineName);
                response = shopFloorService.saveDataWhenClockOnClockOffRecord(req);
            }
        } catch (Exception e) {
            response = new SfeClockOnOffResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage("Unexpected exception: " + e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sf/saveMultipleClockOnClockOffRecord", method = RequestMethod.PUT)
    public @ResponseBody
    SfeMultipleClockOnOffResponseDTO saveMultipleClockOnClockOffRecord(@RequestBody SaveMultipleDataClockOnClockOffRequestDTO req) {
        SfeMultipleClockOnOffResponseDTO response = null;
        try {
            response = shopFloorService.saveDataWhenMultipleClockOnClockOffRecord(req);
        } catch (Exception e) {
            response = new SfeMultipleClockOnOffResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage("Unexpected exception: " + e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sf/saveMultiClockOffRecords", method = RequestMethod.PUT)
    public @ResponseBody
    SfeClockOnOffResponseDTO saveMultiClockOffRecords(@RequestBody SaveClockOffRequestDTO req) {
        SfeClockOnOffResponseDTO response = null;
        try {
            response = shopFloorService.saveMultiClockOffRecords(req);
        } catch (Exception e) {
            response = new SfeClockOnOffResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage("Unexpected exception: " + e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sf/startWorkOrderOperation", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO startWorkOrderOperation(@RequestBody UpdateWorkOrderOperationStepsRequestDTO req) {
        BaseDTO response = null;
        try {
            shopFloorService.startWorkOrderOperation(req);
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }

    @RequestMapping(value = "sf/pwAdmin", method = RequestMethod.PUT)
    public sfePwAdminResponseDTO getPwAdmin(@RequestBody pwAdminRequestDTO req) {
        sfePwAdminResponseDTO response = null;
        try {
            response = shopFloorService.getPwAdmin(req);
        } catch (Exception e) {
            response = new sfePwAdminResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }

    @RequestMapping(value = "sf/snSetup", method = RequestMethod.PUT)
    public snSetupResponseDTO getSnSetup() {
        snSetupResponseDTO response = null;
        try {
            response = shopFloorService.getSnSetup();
        } catch (Exception e) {
            response = new snSetupResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }

    @RequestMapping(value = "sf/getInstructionData", method = RequestMethod.PUT)
    public SFEInstructionDataResponseDTO getInstructionData(@RequestBody SFEInstructionDataRequestDTO req) {
        SFEInstructionDataResponseDTO response = new SFEInstructionDataResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = shopFloorService.getInstructionData(req, null);
                response.setInstructionsList(new ArrayList<>());
            }
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new SFEInstructionDataResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "sf/getInstructionDataForGroupManagement", method = RequestMethod.PUT)
    public SfeInstructinoDataForGroupManagementResponseDTO getInstructionDataForGroupManagement(@RequestBody SfeInstructionDataForGroupManagementRequestDTO req) {
        SfeInstructinoDataForGroupManagementResponseDTO response = new SfeInstructinoDataForGroupManagementResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = shopFloorService.getInstructionDataForGroupManagement(req);
            }
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new SfeInstructinoDataForGroupManagementResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "sf/checkEligibilityToShowRevisionChangeWarning", method = RequestMethod.PUT)
    public CommonBooleanResponseDTO checkEligibilityToShowRevisionChangeWarning(@RequestBody SFEInstructionDataRequestDTO req) {
        CommonBooleanResponseDTO response = new CommonBooleanResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = shopFloorService.checkEligibilityToShowRevisionChangeWarning(req);
            }
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new CommonBooleanResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "sf/saveRevisionWarningAcknowledgment", method = RequestMethod.PUT)
    public CommonBooleanResponseDTO saveRevisionWarningAcknowledgment(@RequestBody SFEInstructionDataRequestDTO req) {
        CommonBooleanResponseDTO response = new CommonBooleanResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = shopFloorService.saveRevisionWarningAcknowledgment(req);
            }
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new CommonBooleanResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "sf/findWorkOrderList", method = RequestMethod.PUT)
    public SFEWorkOrderListResponseDTO findWorkOrderList(@RequestBody SFEFindWorkOrderRequestDTO req) {
        SFEWorkOrderListResponseDTO response;

        try {
            response = shopFloorService.findWorkOrderList(req);
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new SFEWorkOrderListResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "sf/getOperationNotes", method = RequestMethod.PUT)
    public SFEOperationNotesResponseDTO getOperationNotes(@RequestBody SFEOperationNotesRequestDTO req) {
        SFEOperationNotesResponseDTO response = new SFEOperationNotesResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = shopFloorService.getOperationNotes(req);
            }
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new SFEOperationNotesResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }

        return response;
    }

    @RequestMapping(value = "sf/getMinStepSn", method = RequestMethod.PUT)
    public MinStepSnResponseDTO getMinStepSn(@RequestBody MinStepSnRequestDTO req) {
        MinStepSnResponseDTO response = new MinStepSnResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = shopFloorService.getMinStepSn(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new MinStepSnResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "sf/getWorkOrderOperationStep", method = RequestMethod.PUT)
    public GWorkOrderOperationSteps getWorkOrderOperationStep(@RequestBody MinStepSnRequestDTO req) {
        GWorkOrderOperationSteps response = new GWorkOrderOperationSteps();
        try {
            if (req != null && req.validate()) {
                response = shopFloorService.getWorkOrderOperationStep(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GWorkOrderOperationSteps();
        }
        return response;
    }

    @RequestMapping(value = "sf/getNoncompleteSnOperations")
    public WorkOrderSnOperationsListResponseDTO getNoncompleteSnOperations(@RequestBody WorkOrderSnOperationsListRequestDTO req) {
        WorkOrderSnOperationsListResponseDTO response = new WorkOrderSnOperationsListResponseDTO();
        try {
            response = shopFloorService.getOpenSnOperations(req);
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new WorkOrderSnOperationsListResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sf/updateOperationNotes", method = RequestMethod.PUT)
    public SFEOperationNotesResponseDTO updateOperationNotes(@RequestBody SFEUpdateOperationNotesRequestDTO req) {
        SFEOperationNotesResponseDTO response = new SFEOperationNotesResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = shopFloorService.updateOperationNotes(req);
            }
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new SFEOperationNotesResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }

        return response;
    }

    @RequestMapping(value = "sf/woOperationStepCompletionQtyUpdate", method = RequestMethod.PUT)
    public WoOperationStepCompletionQtyUpdateResponseDTO updateWoOperationStepBasedOnCompletionQty(@RequestBody WoOperationStepCompletionQtyUpdateRequestDTO req) {
        WoOperationStepCompletionQtyUpdateResponseDTO response = new WoOperationStepCompletionQtyUpdateResponseDTO();
        try {
            response = shopFloorService.updateWoOperationStepBasedOnCompletionQty(req);
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error("Request Object Causing Error: " + req.toString());
            logger.error(e.getMessage(), e);
            response = new WoOperationStepCompletionQtyUpdateResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sf/completeWorkOrderAfterCompeteAllWoSteps", method = RequestMethod.PUT)
    public WoOperationStepCompletionQtyUpdateResponseDTO completeWorkOrderAfterCompeteAllWoSteps(@RequestBody WoOperationStepCompletionQtyUpdateRequestDTO req) {
        WoOperationStepCompletionQtyUpdateResponseDTO response = new WoOperationStepCompletionQtyUpdateResponseDTO();
        try {
            response = shopFloorService.performCompletionWorkOrderUpdates(req);
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new WoOperationStepCompletionQtyUpdateResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sf/changeWorkOrderStatusToWIPIfRel", method = RequestMethod.PUT)
    public BaseDTO changeWorkOrderStatusToWIPIfRel(@RequestBody GetWorkOrderOperationStepsForMassUpdateRequestDTO req) {
        BaseDTO response = new BaseDTO();
        try {
            response = shopFloorService.changeWorkOrderStatusToWIPIfRel(req);
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sf/shopRecordTools", method = RequestMethod.PUT)
    public SFEToolUsageResponseDTO getShopRecordTools(@RequestBody SFEToolUsageRequestDTO req) {
        SFEToolUsageResponseDTO response = new SFEToolUsageResponseDTO();
        try {
            if (req != null) {
                response = shopFloorService.getSFEToolUsage(req);
            }
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new SFEToolUsageResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }

        return response;
    }

    @RequestMapping(value = "sf/saveTool", method = RequestMethod.PUT)
    public SFEToolUsageSaveResponseDTO sfeSaveTool(@RequestBody SFEToolUsageDTO req) {
        SFEToolUsageSaveResponseDTO resp = null;
        try {
            if (req != null && req.validate()) {
                resp = shopFloorService.saveTool(req);
            }
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            resp = new SFEToolUsageSaveResponseDTO();
            resp.setMessage("Service failed due to unexpected exception." + th.getMessage());
            resp.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return resp;
    }

    @RequestMapping(value = "sf/deleteTool", method = RequestMethod.PUT)
    public BaseDTO sfeDeleteTool(@RequestBody SFEToolUsageDTO req) {
        BaseDTO resp = null;
        try {
            if (req.validate()) {
                shopFloorService.deleteTool(req);
            }
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            resp = new BaseDTO();
            resp.setMessage("Service failed due to unexpected exception." + th.getMessage());
            resp.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return resp;
    }

    @RequestMapping(value = "sf/getRouteCodeRemplateAndOpenWOWaitingOperationRouting", method = RequestMethod.PUT)
    public RouteCodeTemplateAndOpenWOWaitingOperationRoutingRecordListResponseDTO getRouteCodeAndOpenWOWithWaitingRoutingRecords(@RequestBody OpenWOWaitingOperationRoutingRecordAndRouteCodeTemplateRequestDTO req) {
        RouteCodeTemplateAndOpenWOWaitingOperationRoutingRecordListResponseDTO resp = null;
        try {
            resp = shopFloorService.getRouteCodeAndOpenWOWithWaitingRoutingRecords(req);
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            resp = new RouteCodeTemplateAndOpenWOWaitingOperationRoutingRecordListResponseDTO();
            resp.setMessage("Service failed due to unexpected exception." + th.getMessage());
            resp.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return resp;
    }

    @RequestMapping(value = "sf/updateRouteCodeTemplateList", method = RequestMethod.PUT)
    public RouteCodeTemplateListUpdateDTO updateRouteCodeTemplateList(@RequestBody RouteCodeTemplateListUpdateDTO req) {
        RouteCodeTemplateListUpdateDTO resp = null;
        try {
            resp = shopFloorService.updateRouteCodeTemplateList(req);
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            resp = new RouteCodeTemplateListUpdateDTO();
            resp.setMessage("Service failed due to unexpected exception." + th.getMessage());
            resp.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return resp;
    }

    @RequestMapping(value = "sf/updateOpenWOWithOperationRoutingRecords", method = RequestMethod.PUT)
    public OpenWOWithWaitingOperationRoutingRecordsUpdateDTO updateOpenWOWithOperationRoutingRecords(@RequestBody OpenWOWithWaitingOperationRoutingRecordsUpdateDTO req) {
        OpenWOWithWaitingOperationRoutingRecordsUpdateDTO resp = null;
        try {
            resp = shopFloorService.updateOpenWOWithWaitingOperationRoutingRecords(req);
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            resp = new OpenWOWithWaitingOperationRoutingRecordsUpdateDTO();
            resp.setMessage("Service failed due to unexpected exception." + th.getMessage());
            resp.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return resp;
    }

    @RequestMapping(value = "sf/getTransactionsHistory", method = RequestMethod.PUT)
    public SnTransactionsResponseDTO getTransactionsHistory(@RequestBody SnTransactionsRequestDTO req) {
        SnTransactionsResponseDTO resp = null;
        try {
            if (req.validate()) {
                resp = shopFloorService.getTransactionsHistory(req);
            }
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            resp = new SnTransactionsResponseDTO();
            resp.setMessage("Service failed due to unexpected exception." + th.getMessage());
            resp.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return resp;
    }

    @RequestMapping(value = "sf/clockOnValidation", method = RequestMethod.PUT)
    public SFEClockOnValidationsResponseDTO clockOnValidation(@RequestBody SFEClockOnValidationsRequestDTO req) {
        SFEClockOnValidationsResponseDTO resp = null;
        try {
            if (req.validate()) {
                resp = shopFloorService.clockOnValidation(req);
            }
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            resp = new SFEClockOnValidationsResponseDTO();
            resp.setMessage("Service failed due to unexpected exception." + th.getMessage());
            resp.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return resp;
    }

    @RequestMapping(value = "sf/witnessTransList", method = RequestMethod.PUT)
    public SFEWitnessTransResponseDTO getWitnessSerialNumberTransList(@RequestBody SFEWitnessTransRequestDTO req) {
        SFEWitnessTransResponseDTO response = null;
        try {
            response = shopFloorService.getWitnessOpTransListForWitness(req);
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            response = new SFEWitnessTransResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + th.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "sf/getOpWitnessTransListWithLoginIdDetails", method = RequestMethod.PUT)
    public SFEWitnessTransResponseDTO getActiveWitnessTransListWithLoginIdDetails(@RequestBody SFEWitnessTransRequestDTO req) {
        SFEWitnessTransResponseDTO response = null;
        try {
            response = shopFloorService.getWitnessOpTransListForWitnessWithLoginIdDetails(req);
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            response = new SFEWitnessTransResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + th.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "sf/getOpWitnessTransList", method = RequestMethod.PUT)
    public SFEWitnessTransResponseDTO getActiveWitnessTransList(@RequestBody SFEWitnessTransRequestDTO req) {
        SFEWitnessTransResponseDTO response = null;
        try {
            response = shopFloorService.getActiveSfeOpWitnessTrans(req);
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            response = new SFEWitnessTransResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + th.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "sf/OperationNotWitnessedAssignedSNList", method = RequestMethod.PUT)//
    public SerialListResponseDTO getNotWitnessedAssignedSNForOperation(@RequestBody SFEWitnessTransRequestDTO req) {
        SerialListResponseDTO response = new SerialListResponseDTO();
        try {
            response = shopFloorService.getNotWitnessedAssignedSNForOperation(req);
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            response = new SerialListResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + th.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "sf/OperationNotWitnessedSNList", method = RequestMethod.PUT)
    public SerialListResponseDTO getNotWitnessedSNForOperation(@RequestBody SFEWitnessTransRequestDTO req) {
        SerialListResponseDTO response = new SerialListResponseDTO();
        try {
            response = shopFloorService.getNotWitnessedSNForOperation(req);
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            response = new SerialListResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + th.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "sf/saveWitnessTrans", method = RequestMethod.PUT)
    public WitnessCompletionResponseDTO saveSfeWitnessTrans(@RequestBody SFEWitnessTransSaveRequestDTO req) {
        WitnessCompletionResponseDTO response = new WitnessCompletionResponseDTO();
        try {
            response = shopFloorService.saveSfeWitnessTrans(req);
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            response = new WitnessCompletionResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + th.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "sf/checkOpWitnessedComplete", method = RequestMethod.PUT)
    public SuccessDTO checkWitnessQuantityComplete(@RequestBody SFEWitnessTransRequestDTO req) {
        SuccessDTO response = new SuccessDTO();
        try {
            response = shopFloorService.checkOpWitnessedComplete(req);
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            response = new SuccessDTO();
            response.setMessage("Service failed due to unexpected exception." + th.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/getWorkInstructionList", method = RequestMethod.PUT)
    public WorkInstructionListResponseDTO getWorkInstructionList(@RequestBody WorkInstructionListRequestDTO req) {
        WorkInstructionListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = shopFloorService.getWorkInstructionList(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new WorkInstructionListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/getOpenWorkOrdersForWorkInstructionMassUpdate", method = RequestMethod.PUT)
    public GetOpenWorkOrdersResponseDTO getOpenWorkOrdersForWorkInstructionMassUpdate(@RequestBody GetWorkOrderOperationStepsForMassUpdateRequestDTO req) {
        GetOpenWorkOrdersResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = shopFloorService.getOpenWorkOrdersForWorkInstructionMassUpdate(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetOpenWorkOrdersResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/getOpenWorkOrdersForRoutingScreenMassUpdate", method = RequestMethod.PUT)
    public GetOpenWorkOrdersResponseDTO getOpenWorkOrdersForRoutingScreenMassUpdate(@RequestBody GetRouteOperationStepsForMassUpdateRequestDTO req) {
        GetOpenWorkOrdersResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = shopFloorService.getOpenWorkOrdersForRoutingScreenMassUpdate(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetOpenWorkOrdersResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/getWoOpStepRelForWorkInstrcutionMassUpdate", method = RequestMethod.PUT)
    public GetWorkOrderOperationStepsForMassUpdateResponseDTO getWoOpStepRelForWorkInstrcutionMassUpdate(@RequestBody GetWorkOrderOperationStepsForMassUpdateRequestDTO req) {
        GetWorkOrderOperationStepsForMassUpdateResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = shopFloorService.getWoOpStepRelForWorkInstrcutionMassUpdate(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetWorkOrderOperationStepsForMassUpdateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/getSnTransHistForWoStep", method = RequestMethod.PUT)
    public SnTransHistReponseDTO getSnTransHistForWoStep(@RequestBody GetGSerialAssignRecordsRequestDTO req) {
        SnTransHistReponseDTO response = null;
        try {
            if (req != null) {
                response = shopFloorService.getSnTransHistForWoStep(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SnTransHistReponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/getRouteOpStepRelForWorkInstrcutionMassUpdate", method = RequestMethod.PUT)
    public GetRouteOperationStepsForMassUpdateResponseDTO getRouteOpStepRelForWorkInstrcutionMassUpdate(@RequestBody GetRouteOperationStepsForMassUpdateRequestDTO req) {
        GetRouteOperationStepsForMassUpdateResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = shopFloorService.getRouteOpStepRelForWorkInstrcutionMassUpdate(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetRouteOperationStepsForMassUpdateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/massUpdateWorkInstructionForRouteCode", method = RequestMethod.PUT)
    public BaseDTO massUpdateWorkInstructionForRouteCode(@RequestBody MassUpdateWorkInstructionRouteCodeRequestDTO req) {
        BaseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = shopFloorService.massUpdateWorkInstructionForRouteCode(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/massUpdateWorkInstructionForWorkOrder", method = RequestMethod.PUT)
    public WorkOrderResponseDTO massUpdateWorkInstructionForWorkOrder(@RequestBody MassUpdateWorkInstructionWorkOrderRequestDTO req) {
        WorkOrderResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = shopFloorService.massUpdateWorkInstructionForWorkOrder(req);
                boolean updatingChangeEventParentWorkOrder = req.getChangeEventParentWorkOrder() != null && !req.getChangeEventParentWorkOrder().isEmpty();
                List<GWorkOrders> requestWorkOrderList = req.getWorkOrderList();
                String step = req.getSpecificInstruction() != null ? req.getSpecificInstruction().getStepOrder().toString(): "";
                for (GWorkOrders r : requestWorkOrderList) {
                    final String businessUnit = r.getBusinessUnit();
                    WorkOrderUpdateNotificationDTO payload =
                            new WorkOrderUpdateNotificationDTO();
                    payload.setWorkOrderInfo(r);
                    if (!updatingChangeEventParentWorkOrder) {
                        payload.setForWOInst(true);
                        payload.setOperationStep(step);
                    } else if ("NEW".equals(r.getPlanApprovalStatus())) {
                        payload.setForApprStatus(false);
                        payload.setFromChangeEvent(true);
                        payload.setRoutingRev(r.getRouteRev());
                        payload.setWorkOrderRevision(r.getWorkOrderRevision());
                        payload.setChangeEventNum(r.getChangeEventNum());
                        payload.setHoldStepOrder(r.getHoldStepOrder());
                        payload.setHoldStepOrderSub(r.getHoldStepOrderSub());
                    } else if ("APPROVED".equals(r.getPlanApprovalStatus())) {
                        payload.setForApprStatus(true);
                        payload.setFromChangeEvent(false);
                        payload.setRoutingRev(r.getRouteRev());
                        payload.setWorkOrderRevision(r.getWorkOrderRevision());
                        payload.setHoldStepOrder(r.getHoldStepOrder());
                        payload.setHoldStepOrderSub(r.getHoldStepOrderSub());
                    }
                    payload.setAuthorInfo(userInfo);
                    pushNotificationService.publish(businessUnit, payload);
                }
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new WorkOrderResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/massUpdateRoutingForWorkOrder", method = RequestMethod.PUT)
    public GetWorkOrderOperationStepsForMassUpdateResponseDTO massUpdateRoutingForWorkOrder(@RequestBody MassUpdateRoutingWorkOrderRequestDTO req) {
        GetWorkOrderOperationStepsForMassUpdateResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = shopFloorService.massUpdateRoutingForWorkOrder(req);
                List<WoOpStepResultDTO> stepList = response.getWorkOrderOperationStepList();
                stepList.sort((WoOpStepResultDTO a, WoOpStepResultDTO b) -> a.getWorkOrder() != null ? a.getWorkOrder().compareTo(b.getWorkOrder()): -1);
                for (int i=0; i<stepList.size(); i++) {
                    WoOpStepResultDTO step = stepList.get(i);
                    List<Long> steps = new ArrayList<>();
                    for(int j=i;j<=stepList.size(); j++) {
                        if(stepList.size() == j) {
                            i=j;
                            break;
                        }
                        if(stepList.get(j).getWorkOrder() == null ? step.getWorkOrder() == null : stepList.get(j).getWorkOrder().equals(step.getWorkOrder())) {
                            steps.add(stepList.get(j).getStepOrder());
                        } else {
                            i=j-1;
                            break;
                        }
                    }
                    final String businessUnit = userInfo.getBusinessUnit();
                    WorkOrderUpdateNotificationDTO payload = 
                            new WorkOrderUpdateNotificationDTO();
                    payload.setWorkOrder(step.getWorkOrder());
                    payload.setRoutingRev(step.getRouteRev());
                    payload.setBusinessUnit(businessUnit);
                    payload.setForWOInst(false);
                    payload.setAuthorInfo(userInfo);
                    payload.setOperationStep(steps
                            .stream()
                            .map(n -> n.toString())
                            .collect(Collectors.joining(", "))
                    );
                    pushNotificationService.publish(businessUnit, payload);
                }
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetWorkOrderOperationStepsForMassUpdateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "sfe/getTraceabilityValidationResult", method = RequestMethod.PUT)
    public SFETraceabilityValidationResponseDTO getTraceabilityValidationResult(@RequestBody SFETraceabilityValidationRequestDTO req) {
        SFETraceabilityValidationResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = shopFloorService.getTraceabilityValidationResult(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SFETraceabilityValidationResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "sf/getTimeLapseOperationData", method = RequestMethod.PUT)
    public @ResponseBody TimeLapseOperationDataForAllBatchesResponseDTO getTimeLapseOperationData(@RequestBody TimeLapseOperationDataRequestDTO request) {
        TimeLapseOperationDataForAllBatchesResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = shopFloorService.getTimeLapseOperationDataForAllBatches(request, false);
            }
        } catch (Throwable e) {
            response = new TimeLapseOperationDataForAllBatchesResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "sf/getTimeLapseWarningData", method = RequestMethod.PUT)
    public @ResponseBody TimeLapseWarningDataResponseDTO getTimeLapseWarningData(@RequestBody TimeLapseWarningDataRequestDTO request) {
        TimeLapseWarningDataResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = shopFloorService.getTimeLapseWarningData(request);
            }
        } catch (Throwable e) {
            response = new TimeLapseWarningDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "sfe/outboundRecordCreationNonTcm", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO outboundRecordCreationNonTcm(@RequestBody OutboundRecordCreationNonTcmReqDTO request) {
        BaseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = shopFloorService.outboundRecordCreationNonTcm(request);
            }
        } catch (Throwable e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sf/getTransactionTypeList", method = RequestMethod.PUT)
    public @ResponseBody TCMAllocationStatusListResponseDTO getTransactionTypeList(@RequestBody BaseRequestDTO request) {
        TCMAllocationStatusListResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = shopFloorService.getTransactionTypeList(request);
            }
        } catch (Throwable e) {
            response = new TCMAllocationStatusListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "sf/getLowerLevelTransactMaterialGridData", method = RequestMethod.PUT)
    public @ResponseBody SFELowerLevelTransactMaterialGridDataResponseDTO getLowerLevelTransactMaterialGridData(@RequestBody SFELowerLevelTransactMaterialGridDataRequestDTO request) {
        SFELowerLevelTransactMaterialGridDataResponseDTO response = null;
        try {
            if(request != null && request.validate()){
                response = shopFloorService.getLowerLevelTransactMaterialGridData(request);
            }
        } catch (Throwable e) {
            response = new SFELowerLevelTransactMaterialGridDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "sf/updateSnTransactionRecord", method = RequestMethod.PUT)
    public BaseDTO updateSnTransactionRecord(@RequestBody UpdateSnTransactionRecordRequestDTO req) {
        BaseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = shopFloorService.updateSnTransactionRecord(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "sf/updateLotTransactionRecord", method = RequestMethod.PUT)
    public BaseDTO updateLotTransactionRecord(@RequestBody UpdateLotTransactionRecordRequestDTO req) {
        BaseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = shopFloorService.updateLotTransactionRecord(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "sf/updateGWorkOrdersPickList", method = RequestMethod.PUT)
    public BaseDTO createOrUpdateGWorkOrdersPickList(@RequestBody UpdateGWorkOrdersPickListRequestDTO req) {
        BaseDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = shopFloorService.createOrUpdateGWorkOrdersPickList(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/getWorkinstructionListForWorkOrder", method = RequestMethod.PUT)
    public WorkInstructionListResponseDTO getWorkinstructionListForWorkOrder(@RequestBody WorkinstructionListForWorkOrderRequestDTO req) {
        WorkInstructionListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = shopFloorService.getWorkinstructionListForWorkOrder(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new WorkInstructionListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "sfe/getClockedInForWOStep", method = RequestMethod.PUT)
    public SFEClockResponseDTO getClockedInForWOStep(@RequestBody SFEClockedInForWOStepRequestDTO req, HttpServletRequest request) {
        SFEClockResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = shopFloorService.getClockedInForWOStep(req);
            }
        } catch(NullPointerException f) {
            logger.error(f.getMessage(), f);
            response = new SFEClockResponseDTO();
            response.setMessage("NULL_POINTER_EXCEPTION");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new SFEClockResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "sf/getSfeBatchRecords", method = RequestMethod.PUT)
    public GetSfeBatchRecordsResponseDTO getSfeBatchRecords (@RequestBody GetSfeBatchRecordsRequestDTO request) {
        GetSfeBatchRecordsResponseDTO response = null;
        try {
            if(request != null && request.validate()) {
                response = shopFloorService.getSfeBatchRecords(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetSfeBatchRecordsResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "sf/validateRecordAssetInput", method = RequestMethod.PUT)
    public BaseDTO  validateRecordAssetInput(@RequestBody RecordAssetNumberValidationRequestDTO request) {
        BaseDTO response = null;
        try {
            if(request != null && request.validate()) {
                response = shopFloorService.validateRecordAssetInput(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "sf/validateAllRecordAssetElementData", method = RequestMethod.PUT)
    public BaseDTO  validateAllRecordAssetElementData(@RequestBody ValidateAllRecordAssetElementDataRequestDTO request) {
        BaseDTO response = null;
        try {
            if(request != null && request.validate()) {
                response = shopFloorService.validateAllRecordAssetElementData(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "sf/validateMaterialCureForWorkOrder", method = RequestMethod.PUT)
    public MatAllocCureValidationForWoResponseDTO validateMaterialCureForWorkOrder(@RequestBody  WoOperationStepCompletionQtyUpdateRequestDTO request) {
        MatAllocCureValidationForWoResponseDTO response = null;
        try {
            response = shopFloorService.validateMaterialCureForWorkOrder(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new MatAllocCureValidationForWoResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

     @RequestMapping(value = "sf/getBatchRecordsByPks", method =  RequestMethod.PUT)
    public GetSfeBatchRecordsByPksResponseDTO getSfeBatchrecordsByPks(@RequestBody GetSfeBatchesByPksRequestDTO request) {
        GetSfeBatchRecordsByPksResponseDTO response = null;
        try{
            if(request != null && request.validate()) {
                response = shopFloorService.getSfeBatchRecordsByPks(request);
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetSfeBatchRecordsByPksResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "sf/getGroupManagementWoListing", method =  RequestMethod.PUT)
    public GetGroupManagementWoListResponseDTO getSfeBatchManagementWoListing(@RequestBody GetGroupManagementWoListRequestDTO request) {
        GetGroupManagementWoListResponseDTO response = null;
        try{
            if(request != null && request.validate()) {
                response = shopFloorService.getSfeBatchMangementWoListing(request);
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetGroupManagementWoListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "sf/createSfeWorkOrderGroups", method = RequestMethod.PUT)
    public SfeWorkOrderGroupsCreateResponseDTO createSfeWorkOrderGroups(@RequestBody SfeWorkOrderGroupsCreateRequestDTO request) {
        SfeWorkOrderGroupsCreateResponseDTO response = null;
        try {
            response = shopFloorService.createSfeWorkOrderGroups(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SfeWorkOrderGroupsCreateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "sf/deleteSfeWorkOrderGroupRow", method = RequestMethod.PUT)
    public BaseDTO deleteSfeWorkOrderGroupRow(@RequestBody SfeWorkOrderGroupDeleteRequestDTO request) {
        BaseDTO response = null;
        try {
            if(request != null && request.validate()) {
                response = shopFloorService.deleteSfeWorkOrderGroupRow(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "sf/setWorkingQuantity", method = RequestMethod.PUT)
    public SfeSetWorkingQuantityResponseDTO setWorkingQuantity(@RequestBody SfeSetWorkingQuantityRequestDTO request) {
        SfeSetWorkingQuantityResponseDTO response = null;
        try {
            response = shopFloorService.createSfeBatchWithRemainingQuanitites(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SfeSetWorkingQuantityResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "sf/saveSfeGroupNotes", method =  RequestMethod.PUT)
    public SfeWorkOrderGroupsCreateResponseDTO saveSfeGroupNotes(@RequestBody SaveSfeGroupNotesRequestDTO request) {
        SfeWorkOrderGroupsCreateResponseDTO response = null;
        try{
            if(request != null && request.validate()) {
                response = shopFloorService.saveSfeGroupNotes(request);
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new SfeWorkOrderGroupsCreateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

  @RequestMapping(value = "sf/verifyOpAndGetStepsListForGroupCreation", method = RequestMethod.PUT)
    public GetOpStepsInfoListForGroupCreationResponseDTO setWorkingQuantity(@RequestBody GetOpStepsInfoListForGroupCreationRequestDTO request) {
        GetOpStepsInfoListForGroupCreationResponseDTO response = null;
        try {
            if(request != null && request.validate()) {
                response = shopFloorService.verifyOpAndGetStepsListForGroupCreation(request);
            }
        } catch(Exception e) {
            response = new GetOpStepsInfoListForGroupCreationResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sf/getAllOpenGroupsByBu", method = RequestMethod.PUT)
    public GetAllOpenGroupsResponseDTO getAllOpenGroupsByBusinessUnit(@RequestBody BaseRequestDTO request) {
        GetAllOpenGroupsResponseDTO response = null;
        try {
            if(request != null && request.validate()) {
                response = shopFloorService.getAllOpenGroupsByBusinessUnit(request);
            }
        } catch (Exception e) {
            response = new GetAllOpenGroupsResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sf/reverseWorkOrderOperation", method = RequestMethod.PUT)
    public @ResponseBody
    ReverseOpStatusResponseDTO reverseWorkOrderOperation(@RequestBody UpdateWorkOrderOperationStepsRequestDTO req) {
        ReverseOpStatusResponseDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = shopFloorService.reverseWorkOrderOperation(req);
            }
        } catch (Exception e) {
            response = new ReverseOpStatusResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/sfeProductIdentReport", consumes = APPLICATION_FORM_URLENCODED_VALUE, method = RequestMethod.POST)
    public ResponseEntity<byte[]> downloadProductIdentReport(@ModelAttribute SfeProductIdentRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        try {
            if (req != null && req.validate()) {

                ReportResponseDTO attachment = shopFloorService.generateProductIdentFunction(req);

                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                String filename = attachment.getFilename();
                headers.setContentDispositionFormData("attachment", filename);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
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
    @RequestMapping(value = "sf/getDataSegmentExportListing", method = RequestMethod.PUT)
    public DataSegmentExportListResponseDTO getViewTransactionQueryList(@RequestBody QueryRequestDTO request) {
        DataSegmentExportListResponseDTO response = null;
        try {
            if(request != null && request.validate()) {
                response = shopFloorService.getDataSegmentExportListing(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DataSegmentExportListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sf/lockBatchRecord", method = RequestMethod.PUT)
    public RecordLockingResponseDTO lockSfeBatchRecord(@RequestBody SfeBatchLockRequestDTO request) {
        RecordLockingResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = recordLockingService.lockRecord(request.getSfeBatchRecordsPk(), request.getModuleCode(), request.getLoginId(), request.getBusinessUnit(), false);
                if(response.isSuccess()) {
                    pushNotificationService.publish("SNB" + request.getSfeBatchRecordsPk() + request.getBusinessUnit(), response.getLockStatus());
                }
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RecordLockingResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "sf/unlockBatchRecord", method = RequestMethod.PUT)
    public RecordLockingResponseDTO unlockBatchRecord(@RequestBody SfeBatchLockRequestDTO request) {
        RecordLockingResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = recordLockingService.unLockRecord(request.getSfeBatchRecordsPk(), request.getModuleCode(), request.getLoginId(), request.getBusinessUnit());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RecordLockingResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "sf/dataSegmentOverride", method = RequestMethod.PUT) //todo
    public BaseDTO dataSegmentOverride(@RequestBody DataSegmentOverrideRequestDTO request) {
        BaseDTO response = new BaseDTO();
        try {
            if(request != null && request.validate()) {
                response = shopFloorService.overrideDataSegment(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sf/getDataSegmentOverride", method = RequestMethod.PUT)
    public DataSegmentOverrideResponseDTO getDataSegmentOverrideList(@RequestBody DataSegmentOverrideRequestDTO request) {
        DataSegmentOverrideResponseDTO response = new DataSegmentOverrideResponseDTO();
        try {
            if(request != null && request.validate()) {
                response = shopFloorService.getDataSegmentOverrideList(request);
            }
        } catch(Exception ex) {
            logger.error(ex.getMessage(), ex);
            response.setMessage(ex.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sf/getMultipleOperationClockWarningData", method = RequestMethod.PUT)
    public GetSfeMultipleOperarionClockWarningDataResponseDTO getSfeMultipleOperarionClockWarningData(@RequestBody SFEClockRequestDTO req) {
        GetSfeMultipleOperarionClockWarningDataResponseDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = shopFloorService.getSfeMultipleOperarionClockWarningData(req);
            }
        } catch (Exception e) {
            response = new GetSfeMultipleOperarionClockWarningDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sf/getCustomElementsFromBothOpAndSpecInst", method = RequestMethod.PUT)
    public GetCustomElementsFromBothOpAndSpecInstResponseDTO getCustomElementsFromBothOpAndSpecInst(@RequestBody SFEInstructionDataRequestDTO request) {
        GetCustomElementsFromBothOpAndSpecInstResponseDTO response = null;
        try {
            if(request != null && request.validate()) {
                response = shopFloorService.getCustomElementsFromBothOpAndSpecInst(request);
            }
        } catch (Exception e) {
            response = new GetCustomElementsFromBothOpAndSpecInstResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sf/getExternalClockedInData", method = RequestMethod.PUT)
    public ExternalClockDataResponseDTO getExternalClockedInData(@RequestBody ExternalClockedInDataRequestDTO request) {
        ExternalClockDataResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = shopFloorService.getExtClockedInDataForCurrentLoggedInUser(request);
            }
        } catch (Exception e) {
            response = new ExternalClockDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sf/externalClockInOut", method = RequestMethod.PUT)
    public BaseDTO externalClockInOut(@RequestBody ExternalClockDataRequestDTO request) {
        BaseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = shopFloorService.externalClockInOut(request);
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    @RequestMapping(value = "sf/getBatchInformationForWorkOrders", method = RequestMethod.PUT)
    public SFEWorkOrderListResponseDTO getBatchInformationForWorkOrders(@RequestBody BatchInformationForWorkOrdersRequestDTO request) {
        SFEWorkOrderListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = shopFloorService.getBatchInformationForWorkOrders(request);
            }
        } catch (Exception e) {
            response = new SFEWorkOrderListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sf/saveOrUpdateActionItem", method = RequestMethod.PUT)
    public ActionItemSaveUpdateResponseDTO saveOrUpdateActionItem(@RequestBody ActionItemSaveUpdateRequestDTO request) {
        ActionItemSaveUpdateResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = shopFloorService.saveOrUpdateActionItem(request);
            }
        } catch (Exception e) {
            response = new ActionItemSaveUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sf/getActionItemHistory", method = RequestMethod.PUT)
    public ActionItemHistoryResponseDTO getActionItemHistory(@RequestBody ActionItemHistoryRequestDTO request) {
        ActionItemHistoryResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = shopFloorService.getActionItemHistory(request);
            }
        } catch (Exception e) {
            response = new ActionItemHistoryResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sf/getOpAndWoSpecificStepsListForGroupCreation", method = RequestMethod.PUT)
    public GetOpStepsInfoListForGroupCreationResponseDTO getOpAndWoSpecificStepsListForGroupCreation(@RequestBody GetOpStepsInfoListForGroupCreationRequestDTO request) {
        GetOpStepsInfoListForGroupCreationResponseDTO response = null;
        try {
            if(request != null && request.validate()) {
                response = shopFloorService.verifyOpAndGetStepsListForGroupCreation(request);
            }
        } catch(Exception e) {
            response = new GetOpStepsInfoListForGroupCreationResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sf/validateOperationCodeForGroupCreation", method = RequestMethod.PUT)
    public GetOperationRecordResponseDTO validateOperationCodeForGroupCreation(@RequestBody OperationCodeRequestDTO request){
        GetOperationRecordResponseDTO operationCodeResponseDTO = null;
        try {
            if (request != null && request.validate()) {
                operationCodeResponseDTO = shopFloorService.validateOperationCodeForGroupCreation(request.getOperation(), request.getBusinessUnit());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            operationCodeResponseDTO = new GetOperationRecordResponseDTO();
            operationCodeResponseDTO.setMessage(e.getMessage());
            operationCodeResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return operationCodeResponseDTO;
    }

    @RequestMapping(value = "sf/getClockStateForMultipleStep", method = RequestMethod.PUT)
    public @ResponseBody
    SFEClockStateForMultipleStepResponseDTO getClockStateForMultipleStep(@RequestBody SFEClockStateForMultipleStepRequestDTO req) {
        SFEClockStateForMultipleStepResponseDTO response = null;
        try {
            response = shopFloorService.getClockStateForMultipleStep(req);
        } catch (Exception e) {
            response = new SFEClockStateForMultipleStepResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }

    @RequestMapping(value = "sf/updateWoOperationStepMfgPctUpdate", method = RequestMethod.PUT)
    public WorkOrderOperationsListResponseDTO updateWoOperationStepMfgPctUpdate(@RequestBody WoOperationStepUpdateRequestDTO req) {
        WorkOrderOperationsListResponseDTO response = new WorkOrderOperationsListResponseDTO();
        try {
            response = shopFloorService.performWoOpStepUpdates(req);
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error("Request Object Causing Error: " + req.toString());
            logger.error(e.getMessage(), e);
            response = new WorkOrderOperationsListResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }
}
