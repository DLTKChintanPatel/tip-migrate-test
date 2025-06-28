// LINT_TAG 4C49EE13C9567EC85DEFB2EADF36A9D777AC7F9389913F3FDE67AB122A5D2151
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.aspect.LoggableList;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.PotentialAreasOfImpactRequestDTO;
import com.tiptech.tipqadatamodel.dto.PotentialAreasOfImpactSaveUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.PotentialAreasOfImpactSaveUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskApprovalCommentsAttachRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskApprovalCommentsAttachResponseDTO;
import com.tiptech.tipqadatamodel.dto.RskListEscalationRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskListForEscResponseDTO;
import com.tiptech.tipqadatamodel.dto.RskPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.RskReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskTrackingReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeToRptTypeRelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RskVoidDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskVoidDataResponseDTO;
import com.tiptech.tipqadatamodel.dto.RskVoidRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveRskEscalationDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.PotentialAreasOfImpactResponseDTO;
import com.tiptech.tipqaservices.dto.ReassignRskRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.dto.RiskManagementRequestDTO;
import com.tiptech.tipqaservices.dto.RiskManagementResponseDTO;
import com.tiptech.tipqaservices.dto.RskActionHistoryListRequestDTO;
import com.tiptech.tipqaservices.dto.RskActionHistoryListResponseDTO;
import com.tiptech.tipqaservices.dto.RskApprovalListSaveRequestDTO;
import com.tiptech.tipqaservices.dto.RskApprovalsCreateOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.RskApprovalsCreateOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.RskApprovalsListRequestDTO;
import com.tiptech.tipqaservices.dto.RskApprovalsListResponseDTO;
import com.tiptech.tipqaservices.dto.RskApprovalsListSaveRequestDTO;
import com.tiptech.tipqaservices.dto.RskAuxiliaryDataResponseDTO;
import com.tiptech.tipqaservices.dto.RskCreateOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.RskCreateOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.RskDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.RskListResponseDTO;
import com.tiptech.tipqaservices.dto.RskProcessReportDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.RskProcessReportListResponseDTO;
import com.tiptech.tipqaservices.dto.RskProcessReportUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.RskProcessReportUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.RskProcessStatusRequestDTO;
import com.tiptech.tipqaservices.dto.RskReverseRequestDTO;
import com.tiptech.tipqaservices.dto.RskTaskPlanListRequestDTO;
import com.tiptech.tipqaservices.dto.RskTaskPlanListResponseDTO;
import com.tiptech.tipqaservices.dto.RskTaskPlanSaveRequestDTO;
import com.tiptech.tipqaservices.service.ReportService;
import com.tiptech.tipqaservices.service.RiskManagementReportService;
import com.tiptech.tipqaservices.service.RiskManagementService;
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
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

@RestController(value = "RiskManagementController")
public class RiskManagementController {

    final static Logger logger = LogManager.getLogger(RiskManagementController.class);

    @Autowired
    private RiskManagementService riskManagementService;

    @Autowired
    private RiskManagementReportService riskManagementReportService;

    @Autowired
    ServletContext context;

    @Autowired
    ReportService reportService;

    @Autowired
    private HttpSession httpSession;

