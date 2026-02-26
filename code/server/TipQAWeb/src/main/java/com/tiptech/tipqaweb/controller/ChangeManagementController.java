// LINT_TAG 76368C5C199880956E9151B0AF304309DFB52DE8221A7E95DE4DD3EA1530D3E2
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.aspect.LoggableList;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CmListEscalationRequestDTO;
import com.tiptech.tipqadatamodel.dto.CmListForEscResponseDTO;
import com.tiptech.tipqadatamodel.dto.CmReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.CmTrackingReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.CmTypeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.CmTypeToRptTypeRelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.CmVoidListRequestDTO;
import com.tiptech.tipqadatamodel.dto.CmVoidListResponseDTO;
import com.tiptech.tipqadatamodel.dto.CmVoidRequestDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveCmEscalationDataRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.ApprovalGroupResponseDTO;
import com.tiptech.tipqaservices.dto.ChangeManagementRequestDTO;
import com.tiptech.tipqaservices.dto.ChangeManagementResponseDTO;
import com.tiptech.tipqaservices.dto.CmActionHistoryListRequestDTO;
import com.tiptech.tipqaservices.dto.CmActionHistoryListResponseDTO;
import com.tiptech.tipqaservices.dto.CmApprovalCommentsAttachRequestDTO;
import com.tiptech.tipqaservices.dto.CmApprovalCommentsAttachResponseDTO;
import com.tiptech.tipqaservices.dto.CmApprovalsCreateOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.CmApprovalsCreateOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.CmApprovalsListRequestDTO;
import com.tiptech.tipqaservices.dto.CmApprovalsListResponseDTO;
import com.tiptech.tipqaservices.dto.CmApprovalsListSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CmAuxiliaryDataResponseDTO;
import com.tiptech.tipqaservices.dto.CmChangeInfoForReportResponseDTO;
import com.tiptech.tipqaservices.dto.CmCreateOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.CmCreateOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.CmDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.CmEngChngReqRelListRequestDTO;
import com.tiptech.tipqaservices.dto.CmEngChngReqRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CmEngChngReqRelSaveDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.CmEngChngReqRelSaveDeleteResponseDTO;
import com.tiptech.tipqaservices.dto.CmListResponseDTO;
import com.tiptech.tipqaservices.dto.CmProcessReportDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.CmProcessReportListResponseDTO;
import com.tiptech.tipqaservices.dto.CmProcessReportUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CmProcessReportUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CmProcessStatusRequestDTO;
import com.tiptech.tipqaservices.dto.CmProcessToNextStatusRequestDTO;
import com.tiptech.tipqaservices.dto.CmReverseRequestDTO;
import com.tiptech.tipqaservices.dto.CmTaskPlanListRequestDTO;
import com.tiptech.tipqaservices.dto.CmTaskPlanListResponseDTO;
import com.tiptech.tipqaservices.dto.CmTaskPlanSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignCmRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.error.OptimisticLockException;
import com.tiptech.tipqaservices.service.ChangeManagementReportService;
import com.tiptech.tipqaservices.service.ChangeManagementService;
import com.tiptech.tipqaservices.service.CmProductQualityReportService;
import org.hibernate.StaleObjectStateException;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.ServletContext;
import jakarta.servlet.http.HttpSession;
import java.util.Map;

@RestController(value = "ChangeManagementController")
public class ChangeManagementController {

    final static Logger logger = LogManager.getLogger(ChangeManagementController.class);

    @Autowired
    private ChangeManagementService changeManagementService;

    @Autowired
    ServletContext context;

    @Autowired
    private CmProductQualityReportService cmProductQualityReportService;
    
    @Autowired
    private ChangeManagementReportService changeManagementReportService;

    @Autowired
    private HttpSession httpSession;

