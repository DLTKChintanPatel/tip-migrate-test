// LINT_TAG E41B7339436945DE3E719A4A90C583956174B455778D46710E3CAC92B0B4D1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.GSerialAssignRecordsForWosRequest;
import com.tiptech.tipqadatamodel.dto.GSerialAssignRecordsForWosResponse;
import com.tiptech.tipqadatamodel.dto.GworkOrderOperationStepListResponseDTO;
import com.tiptech.tipqadatamodel.dto.WoBOMRequestDTO;
import com.tiptech.tipqadatamodel.dto.WoBOMResponseDTO;
import com.tiptech.tipqadatamodel.dto.WoOpStepRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.WoOpStepRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.WoPickListRequestDTO;
import com.tiptech.tipqadatamodel.dto.WoPickListResponseDTO;
import com.tiptech.tipqadatamodel.dto.WoSerialNumbersRequestDTO;
import com.tiptech.tipqadatamodel.dto.WoSerialNumbersResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkInstChangeEventRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkInstChangeEventResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderApprovalValidationRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderApprovalValidationResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderAssociatedPlanRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderAssociatedPlanResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderCompleteRequest;
import com.tiptech.tipqadatamodel.dto.WorkOrderCompleteResponse;
import com.tiptech.tipqadatamodel.dto.WorkOrderNotesRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderNotesResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationsListResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderResponseDTO;
import com.tiptech.tipqadatamodel.dto.validatePartNumAndPopulateRequestDTO;
import com.tiptech.tipqadatamodel.dto.validatePartNumAndPopulateResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ActiveWorkOrderRequestDTO;
import com.tiptech.tipqaservices.dto.ActiveWorkOrderResponseDTO;
import com.tiptech.tipqaservices.dto.GetGSerialAssignRecordsRequestDTO;
import com.tiptech.tipqaservices.dto.GetGSerialAssignRecordsResponseDTO;
import com.tiptech.tipqaservices.dto.GetGWorkOrderOperationStepsListRequestDTO;
import com.tiptech.tipqaservices.dto.GetSfePriorityRequestDTO;
import com.tiptech.tipqaservices.dto.GetSfeWorkOrderPriorityListResponseDTO;
import com.tiptech.tipqaservices.dto.ItemMasterGetItemRequestDTO;
import com.tiptech.tipqaservices.dto.ItemMasterGetItemResponseDTO;
import com.tiptech.tipqaservices.dto.MassUpdateOrSaveSfePriorityRequsetDTO;
import com.tiptech.tipqaservices.dto.MassUpdateOrSaveSfePriorityResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.SaveWorkOrderDataRequestDTO;
import com.tiptech.tipqaservices.dto.SaveWorkOrderResponseDTO;
import com.tiptech.tipqaservices.dto.SfePriorityResponseDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.dto.UpdateOrSaveSfePriorityRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateWorkOrderHoldStepRequestDTO;
import com.tiptech.tipqaservices.dto.WorkOrderPreQueryResponseDTO;
import com.tiptech.tipqaservices.dto.WorkOrderSerialsAndStatusRequestDTO;
import com.tiptech.tipqaservices.dto.WorkOrderSerialsAndStatusResponseDTO;
import com.tiptech.tipqaservices.dto.WorkOrderSerialsResponseDTO;
import com.tiptech.tipqaservices.dto.WorkOrderTravellerValidationResponseDTO;
import com.tiptech.tipqaservices.dto.WorkOrderUpdateNotificationDTO;
import com.tiptech.tipqaservices.service.ItemMasterService;
import com.tiptech.tipqaservices.service.ShopFloorService;
import com.tiptech.tipqaservices.service.UserInfo;
import com.tiptech.tipqaservices.service.WorkOrderService;
import com.tiptech.tipqaweb.service.PushNotificationService;
import java.io.IOException;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ContentDisposition;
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

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.ByteArrayInputStream;
import java.io.OutputStream;
import java.util.ArrayList;
import java.util.List;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

@RestController(value = "WorkOrderControllerSN")
public class WorkOrderController {

    final static Logger logger = LogManager.getLogger(WorkOrderController.class);