    @LoggableList
    @RequestMapping(value = "/rsk/queryRskList", method = RequestMethod.PUT)
    public RskListResponseDTO queryRSKList(@RequestBody QueryRequestDTO req) {
        RskListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskProcess1114"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = riskManagementService.queryRskList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new RskListResponseDTO();
            String message = StringUtils.isNotBlank(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/rsk/createOrUpdate", method = RequestMethod.PUT)
    public RskCreateOrUpdateResponseDTO createOrUpdate(@RequestBody RskCreateOrUpdateRequestDTO req) {
        RskCreateOrUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskProcess1114"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = riskManagementService.createOrUpdate(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new RskCreateOrUpdateResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/rsk/delete", method = RequestMethod.PUT)
    public BaseDTO deleteRsk(@RequestBody RskDeleteRequestDTO req) {
        BaseDTO response = new BaseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskProcess1114"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    riskManagementService.deleteRsk(req);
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

    @RequestMapping(value = "/rsk/getRiskManagementData", method = RequestMethod.PUT)
    public RiskManagementResponseDTO getRskData(@RequestBody RiskManagementRequestDTO request) {
        RiskManagementResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskProcess1114"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = riskManagementService.getRiskManagementData(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new RiskManagementResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/rsk/getRskAuxiliaryData", method = RequestMethod.PUT)
    public RskAuxiliaryDataResponseDTO getRskAuxiliaryData(@RequestBody BaseRequestDTO request) {
        RskAuxiliaryDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskProcess1114"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = riskManagementService.getRskAuxiliaryData(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new RskAuxiliaryDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "rsk/getRskVoidData", method = RequestMethod.PUT)
    public RskVoidDataResponseDTO getRskVoidData(@RequestBody RskVoidDataRequestDTO req) {
        RskVoidDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskVoid1121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = riskManagementService.getRskVoidData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new RskVoidDataResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "rsk/voidRskDocument", method = RequestMethod.PUT)
    public ResultDTO voidRskDocument(@RequestBody RskVoidRequestDTO req) {
        ResultDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskVoid1121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = riskManagementService.voidRskDocument(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ResultDTO();
            response.setSuccess(false);
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/rsk/getRskTrackingReport", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> getRskTrackingReport(@RequestBody RskTrackingReportRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRiskTracking1116"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                ReportResponseDTO attachment = riskManagementService.getRskTrackingReport(req);
                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_PDF);
                String filename = attachment.getFilename();
                ContentDisposition contentDisposition = ContentDisposition.builder("inline").filename(filename).build();
                headers.setContentDisposition(contentDisposition);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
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

    @RequestMapping(value = "rsk/getRskListForEscRsk", method = RequestMethod.PUT)
    public RskListForEscResponseDTO getRskListForEscRsk(@RequestBody RskListEscalationRequestDTO req) {
        RskListForEscResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskEscalation1121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = riskManagementService.getRskListForEscRsk(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new RskListForEscResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "rsk/getRskTypeListForEscRsk", method = RequestMethod.PUT)
    public RskTypeListResponseDTO getRskTypeListForEscRsk(@RequestBody BaseRequestDTO req) {
        RskTypeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskEscalation1121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = riskManagementService.getRskTypeListForEscRsk(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new RskTypeListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "rsk/saveRskEscalationData", method = RequestMethod.PUT)
    public RskListForEscResponseDTO saveRskEscalationData(@RequestBody SaveRskEscalationDataRequestDTO req) {
        RskListForEscResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskEscalation1121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = riskManagementService.saveRskEscalationData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new RskListForEscResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }
   
    @RequestMapping(value = "rsk/getRskProcessReportList", method = RequestMethod.PUT)
    public RskProcessReportListResponseDTO getRskProcessReportList(@RequestBody BaseRequestDTO req) {
        RskProcessReportListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskProcess1114", "RSKfrmRskProcessReportType1124", "RSKfrmRskType1124"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = riskManagementReportService.getRskProcessReportList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RskProcessReportListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "rsk/updateSaveRskProcessReportRecord", method = RequestMethod.PUT)
    public RskProcessReportUpdateSaveResponseDTO updateSaveRskProcessReportRecord(@RequestBody RskProcessReportUpdateSaveRequestDTO req) {
        RskProcessReportUpdateSaveResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskProcessReportType1124"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = riskManagementReportService.updateSaveRskProcessReportRecord(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RskProcessReportUpdateSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "rsk/deleteRskProcessReportRecord", method = RequestMethod.PUT)
    public BaseDTO deleteRskProcessReportRecord(@RequestBody RskProcessReportDeleteRequestDTO req) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskProcessReportType1124"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = riskManagementReportService.deleteRskProcessReportRecord(req);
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
    @RequestMapping(value = "/rsk/processToNextStatus", method = RequestMethod.PUT)
    public RskCreateOrUpdateResponseDTO processToNextStatus(@RequestBody RskProcessStatusRequestDTO req) {
        RskCreateOrUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskProcess1114"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = riskManagementService.processToNextStatus(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new RskCreateOrUpdateResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    @RequestMapping(value = "/rsk/reassignRskRecord", method = RequestMethod.PUT)
    public RskCreateOrUpdateResponseDTO reassignRskRecord(@RequestBody ReassignRskRequestDTO req) {
        RskCreateOrUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskProcess1114"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = riskManagementService.reassignRskRecord(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new RskCreateOrUpdateResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    @RequestMapping(value = "/rsk/reverseRskRecord", method = RequestMethod.PUT)
    public RskCreateOrUpdateResponseDTO reverseRskRecord(@RequestBody RskReverseRequestDTO req) {
        RskCreateOrUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskProcess1114"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = riskManagementService.reverseRskRecord(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new RskCreateOrUpdateResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "rsk/getRskApprovalsList", method = RequestMethod.PUT)
    public RskApprovalsListResponseDTO getRskApprovalsList(@RequestBody RskApprovalsListRequestDTO request) {
        RskApprovalsListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskProcess1114"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = riskManagementService.getRskApprovalsList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new RskApprovalsListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "rsk/saveApprovalList", method = RequestMethod.PUT)
    public RskApprovalsListResponseDTO saveApprovalList(@RequestBody RskApprovalsListSaveRequestDTO request) {
        RskApprovalsListResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (request != null && request.validate()) {
                response = riskManagementService.saveApprovalList(request);
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new RskApprovalsListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }


    @RequestMapping(value = "rsk/createOrUpdateRskApproval", method = RequestMethod.PUT)
    public RskApprovalsCreateOrUpdateResponseDTO createOrUpdateRskApproval(@RequestBody RskApprovalsCreateOrUpdateRequestDTO request) {
        RskApprovalsCreateOrUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskProcess1114"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = riskManagementService.createOrUpdateRskApproval(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new RskApprovalsCreateOrUpdateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "rsk/updateRskApprovalCommentsAndAttach", method = RequestMethod.PUT)
    public RskApprovalCommentsAttachResponseDTO updateRskApprovalCommentsAndAttach(@RequestBody RskApprovalCommentsAttachRequestDTO request) {
        RskApprovalCommentsAttachResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskProcess1114"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = riskManagementService.updateRskApprovalCommentsAndAttach(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new RskApprovalCommentsAttachResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "rsk/getRskTaskPlanList", method = RequestMethod.PUT)
    public RskTaskPlanListResponseDTO getRskTaskPlanList(@RequestBody RskTaskPlanListRequestDTO req) {
        RskTaskPlanListResponseDTO response = new RskTaskPlanListResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskProcess1114", "RSKfrmRskType1124"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = riskManagementService.getRskTaskPlanList(req);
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

    @RequestMapping(value = "rsk/saveRskTaskPlans", method = RequestMethod.PUT)
    public RskTaskPlanListResponseDTO saveRskTaskPlans(@RequestBody RskTaskPlanSaveRequestDTO req) {
        RskTaskPlanListResponseDTO response = new RskTaskPlanListResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaProcess1", "RSKfrmRskProcess1114"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = riskManagementService.saveRskTaskPlans(req);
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

    @RequestMapping(value = "rsk/getRskActionHistoryList", method = RequestMethod.PUT)
    public RskActionHistoryListResponseDTO getRskActionHistoryList(@RequestBody RskActionHistoryListRequestDTO request) {
        RskActionHistoryListResponseDTO response = new RskActionHistoryListResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskProcess1114"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = riskManagementService.getRskActionHistoryList(request);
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

    @RequestMapping(value = "rsk/getRskTypeToRptTypeRelList", method = RequestMethod.PUT)
    public RskTypeToRptTypeRelListResponseDTO getRskTypeToRptTypeRelList(@RequestBody BaseRequestDTO req) {
        RskTypeToRptTypeRelListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskProcess1114"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = riskManagementService.getRskTypeToRptTypeRelList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new RskTypeToRptTypeRelListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "rsk/rskProcessReport", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadRskProcessReport(@RequestBody RskReportRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskProcess1114"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    ReportResponseDTO attachment = riskManagementReportService.generateRskReportFromUI(req);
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
    @RequestMapping(value = "rsk/pwAdmin", method = RequestMethod.PUT)
    public @ResponseBody
    RskPwAdminResponseDTO getPwAdmin(@RequestBody pwAdminRequestDTO req) {
        RskPwAdminResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskProcess1114", "ACfrmGMotd326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = riskManagementService.getPwAdmin(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new RskPwAdminResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/rsk/getPotentialAreasOfImpactList", method = RequestMethod.PUT)
    public PotentialAreasOfImpactResponseDTO getPotentialAreasOfImpactList(@RequestBody PotentialAreasOfImpactRequestDTO req) {
        PotentialAreasOfImpactResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskPotentialAreasOfImpact1119", "RSKfrmRskProcess1114", "RSKfrmRskType1124"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = riskManagementService.getPotentialAreasOfImpactList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new PotentialAreasOfImpactResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "rsk/saveUpdateRskPotentialAreasOfImpactRecord", method = RequestMethod.PUT)
    public PotentialAreasOfImpactSaveUpdateResponseDTO saveUpdateRskTypePotentialAreasOfImpactRecord(@RequestBody PotentialAreasOfImpactSaveUpdateRequestDTO request) {
        PotentialAreasOfImpactSaveUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskPotentialAreasOfImpact1119"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = riskManagementService.saveUpdateRskPotentialAreasOfImpactRecord(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new PotentialAreasOfImpactSaveUpdateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "rsk/saveRskApprovalList", method = RequestMethod.PUT)
    public RskApprovalsListResponseDTO saveRskApprovalList(@RequestBody RskApprovalListSaveRequestDTO request) {
        RskApprovalsListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskProcess1114"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = riskManagementService.saveApprovalList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new RskApprovalsListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