    @LoggableList
    @RequestMapping(value = "/cm/queryCmList", method = RequestMethod.PUT)
    public CmListResponseDTO queryCmList(@RequestBody QueryRequestDTO req) {
        CmListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmCmType1135", "CMfrmCmProcess1130"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = changeManagementService.queryCmList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new CmListResponseDTO();
            String message = StringUtils.isNotBlank(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/getCmActionHistoryList", method = RequestMethod.PUT)
    public CmActionHistoryListResponseDTO getCmActionHistoryList(@RequestBody CmActionHistoryListRequestDTO request) {
        CmActionHistoryListResponseDTO response = new CmActionHistoryListResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmCmProcess1130"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = changeManagementService.getCmActionHistoryList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
            response.setMessage(ex.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/createOrUpdate", method = RequestMethod.PUT)
    public CmCreateOrUpdateResponseDTO createOrUpdate(@RequestBody CmCreateOrUpdateRequestDTO req) {
        CmCreateOrUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmCmProcess1130", "CAfrmCaProcess1"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = changeManagementService.createOrUpdate(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (OptimisticLockException | StaleObjectStateException oe) {
            // Issue 2407204: Optimistic lock conflict - concurrent modification detected
            response = new CmCreateOrUpdateResponseDTO();
            logger.warn("Optimistic lock conflict in createOrUpdate for CM: {}", oe.getMessage());
            response.setMessage(oe.getMessage());
        } catch (Exception e) {
            response = new CmCreateOrUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/cm/getCmData", method = RequestMethod.PUT)
    public ChangeManagementResponseDTO getCmData(@RequestBody ChangeManagementRequestDTO request) {
        ChangeManagementResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmCmProcess1130"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = changeManagementService.getChangeManagementData(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChangeManagementResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/cm/getCmAuxiliaryData", method = RequestMethod.PUT)
    public CmAuxiliaryDataResponseDTO getCmAuxiliaryData(@RequestBody BaseRequestDTO request) {
        CmAuxiliaryDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmCmProcess1130"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = changeManagementService.getCmAuxiliaryData(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CmAuxiliaryDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/cm/delete", method = RequestMethod.PUT)
    public BaseDTO deleteApq(@RequestBody CmDeleteRequestDTO req) {
        BaseDTO response = new BaseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmCmProcess1130"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    changeManagementService.deleteCm(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new BaseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/cm/getCmTaskPlanList", method = RequestMethod.PUT)
    public CmTaskPlanListResponseDTO getCmTaskPlanList(@RequestBody CmTaskPlanListRequestDTO req) {
        CmTaskPlanListResponseDTO response = new CmTaskPlanListResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmCmProcess1130"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = changeManagementService.getCmTaskPlanList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/processToNextStatus", method = RequestMethod.PUT)
    public CmCreateOrUpdateResponseDTO processToNextStatus(@RequestBody CmProcessStatusRequestDTO req) {
        CmCreateOrUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmCmProcess1130"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = changeManagementService.processToNextStatus(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CmCreateOrUpdateResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/cm/saveCmTaskPlans", method = RequestMethod.PUT)
    public CmTaskPlanListResponseDTO saveCmTaskPlans(@RequestBody CmTaskPlanSaveRequestDTO req) {
        CmTaskPlanListResponseDTO response = new CmTaskPlanListResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmCmProcess1130"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = changeManagementService.saveCmTaskPlans(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "cm/getCmApprovalsList", method = RequestMethod.PUT)
    public CmApprovalsListResponseDTO getCmApprovalsList(@RequestBody CmApprovalsListRequestDTO request) {
        CmApprovalsListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmCmProcess1130"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = changeManagementService.getCmApprovalsList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new CmApprovalsListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "cm/createOrUpdateCmApproval", method = RequestMethod.PUT)
    public CmApprovalsCreateOrUpdateResponseDTO createOrUpdateCmApproval(@RequestBody CmApprovalsCreateOrUpdateRequestDTO request) {
        CmApprovalsCreateOrUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmCmProcess1130"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = changeManagementService.createOrUpdateCmApproval(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new CmApprovalsCreateOrUpdateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "cm/saveCmApprovalList", method = RequestMethod.PUT)
    public CmApprovalsListResponseDTO saveCmApprovalList(@RequestBody CmApprovalsListSaveRequestDTO request) {
        CmApprovalsListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmCmProcess1130"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = changeManagementService.saveCmApprovalList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new CmApprovalsListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "cm/updateCmApprovalCommentsAndAttach", method = RequestMethod.PUT)
    public CmApprovalCommentsAttachResponseDTO updateCmApprovalCommentsAndAttach(@RequestBody CmApprovalCommentsAttachRequestDTO request) {
        CmApprovalCommentsAttachResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmCmProcess1130"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = changeManagementService.updateCmApprovalCommentsAndAttach(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new CmApprovalCommentsAttachResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/getCmEngChngReqRelList", method = RequestMethod.PUT)
    public CmEngChngReqRelListResponseDTO getCmEngChngReqRelList(@RequestBody CmEngChngReqRelListRequestDTO req) {
        CmEngChngReqRelListResponseDTO response = new CmEngChngReqRelListResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmCmProcess1130"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = changeManagementService.getCmEngChngReqRelList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/saveDeleteCmEngChngReqRel", method = RequestMethod.PUT)
    public CmEngChngReqRelSaveDeleteResponseDTO saveDeleteCmEngChngReqRel(@RequestBody CmEngChngReqRelSaveDeleteRequestDTO req) {
        CmEngChngReqRelSaveDeleteResponseDTO response = new CmEngChngReqRelSaveDeleteResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmCmProcess1130"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = changeManagementService.saveDeleteEngChngReqRelRecord(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/reassignCmRecord", method = RequestMethod.PUT)
    public CmCreateOrUpdateResponseDTO reassignCmRecord(@RequestBody ReassignCmRequestDTO req) {
        CmCreateOrUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmCmProcess1130"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = changeManagementService.reassignCmRecord(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CmCreateOrUpdateResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "cm/getNextStatusAssignTo", method = RequestMethod.PUT)
    public @ResponseBody ApprovalGroupResponseDTO getNextStatusAssignTo(@RequestBody CmProcessToNextStatusRequestDTO req) {
        ApprovalGroupResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmCmProcess1130"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = changeManagementService.getNextStatusAssignTo(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ApprovalGroupResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "cm/getCmProcessReportList", method = RequestMethod.PUT)
    public CmProcessReportListResponseDTO getCmProcessReportList(@RequestBody BaseRequestDTO req) {
        CmProcessReportListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmCmProcess1130", "CMfrmCmProcessReportType1135"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = cmProductQualityReportService.getCmProcessReportList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CmProcessReportListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "cm/updateSaveCmProcessReportRecord", method = RequestMethod.PUT)
    public CmProcessReportUpdateSaveResponseDTO updateSaveCmProcessReportRecord(@RequestBody CmProcessReportUpdateSaveRequestDTO req) {
        CmProcessReportUpdateSaveResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmCmProcessReportType1135"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = cmProductQualityReportService.updateSaveCmProcessReportRecord(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CmProcessReportUpdateSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "cm/deleteCmProcessReportRecord", method = RequestMethod.PUT)
    public BaseDTO deleteCmProcessReportRecord(@RequestBody CmProcessReportDeleteRequestDTO req) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmCmProcessReportType1135"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = cmProductQualityReportService.deleteCmProcessReportRecord(req);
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

    @RequestMapping(value = "cm/getCmListForEscCm", method = RequestMethod.PUT)
    public CmListForEscResponseDTO getCmListForEscCm(@RequestBody CmListEscalationRequestDTO req) {
        CmListForEscResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmCmEscalation1134"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = changeManagementService.getCmListForEscCm(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CmListForEscResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "cm/getCmTypeListForEscCm", method = RequestMethod.PUT)
    public CmTypeListResponseDTO getCmTypeListForEscCm(@RequestBody BaseRequestDTO req) {
        CmTypeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmCmEscalation1134"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = changeManagementService.getCmTypeListForEscCm(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CmTypeListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "cm/saveCmEscalationData", method = RequestMethod.PUT)
    public CmListForEscResponseDTO saveCmEscalationData(@RequestBody SaveCmEscalationDataRequestDTO req) {
        CmListForEscResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmCmEscalation1134"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = changeManagementService.saveCmEscalationData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CmListForEscResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "cm/getCmVoidList", method = RequestMethod.PUT)
    public CmVoidListResponseDTO getCmVoidData(@RequestBody CmVoidListRequestDTO req) {
        CmVoidListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmVoidCm1134"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = changeManagementService.getCmVoidList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
            response = new CmVoidListResponseDTO();
            response.setMessage(ex.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "cm/voidCmDocument", method = RequestMethod.PUT)
    public ResultDTO voidCmDocument(@RequestBody CmVoidRequestDTO req) {
        ResultDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmVoidCm1134"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = changeManagementService.voidCmDocument(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            response = new ResultDTO();
            response.setSuccess(false);
            logger.error(ex.getMessage(), ex);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(ex.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/cm/reverseCmRecord", method = RequestMethod.PUT)
    public CmCreateOrUpdateResponseDTO reverseCmRecord(@RequestBody CmReverseRequestDTO req) {
        CmCreateOrUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmCmProcess1130"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = changeManagementService.reverseCmRecord(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            response = new CmCreateOrUpdateResponseDTO();
            logger.error(ex.getMessage(), ex);
            response.setMessage(ex.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "cm/cmProcessReport", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadCmProcessReport(@RequestBody CmReportRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmCmProcess1130"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    ReportResponseDTO attachment = changeManagementReportService.generateCmReportFromUI(req);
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

    @RequestMapping(value = "cm/getCmTypeToRptTypeRelList", method = RequestMethod.PUT)
    public CmTypeToRptTypeRelListResponseDTO getCmTypeToRptTypeRelList(@RequestBody BaseRequestDTO req) {
        CmTypeToRptTypeRelListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmCmProcess1130"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = changeManagementService.getCmTypeToRptTypeRelList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new CmTypeToRptTypeRelListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "cm/getChangeInfoForReport", method = RequestMethod.PUT)
    public CmChangeInfoForReportResponseDTO getCmChangeInfoForReport(@RequestBody BaseRequestDTO request) {
        CmChangeInfoForReportResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmCmTracking1131"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = changeManagementService.getCmChangeInfoForReport(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception ex) {
            logger.error(ex.getMessage(), ex);
            response = new CmChangeInfoForReportResponseDTO();
            response.setMessage(ex.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/getCmTrackingReport", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> getCmTrackingReport(@RequestBody CmTrackingReportRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        HttpHeaders headers = new HttpHeaders();
        byte[] contents = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmCmTracking1131"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                ReportResponseDTO reportResponse = changeManagementService.getCmTrackingReport(req);
                contents = reportResponse.getAttachment();

                headers.setContentType(MediaType.APPLICATION_PDF);
                String filename = reportResponse.getFilename();
                ContentDisposition contentDisposition = ContentDisposition.builder("inline").filename(filename).build();
                headers.setContentDisposition(contentDisposition);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);

            headers.setContentDispositionFormData("", "");
            contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }
 }