    @Autowired
    WorkOrderService workOrderService;

    @Autowired
    ItemMasterService itemMasterService;

    @Autowired
    private ShopFloorService shopFloorService;

    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private PushNotificationService pushNotificationService;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "/workorder/getserials", method = RequestMethod.PUT)
    public WorkOrderSerialsResponseDTO getWorkOrderSerials(@RequestBody WorkOrderRequestDTO woSerialsReqDTO, HttpServletRequest request) {
        String workOrder = woSerialsReqDTO.getWorkOrder();
        String businessUnit = woSerialsReqDTO.getBusinessUnit();
        //this end-point is not being called from front-end
        WorkOrderSerialsResponseDTO workOrderResponseDTO = null;
        try {
            workOrderResponseDTO = workOrderService.getWOSerials(workOrder, businessUnit);
        } catch (Throwable th) {
            workOrderResponseDTO = new WorkOrderSerialsResponseDTO();
            workOrderResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            workOrderResponseDTO.setMessage("Exception Occured: " + th.getMessage());
        }

        return workOrderResponseDTO;
    }

    @RequestMapping(value = "/sfs/getWorkOrderSerialsAndStatus", method = RequestMethod.PUT)
    public WorkOrderSerialsAndStatusResponseDTO getWorkOrderSerials(@RequestBody WorkOrderSerialsAndStatusRequestDTO workOrderSerialsAndStatusRequestDTO, HttpServletRequest request) {
        //this end-point is being called from dashboard
        String workOrder = workOrderSerialsAndStatusRequestDTO.getWorkOrder();
        String partNum = workOrderSerialsAndStatusRequestDTO.getPartNum();
        String businessUnit = workOrderSerialsAndStatusRequestDTO.getBusinessUnit();
        String masterBusinessUnit = workOrderSerialsAndStatusRequestDTO.getMasterBusinessUnit();

        WorkOrderSerialsResponseDTO workOrderResponseDTO = null;
        try {
            workOrderResponseDTO = workOrderService.getWOSerials(workOrder, businessUnit);
        } catch (Throwable th) {
            workOrderResponseDTO = new WorkOrderSerialsResponseDTO();
            workOrderResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            workOrderResponseDTO.setMessage("Exception Occured: " + th.getMessage());
        }
        logger.info("workOrderResponseDTO: " + workOrderResponseDTO.getSerialnum());

        ItemMasterGetItemRequestDTO itemMasterGetItemRequestDTO = new ItemMasterGetItemRequestDTO();
        itemMasterGetItemRequestDTO.setPartNum(partNum);
        itemMasterGetItemRequestDTO.setBusinessUnit(businessUnit);
        itemMasterGetItemRequestDTO.setMasterBusinessUnit(masterBusinessUnit);

        ItemMasterGetItemResponseDTO itemMasterGetItemResponseDTO = new ItemMasterGetItemResponseDTO();
        try {
            itemMasterGetItemResponseDTO.setTraceBySerialStatus(itemMasterService.getTraceBySerialNumber(itemMasterGetItemRequestDTO));
        } catch (Throwable th) {
            itemMasterGetItemResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            itemMasterGetItemResponseDTO.setMessage("Exception Occured: " + th.getMessage());
        }
        logger.info("itemMasterGetItemResponseDTO: " + itemMasterGetItemResponseDTO.getTraceBySerialStatus());
        WorkOrderSerialsAndStatusResponseDTO woSerialsAndStatusResponseDTO = new WorkOrderSerialsAndStatusResponseDTO();
        try {
            woSerialsAndStatusResponseDTO.setSerialnum(workOrderResponseDTO.getSerialnum());
            woSerialsAndStatusResponseDTO.setTraceBySerialStatus(itemMasterGetItemResponseDTO.getTraceBySerialStatus());
        } catch (Throwable th) {
            woSerialsAndStatusResponseDTO = new WorkOrderSerialsAndStatusResponseDTO();
            woSerialsAndStatusResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            woSerialsAndStatusResponseDTO.setMessage("Exception Occured: " + th.getMessage());
        }

        return woSerialsAndStatusResponseDTO;
    }

    @RequestMapping(value = "/getWorkOrderOperationsList", method = RequestMethod.PUT)
    public WorkOrderOperationsListResponseDTO getWorkOrderOperationsList(@RequestBody WorkOrderOperationRequestDTO request) {
        WorkOrderOperationsListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnTestInsp5", "SFEfrmSfeProcess822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                logger.debug("TWJ-8149: Started Fetching Operation List.");
                if (request.getWorkOrder() != null && request.getAuditTrailRevision() != 0 && request.validate()) {
                    response = workOrderService.getWorkOrderOperationsList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
            logger.debug("TWJ-8149: Completed Fetching Operation List.");
        } catch (Throwable th) {
            response = new WorkOrderOperationsListResponseDTO();
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            logger.error(th.getMessage(), th);
            response.setMessage(th.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/getGSerialAssignRecords", method = RequestMethod.PUT)
    public GetGSerialAssignRecordsResponseDTO getGSerialAssignRecords(@RequestBody GetGSerialAssignRecordsRequestDTO request) {
        GetGSerialAssignRecordsResponseDTO response = null;
        //this end-point is being called from tip-sfe-clock component
        try {
            response = workOrderService.getGSerialAssignRecords(request);
        } catch (Throwable th) {
            response = new GetGSerialAssignRecordsResponseDTO();
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            logger.error(th.getMessage(), th);
            response.setMessage("Exception Occured: " + th.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/getWorkOrder", method = RequestMethod.PUT)
    public WorkOrderResponseDTO getWorkOrder(@RequestBody WorkOrderRequestDTO request) {
        WorkOrderResponseDTO response = null;
        //this end-point is being called widely throughout the application along with generic-approval
        try {
            if (request.validate()) {
                response = workOrderService.getWorkOrder(request);
            }
        } catch (Throwable th) {
            response = new WorkOrderResponseDTO();
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            logger.error(th.getMessage(), th);
            response.setMessage(th.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/getPreWOQueryData", method = RequestMethod.PUT)
    public WorkOrderPreQueryResponseDTO getFracasIdentifier(@RequestBody WorkOrderQueryRequestDTO request) {
        WorkOrderPreQueryResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmWorkOrder953", "SFEfrmGWorkOrders822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request.validate()) {
                    response = workOrderService.getPreWOQueryData(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable th) {
            response = new WorkOrderPreQueryResponseDTO();
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            logger.error(th.getMessage(), th);
            response.setMessage(th.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/getWOQueryResult", method = RequestMethod.PUT)
    public WorkOrderQueryResponseDTO getWOQueryResult(@RequestBody WorkOrderQueryRequestDTO request) {
        WorkOrderQueryResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmWorkOrder953", "SFEfrmSfeWorkInstructions822", "SNfrmSnConfiguration5",
                                        "SNfrmSnSetup482", "SFEfrmWorkOrderPriority822", "SFEfrmGWorkOrders822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request.validate()) {
                    response = workOrderService.getWOQueryResult(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable th) {
            response = new WorkOrderQueryResponseDTO();
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            logger.error(th.getMessage(), th);
            String message = StringUtils.isNotEmpty(th.getMessage()) ? th.getMessage() : th.getClass().getName();
            response.setMessage(message);
        }
        return response;
    }

    @RequestMapping(value = "/getWOQueryResultWithPagination", method = RequestMethod.PUT)
    public WorkOrderQueryResponseDTO getWOQueryResultWithPagination(@RequestBody WorkOrderQueryRequestDTO request) {
        WorkOrderQueryResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmWorkOrder953", "SFEfrmSfeWorkInstructions822", "SNfrmSnConfiguration5",
                "SNfrmSnSetup482", "SFEfrmWorkOrderPriority822", "SFEfrmGWorkOrders822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request.validate()) {
                    response = workOrderService.getWOQueryResultWithPagination(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable th) {
            response = new WorkOrderQueryResponseDTO();
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            logger.error(th.getMessage(), th);
            String message = StringUtils.isNotEmpty(th.getMessage()) ? th.getMessage() : th.getClass().getName();
            response.setMessage(message);
        }
        return response;
    }

    @RequestMapping(value = "/saveOrUpdateWorkOrderData", method = RequestMethod.PUT)
    public SaveWorkOrderResponseDTO saveOrUpdateWorkOrderData(@RequestBody SaveWorkOrderDataRequestDTO request) throws Throwable {
        SaveWorkOrderResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmWorkOrder953", "SFEfrmGWorkOrders822", "SFEfrmSfeWorkInstructions822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = workOrderService.saveOrUpdateWorkOrderData(request);

                    if (response.getWoOperationStepsList() != null && response.getWoOperationStepsList().size() > 0) {
                        GWorkOrders r = response.getWorkOrder();
                        final String businessUnit = r.getBusinessUnit();
                        WorkOrderUpdateNotificationDTO payload
                                = new WorkOrderUpdateNotificationDTO();
                        payload.setWorkOrderInfo(r);
                        payload.setAuthorInfo(userInfo);
                        payload.setWorkOrderRevision(r.getWorkOrderRevision());
                        payload.setStepOrderChangeNotification(true);
                        pushNotificationService.publish(businessUnit, payload);
                    }

                } else {
                    response = new SaveWorkOrderResponseDTO();
                    response.setMessage("REQUEST_PARAMS_INVALID");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveWorkOrderResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/updateWorkOrder", method = RequestMethod.PUT)
    public SaveWorkOrderResponseDTO updateWorkOrder(@RequestBody SaveWorkOrderDataRequestDTO request) throws Throwable {
        SaveWorkOrderResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmWorkOrder953", "SFEfrmGWorkOrders822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = workOrderService.updateWorkOrder(request);
                } else {
                    response = new SaveWorkOrderResponseDTO();
                    response.setMessage("REQUEST_PARAMS_INVALID");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveWorkOrderResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/deleteWorkOrderData", method = RequestMethod.PUT)
    public BaseDTO deleteRoutingData(@RequestBody WorkOrderQueryRequestDTO req) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmWorkOrder953", "SFEfrmGWorkOrders822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = workOrderService.deleteWorkOrderData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "wo/validatePartNumAndPopulate", method = RequestMethod.PUT)
    public validatePartNumAndPopulateResponseDTO validatePartNumber(@RequestBody validatePartNumAndPopulateRequestDTO req) {
        validatePartNumAndPopulateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmWorkOrder953", "SFEfrmGWorkOrders822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = workOrderService.validatePartNumAndPopulate(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new validatePartNumAndPopulateResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping( value = "wo/getWorkOrderNotes", method = RequestMethod.PUT )
    public WorkOrderNotesResponseDTO getOperationNotes ( @RequestBody WorkOrderNotesRequestDTO req ) {
        WorkOrderNotesResponseDTO response = new WorkOrderNotesResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmWorkOrder953", "SFEfrmGWorkOrders822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = workOrderService.getWorkOrderNotes(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            System.out.println( req.toString() );
            logger.error( e.getMessage(), e );
            response = new WorkOrderNotesResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }


        return response;
    }
    
    @RequestMapping( value = "wo/updateWorkOrderNotes", method = RequestMethod.PUT )
    public WorkOrderNotesResponseDTO updateOperationNotes ( @RequestBody WorkOrderNotesRequestDTO req ) {
        WorkOrderNotesResponseDTO response = new WorkOrderNotesResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmWorkOrder953", "SFEfrmGWorkOrders822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = workOrderService.updateWorkOrderNotes(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            System.out.println( req.toString() );
            logger.error( e.getMessage(), e );
            response = new WorkOrderNotesResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }


        return response;
    }
    
    @RequestMapping( value = "wo/getWoSerialNumbers", method = RequestMethod.PUT )
    public WoSerialNumbersResponseDTO getWoSerialNumbers ( @RequestBody WoSerialNumbersRequestDTO req ) {
        WoSerialNumbersResponseDTO response = new WoSerialNumbersResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChProcess502", "MDfrmWorkOrder953", "NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = workOrderService.getWoSerialNumbers(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            System.out.println( req.toString() );
            logger.error( e.getMessage(), e );
            response = new WoSerialNumbersResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }


        return response;
    }
    
    @RequestMapping( value = "wo/getWoPickList", method = RequestMethod.PUT )
    public WoPickListResponseDTO getWoPickList ( @RequestBody WoPickListRequestDTO req ) {
        WoPickListResponseDTO response = new WoPickListResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmWorkOrder953", "SFEfrmGWorkOrders822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = workOrderService.getWoPickList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            System.out.println( req.toString() );
            logger.error( e.getMessage(), e );
            response = new WoPickListResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }


        return response;
    }
        
    @RequestMapping( value = "wo/getWoBOM", method = RequestMethod.PUT )
    public WoBOMResponseDTO getWoBOM ( @RequestBody WoBOMRequestDTO req ) {
        WoBOMResponseDTO response = new WoBOMResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmWorkOrder953", "SNfrmSnTestInsp5", "SFEfrmSfeProcess822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = workOrderService.getWoBOM(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            System.out.println( req.toString() );
            logger.error( e.getMessage(), e );
            response = new WoBOMResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }

        return response;
    }
    
    @RequestMapping( value = "wo/getWoOpStepRel", method = RequestMethod.PUT )
    public WoOpStepRelResponseDTO getWoOpStepRel ( @RequestBody WoOpStepRelRequestDTO req ) {
        WoOpStepRelResponseDTO response = new WoOpStepRelResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmWorkOrder953", "SFEfrmSfeWorkInstructions822", "SFEfrmGWorkOrders822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                logger.debug("TWJ-8149: Started API call from MD Work Order.");
                if (req != null) {
                    response = workOrderService.getWoOpStepRel(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
            logger.debug("TWJ-8149: End API call from MD Work Order.");
        } catch ( Exception e ) {
            System.out.println( req.toString() );
            logger.error( e.getMessage(), e );
            response = new WoOpStepRelResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }
        return response;
    }
    
    @RequestMapping(value = "/workOrderTravelerReport", method = RequestMethod.PUT)
    public void downloadWorkOrderTravelerReport(@RequestBody WorkOrderQueryRequestDTO req, HttpServletResponse response) {
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SFEfrmSfeWOTravelerRpt858", "SNfrmSnTestInsp5", "SFEfrmSfeProcess822"};
        
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                ReportResponseDTO attachment = workOrderService.generateWorkOrderTravelerReport(req);
                // Check if there's an error message in the response
                if (attachment.getMessage() != null) {
                    response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
                    response.setHeader("Warning", attachment.getMessage());
                    response.setHeader("Access-Control-Expose-Headers", "Warning");
                    return;
                }
                
                // Stream response to prevent CPU spikes from large byte arrays
                byte[] contents = attachment.getAttachment();
                String filename = attachment.getFilename();
                
                // Set headers for streaming download
                response.setContentType("application/octet-stream");
                response.setContentLength(contents.length);
                response.setHeader("Content-Disposition", "inline; filename=\"" + filename + "\"");
                response.setHeader("Access-Control-Expose-Headers", "Content-Disposition");
                response.setHeader("Cache-Control", "must-revalidate, post-check=0, pre-check=0");
                
                // Stream the content with optimized buffer to reduce CPU spikes
                try (OutputStream outputStream = response.getOutputStream();
                     ByteArrayInputStream inputStream = new ByteArrayInputStream(contents)) {
                    
                    byte[] buffer = new byte[64 * 1024]; // 64KB buffer for efficient streaming
                    int bytesRead;
                    while ((bytesRead = inputStream.read(buffer)) != -1) {
                        outputStream.write(buffer, 0, bytesRead);
                        outputStream.flush(); // Ensure data is sent immediately
                    }
                }
                
            } else {
                response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                response.setHeader("Warning", "Unauthorized Access");
                response.setHeader("Access-Control-Expose-Headers", "Warning");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            try {
                String message = org.apache.commons.lang3.StringUtils.isNotBlank(e.getMessage()) ? e.getMessage() : e.getClass().getName();
                response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
                response.setHeader("Warning", message);
                response.setHeader("Access-Control-Expose-Headers", "Warning");
            } catch (Exception ex) {
                logger.error("Error setting error response", ex);
            }
        }
    }

    @RequestMapping(value = "/workInstructionChangeEventReport", consumes = MediaType.APPLICATION_FORM_URLENCODED_VALUE, method = RequestMethod.POST)
    public ResponseEntity<byte[]> workInstructionChangeEventReport(@ModelAttribute WorkOrderQueryRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        //this end-point is not being called from front-end
        try {
            ReportResponseDTO attachment = workOrderService.generateWorkInstructionChangeEventReport(req);
            byte[] contents = attachment.getAttachment();
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
            String filename = attachment.getFilename();
            headers.setContentDispositionFormData("attachment", filename);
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
    
    @RequestMapping(value = "wo/integration/WOComplete", method = RequestMethod.PUT)
    public @ResponseBody WorkOrderCompleteResponse calculateWorkOrderComplete(@RequestBody WorkOrderCompleteRequest req) {
        WorkOrderCompleteResponse resp = new WorkOrderCompleteResponse();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmWorkOrder953", "SFEfrmSfeProcess822", "SNfrmSnTestInsp5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                resp = workOrderService.calculateWorkOrderComplete(req, false, null);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception occurred during WO Complete verification", e);
            
            StringBuilder sb = new StringBuilder(128);
            sb.append("Error with Work Order Complete check.  Please check the server logs. Error message: ");
            sb.append(e.getMessage() == null ? "Null Pointer Error" : e.getMessage());
            sb.append(".  businessUnit=");
            sb.append(req.getBusinessUnit());
            sb.append(", orderNum=");
            sb.append(req.getOrderNum());
            List<String> resultList = new ArrayList();
            resultList.add(sb.toString());
            resp.setResults(resultList);
            resp.setCanClose("N");
        }
        return resp;
    }
    
    @RequestMapping(value = "wo/getActiveWorkOrder", method = RequestMethod.PUT)
    public ActiveWorkOrderResponseDTO getActiveWorkOrder(@RequestBody ActiveWorkOrderRequestDTO request) {
        ActiveWorkOrderResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmMaterialAllocation998"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = workOrderService.getActiveWorkOrder(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new ActiveWorkOrderResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "wo/workOrderApprovalValidate", method = RequestMethod.PUT)
    public WorkOrderApprovalValidationResponseDTO getWorkOrderApprovalValidation(@RequestBody WorkOrderApprovalValidationRequestDTO request) {
        WorkOrderApprovalValidationResponseDTO response = null;
        //this end-point is being called from generic-approval component
        try{
            if(request != null && request.validate()) {
                response = workOrderService.getWorkOrderApprovalValidation(request);
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new WorkOrderApprovalValidationResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/wo/getMatchingWorkOrderOperationStepsRecord", method = RequestMethod.PUT)
    public WorkOrderOperationResponseDTO getWorkOrderOperationStepsListFindForm(@RequestBody GetGWorkOrderOperationStepsListRequestDTO request) {
        WorkOrderOperationResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = workOrderService.getWorkOrderOperationStepsRecord(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new WorkOrderOperationResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/wo/getGSerialAssignRecordsForWos", method = RequestMethod.PUT)
    public GSerialAssignRecordsForWosResponse getGSerialAssignRecordsForWos(@RequestBody GSerialAssignRecordsForWosRequest request) {
        GSerialAssignRecordsForWosResponse response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = workOrderService.getGSerialAssignRecordsForWos(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GSerialAssignRecordsForWosResponse();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/checkForPrintableWorkOrderTravelerReports", method = RequestMethod.PUT)
    public WorkOrderTravellerValidationResponseDTO checkForPrintableWOTravelerReports(@RequestBody WorkOrderQueryRequestDTO request) {
        WorkOrderTravellerValidationResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SFEfrmSfeWOTravelerRpt858"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = workOrderService.checkForPrintableWorkOrders(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new WorkOrderTravellerValidationResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/getSfePriority", method = RequestMethod.PUT)
    public SfePriorityResponseDTO getSfePriority(@RequestBody GetSfePriorityRequestDTO request) {
        SfePriorityResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmWorkOrder953", "SFEfrmGWorkOrders822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = workOrderService.getSfePriority(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SfePriorityResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value ="/updateSaveSfePriority", method = RequestMethod.PUT)
    public SfePriorityResponseDTO updateSaveSfePriority(@RequestBody UpdateOrSaveSfePriorityRequestDTO request) {
        SfePriorityResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmWorkOrder953", "SFEfrmGWorkOrders822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = workOrderService.updateSaveSfePriority(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SfePriorityResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/deleteSfePriority", method = RequestMethod.PUT)
    public BaseDTO deleteSfePriority(@RequestBody UpdateOrSaveSfePriorityRequestDTO request) {
        BaseDTO response = new BaseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmWorkOrder953", "SFEfrmGWorkOrders822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = workOrderService.deleteSfePriority(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        }catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    
    @RequestMapping(value = "/getSfeWorkOrderPriorityList", method = RequestMethod.PUT)
    public GetSfeWorkOrderPriorityListResponseDTO getSfeWorkOrderPriorityList(@RequestBody BaseRequestDTO request) {
        GetSfeWorkOrderPriorityListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SFEfrmSfeWorkOrderPriority828", "MDfrmWorkOrder953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = workOrderService.getSfeWorkOrderPriorityList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GetSfeWorkOrderPriorityListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value ="wo/massUpdateSaveSfePriority", method = RequestMethod.PUT)
    public MassUpdateOrSaveSfePriorityResponseDTO massUpdateSaveSfePriority(@RequestBody MassUpdateOrSaveSfePriorityRequsetDTO request) {
        MassUpdateOrSaveSfePriorityResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmWorkOrder953", "SFEfrmGWorkOrders822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = workOrderService.massUpdateSaveSfePriority(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new MassUpdateOrSaveSfePriorityResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/workInstChangeEvent", method = RequestMethod.PUT)
    public WorkInstChangeEventResponseDTO workInstChangeEvent(@RequestBody WorkInstChangeEventRequestDTO req) {
        WorkInstChangeEventResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                response = workOrderService.workInstChangeEvent(req);
                WorkOrderUpdateNotificationDTO payload =
                        new WorkOrderUpdateNotificationDTO();
                payload.setWorkOrder(req.getQryResult().getWorkOrder());
                payload.setForApprStatus(false); // i.e approval status has been changed to NEW
                payload.setFromChangeEvent(true);
                payload.setAuthorInfo(userInfo);
                payload.setBusinessUnit(req.getBusinessUnit());
                payload.setRoutingRev(req.getQryResult().getAuditTrailRevision() == null? 0: req.getQryResult().getAuditTrailRevision());
                payload.setWorkOrderRevision(req.getQryResult().getWorkOrderRevision());
                payload.setChangeEventNum(response.getWorkOrder().getChangeEventNum());
                payload.setHoldStepOrder(response.getWorkOrder().getHoldStepOrder());
                payload.setHoldStepOrderSub(response.getWorkOrder().getHoldStepOrderSub());
                pushNotificationService.publish(req.getBusinessUnit(), payload);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new WorkInstChangeEventResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/workInstCancelEvent", method = RequestMethod.PUT)
    public WorkInstChangeEventResponseDTO workInstCancelEvent(@RequestBody WorkInstChangeEventRequestDTO req) {
        WorkInstChangeEventResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                response = workOrderService.workInstCancelEvent(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new WorkInstChangeEventResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/workInstAtChangeEvent", method = RequestMethod.PUT)
    public WorkInstChangeEventResponseDTO workInstAtChangeEvent(@RequestBody WorkInstChangeEventRequestDTO req) {
        WorkInstChangeEventResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                response = workOrderService.workInstAtChangeEvent(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new WorkInstChangeEventResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "wo/workInstChangeEvents", method = RequestMethod.PUT)
    public WorkInstChangeEventResponseDTO workInstChangeEvents(@RequestBody ActiveWorkOrderRequestDTO req) {
        WorkInstChangeEventResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && StringUtils.isNotEmpty(req.getWorkOrder())) {
                response = workOrderService.workInstChangeEvents(req);
            } else {
                throw new IllegalArgumentException("Work Order is required");
            }
        } catch (NullPointerException n) {
            logger.error("Null Pointer Exception", n);
            response = new WorkInstChangeEventResponseDTO();
            response.setMessage("Null Pointer Exception");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new WorkInstChangeEventResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/workOrderPlanApprovalUpdate", method = RequestMethod.PUT)
    public WorkInstChangeEventResponseDTO workOrderPlanApprovalUpdate(@RequestBody WorkInstChangeEventRequestDTO req) {
        WorkInstChangeEventResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                response = workOrderService.workOrderPlanApprovalUpdate(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new WorkInstChangeEventResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/workOrderChangeCommentsSaveOrUpdate", method = RequestMethod.PUT)
    public WorkInstChangeEventResponseDTO workOrderChangeCommentsSaveOrUpdate(@RequestBody WorkInstChangeEventRequestDTO req) {
        WorkInstChangeEventResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = workOrderService.workOrderChangeCommentsSaveOrUpdate(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new WorkInstChangeEventResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "api/autoAssignCustSerialNumbers", method = RequestMethod.PUT)
    public SuccessDTO apiAssignCustSerialNumbers(@RequestBody WorkOrderRequestDTO req) {
        SuccessDTO response = null;
        //api call -> there is no loginId in request object
        try {
            if (req.validate()) {
                response = shopFloorService.apiAssignCustSerialNumbers(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new SuccessDTO();
            String message = e.getMessage();
            if (StringUtils.isEmpty(message)) {
                message = e.getClass().getName();
            }
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "wo/getGWorkOrderOperationStepList", method = RequestMethod.PUT)
    public GworkOrderOperationStepListResponseDTO getGWorkOrderOperationStepList(@RequestBody WoOpStepRelRequestDTO req) {
        GworkOrderOperationStepListResponseDTO response = new GworkOrderOperationStepListResponseDTO();
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                response = workOrderService.getGWorkOrderOperationStepList(req);
            }
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new GworkOrderOperationStepListResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "wo/getWorkOrderAssociatedPlan", method = RequestMethod.PUT)
    public WorkOrderAssociatedPlanResponseDTO getWorkOrderAssociatedPlan(@RequestBody WorkOrderAssociatedPlanRequestDTO req) {
        WorkOrderAssociatedPlanResponseDTO response = new WorkOrderAssociatedPlanResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmWorkOrder953", "SFEfrmGWorkOrders822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = workOrderService.getWorkOrderAssociatedPlan(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new WorkOrderAssociatedPlanResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "wo/updateWorkOrderHoldStep", method = RequestMethod.PUT)
    public WorkOrderResponseDTO updateWorkOrderHoldStep(@RequestBody UpdateWorkOrderHoldStepRequestDTO req) {
        WorkOrderResponseDTO response = new WorkOrderResponseDTO();
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                response = workOrderService.updateWorkOrderHoldStep(req);
                for(GWorkOrders workOrders : response.getUpdatedWorkOrderList()) {
                    WorkOrderUpdateNotificationDTO payload =
                            new WorkOrderUpdateNotificationDTO();
                    payload.setWorkOrder(workOrders.getWorkOrder());
                    payload.setForApprStatus(false);
                    payload.setFromChangeEvent(true);
                    payload.setAuthorInfo(userInfo);
                    payload.setBusinessUnit(workOrders.getBusinessUnit());
                    payload.setRoutingRev(workOrders.getAuditTrailRevision() == null? 0: workOrders.getAuditTrailRevision());
                    payload.setWorkOrderRevision(workOrders.getWorkOrderRevision());
                    payload.setChangeEventNum(workOrders.getChangeEventNum());
                    payload.setHoldStepOrder(workOrders.getHoldStepOrder());
                    payload.setHoldStepOrderSub(workOrders.getHoldStepOrderSub());
                    pushNotificationService.publish(workOrders.getBusinessUnit(), payload);
                }
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new WorkOrderResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

}
