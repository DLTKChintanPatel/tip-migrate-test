// LINT_TAG D01B67B551F3205F8407E74DC2235DB4D4E7A90910D366D4916D54B2FC32EFC5
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.aspect.LoggableList;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.FmeApprovalCommentsAttachRequestDTO;
import com.tiptech.tipqadatamodel.dto.FmeApprovalCommentsAttachResponseDTO;
import com.tiptech.tipqadatamodel.dto.FmeListEscalationRequestDTO;
import com.tiptech.tipqadatamodel.dto.FmeListForEscResponseDTO;
import com.tiptech.tipqadatamodel.dto.FmePwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.FmeReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.FmeSaveMemoRequestDTO;
import com.tiptech.tipqadatamodel.dto.FmeSaveMemoResponseDTO;
import com.tiptech.tipqadatamodel.dto.FmeTrackingReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.FmeTypeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.FmeTypeToRptTypeRelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.FmeVoidDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.FmeVoidDataResponseDTO;
import com.tiptech.tipqadatamodel.dto.FmeVoidRequestDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveFmeEscalationDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.FailureModeEffectsRequestDTO;
import com.tiptech.tipqaservices.dto.FailureModeEffectsResponseDTO;
import com.tiptech.tipqaservices.dto.FmeActionHistoryListRequestDTO;
import com.tiptech.tipqaservices.dto.FmeActionHistoryListResponseDTO;
import com.tiptech.tipqaservices.dto.FmeApprovalsCreateOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.FmeApprovalsCreateOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.FmeApprovalsListRequestDTO;
import com.tiptech.tipqaservices.dto.FmeApprovalsListResponseDTO;
import com.tiptech.tipqaservices.dto.FmeApprovalsListSaveRequestDTO;
import com.tiptech.tipqaservices.dto.FmeAuxiliaryDataResponseDTO;
import com.tiptech.tipqaservices.dto.FmeCreateOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.FmeCreateOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.FmeDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.FmeListResponseDTO;
import com.tiptech.tipqaservices.dto.FmeProcessReportDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.FmeProcessReportListResponseDTO;
import com.tiptech.tipqaservices.dto.FmeProcessReportUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.FmeProcessReportUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.FmeProcessStatusRequestDTO;
import com.tiptech.tipqaservices.dto.FmeReverseRequestDTO;
import com.tiptech.tipqaservices.dto.FmeTaskPlanListRequestDTO;
import com.tiptech.tipqaservices.dto.FmeTaskPlanListResponseDTO;
import com.tiptech.tipqaservices.dto.FmeTaskPlanSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignFmeRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.service.FailureModeEffectsReportService;
import com.tiptech.tipqaservices.service.FailureModeEffectsService;
import com.tiptech.tipqaservices.service.ReportService;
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

@RestController(value = "FailureModeEffectsController")
public class FailureModeEffectsController {

    final static Logger logger = LogManager.getLogger(FailureModeEffectsController.class);

    @Autowired
    private FailureModeEffectsService failureModeEffectsService;

    @Autowired
    private FailureModeEffectsReportService failureModeEffectsReportService;

    @Autowired
    ServletContext context;

    @Autowired
    ReportService reportService;

    @Autowired
    private HttpSession httpSession;

    @LoggableList
    @RequestMapping(value = "/fme/queryFmeList", method = RequestMethod.PUT)
    public FmeListResponseDTO queryFMEList(@RequestBody QueryRequestDTO req) {
        FmeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeProcess1098"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = failureModeEffectsService.queryFmeList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new FmeListResponseDTO();
            String message = StringUtils.isNotBlank(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/fme/createOrUpdate", method = RequestMethod.PUT)
    public FmeCreateOrUpdateResponseDTO createOrUpdate(@RequestBody FmeCreateOrUpdateRequestDTO req) {
        FmeCreateOrUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeProcess1098"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = failureModeEffectsService.createOrUpdate(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new FmeCreateOrUpdateResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/fme/delete", method = RequestMethod.PUT)
    public BaseDTO deleteFme(@RequestBody FmeDeleteRequestDTO req) {
        BaseDTO response = new BaseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeProcess1098"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    failureModeEffectsService.deleteFme(req);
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

    @RequestMapping(value = "/fme/getFmeData", method = RequestMethod.PUT)
    public FailureModeEffectsResponseDTO getFmeData(@RequestBody FailureModeEffectsRequestDTO request) {
        FailureModeEffectsResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeProcess1098"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = failureModeEffectsService.getFailureModeEffectsData(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new FailureModeEffectsResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/fme/getFmeAuxiliaryData", method = RequestMethod.PUT)
    public FmeAuxiliaryDataResponseDTO getFmeAuxiliaryData(@RequestBody BaseRequestDTO request) {
        FmeAuxiliaryDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeProcess1098"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = failureModeEffectsService.getFmeAuxiliaryData(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new FmeAuxiliaryDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "fme/getFmeVoidData", method = RequestMethod.PUT)
    public FmeVoidDataResponseDTO getFmeVoidData(@RequestBody FmeVoidDataRequestDTO req) {
        FmeVoidDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeVoid1108"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = failureModeEffectsService.getFmeVoidData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new FmeVoidDataResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "fme/voidFmeDocument", method = RequestMethod.PUT)
    public ResultDTO voidFmeDocument(@RequestBody FmeVoidRequestDTO req) {
        ResultDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeVoid1108"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = failureModeEffectsService.voidFmeDocument(req);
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

    @RequestMapping(value = "/fme/getFmeTrackingReport", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> getFmeTrackingReport(@RequestBody FmeTrackingReportRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeTracking1100"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                ReportResponseDTO attachment = failureModeEffectsService.getFmeTrackingReport(req);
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

    @RequestMapping(value = "fme/getFmeListForEscFme", method = RequestMethod.PUT)
    public FmeListForEscResponseDTO getFmeListForEscFme(@RequestBody FmeListEscalationRequestDTO req) {
        FmeListForEscResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeEscalation1108"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = failureModeEffectsService.getFmeListForEscFme(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new FmeListForEscResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "fme/getFmeTypeListForEscFme", method = RequestMethod.PUT)
    public FmeTypeListResponseDTO getFmeTypeListForEscFme(@RequestBody BaseRequestDTO req) {
        FmeTypeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeEscalation1108"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = failureModeEffectsService.getFmeTypeListForEscFme(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new FmeTypeListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "fme/saveFmeEscalationData", method = RequestMethod.PUT)
    public FmeListForEscResponseDTO saveFmeEscalationData(@RequestBody SaveFmeEscalationDataRequestDTO req) {
        FmeListForEscResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeEscalation1108"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = failureModeEffectsService.saveFmeEscalationData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new FmeListForEscResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }
   
    @RequestMapping(value = "fme/getFmeProcessReportList", method = RequestMethod.PUT)
    public FmeProcessReportListResponseDTO getFmeProcessReportList(@RequestBody BaseRequestDTO req) {
        FmeProcessReportListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeProcess1098", "FMEfrmFmeProcessReportType1111", "FMEfrmFmeType"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = failureModeEffectsReportService.getFmeProcessReportList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new FmeProcessReportListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "fme/updateSaveFmeProcessReportRecord", method = RequestMethod.PUT)
    public FmeProcessReportUpdateSaveResponseDTO updateSaveFmeProcessReportRecord(@RequestBody FmeProcessReportUpdateSaveRequestDTO req) {
        FmeProcessReportUpdateSaveResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeProcessReportType1111"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = failureModeEffectsReportService.updateSaveFmeProcessReportRecord(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new FmeProcessReportUpdateSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "fme/deleteFmeProcessReportRecord", method = RequestMethod.PUT)
    public BaseDTO deleteFmeProcessReportRecord(@RequestBody FmeProcessReportDeleteRequestDTO req) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeProcessReportType1111"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = failureModeEffectsReportService.deleteFmeProcessReportRecord(req);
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
    @RequestMapping(value = "/fme/processToNextStatus", method = RequestMethod.PUT)
    public FmeCreateOrUpdateResponseDTO processToNextStatus(@RequestBody FmeProcessStatusRequestDTO req) {
        FmeCreateOrUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeProcess1098"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = failureModeEffectsService.processToNextStatus(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new FmeCreateOrUpdateResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    @RequestMapping(value = "/fme/reassignFmeRecord", method = RequestMethod.PUT)
    public FmeCreateOrUpdateResponseDTO reassignFmeRecord(@RequestBody ReassignFmeRequestDTO req) {
        FmeCreateOrUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeProcess1098"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = failureModeEffectsService.reassignFmeRecord(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new FmeCreateOrUpdateResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    @RequestMapping(value = "/fme/reverseFmeRecord", method = RequestMethod.PUT)
    public FmeCreateOrUpdateResponseDTO reverseFmeRecord(@RequestBody FmeReverseRequestDTO req) {
        FmeCreateOrUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeProcess1098"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = failureModeEffectsService.reverseFmeRecord(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new FmeCreateOrUpdateResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "fme/getFmeApprovalsList", method = RequestMethod.PUT)
    public FmeApprovalsListResponseDTO getFmeApprovalsList(@RequestBody FmeApprovalsListRequestDTO request) {
        FmeApprovalsListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeProcess1098"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = failureModeEffectsService.getFmeApprovalsList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new FmeApprovalsListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "fme/saveApprovalList", method = RequestMethod.PUT)
    public FmeApprovalsListResponseDTO saveApprovalList(@RequestBody FmeApprovalsListSaveRequestDTO request) {
        FmeApprovalsListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeProcess1098"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = failureModeEffectsService.saveApprovalList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new FmeApprovalsListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }


    @RequestMapping(value = "fme/createOrUpdateFmeApproval", method = RequestMethod.PUT)
    public FmeApprovalsCreateOrUpdateResponseDTO createOrUpdateFmeApproval(@RequestBody FmeApprovalsCreateOrUpdateRequestDTO request) {
        FmeApprovalsCreateOrUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeProcess1098"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = failureModeEffectsService.createOrUpdateFmeApproval(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new FmeApprovalsCreateOrUpdateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "fme/updateFmeApprovalCommentsAndAttach", method = RequestMethod.PUT)
    public FmeApprovalCommentsAttachResponseDTO updateFmeApprovalCommentsAndAttach(@RequestBody FmeApprovalCommentsAttachRequestDTO request) {
        FmeApprovalCommentsAttachResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeProcess1098"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = failureModeEffectsService.updateFmeApprovalCommentsAndAttach(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new FmeApprovalCommentsAttachResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "fme/getFmeTaskPlanList", method = RequestMethod.PUT)
    public FmeTaskPlanListResponseDTO getFmeTaskPlanList(@RequestBody FmeTaskPlanListRequestDTO req) {
        FmeTaskPlanListResponseDTO response = new FmeTaskPlanListResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeProcess1098"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = failureModeEffectsService.getFmeTaskPlanList(req);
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

    @RequestMapping(value = "fme/saveFmeTaskPlans", method = RequestMethod.PUT)
    public FmeTaskPlanListResponseDTO saveFmeTaskPlans(@RequestBody FmeTaskPlanSaveRequestDTO req) {
        FmeTaskPlanListResponseDTO response = new FmeTaskPlanListResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeProcess1098","CAfrmCaProcess1"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = failureModeEffectsService.saveFmeTaskPlans(req);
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

    @RequestMapping(value = "fme/getFmeActionHistoryList", method = RequestMethod.PUT)
    public FmeActionHistoryListResponseDTO getFmeActionHistoryList(@RequestBody FmeActionHistoryListRequestDTO request) {
        FmeActionHistoryListResponseDTO response = new FmeActionHistoryListResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeProcess1098"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = failureModeEffectsService.getFmeActionHistoryList(request);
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

    @RequestMapping(value = "fme/getFmeTypeToRptTypeRelList", method = RequestMethod.PUT)
    public FmeTypeToRptTypeRelListResponseDTO getFmeTypeToRptTypeRelList(@RequestBody BaseRequestDTO req) {
        FmeTypeToRptTypeRelListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeProcess1098"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = failureModeEffectsService.getFmeTypeToRptTypeRelList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new FmeTypeToRptTypeRelListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "fme/fmeProcessReport", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadFmeProcessReport(@RequestBody FmeReportRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeProcess1098"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    ReportResponseDTO attachment = failureModeEffectsReportService.generateFmeReportFromUI(req);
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
    @RequestMapping(value = "fme/pwAdmin", method = RequestMethod.PUT)
    public @ResponseBody
    FmePwAdminResponseDTO getPwAdmin(@RequestBody pwAdminRequestDTO req) {
        FmePwAdminResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                response = failureModeEffectsService.getPwAdmin(req);
            }
        } catch (Exception e) {
            response = new FmePwAdminResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "fme/saveMemo", method = RequestMethod.PUT)
    public @ResponseBody
    FmeSaveMemoResponseDTO saveMemo(@RequestBody FmeSaveMemoRequestDTO req) {
        FmeSaveMemoResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeProcess1098", "RSKfrmRskProcess1114"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = failureModeEffectsService.saveMemo(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new FmeSaveMemoResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

//    @RequestMapping(value = "/exportGanttChart", method = RequestMethod.PUT)
//    public ResponseEntity<byte[]> exportGanttChart(@RequestBody GanttChartExportRequestDTO req) {
//        ResponseEntity<byte[]> response = null;
//        try {
//            ReportResponseDTO attachment = reportService.exportGanttChart(req);
//            byte[] contents = attachment.getAttachment();
//            HttpHeaders headers = new HttpHeaders();
//            headers.setContentType(MediaType.APPLICATION_PDF);
//            String filename = attachment.getFilename();
//            ContentDisposition contentDisposition = ContentDisposition.builder("inline").filename(filename).build();
//            headers.setContentDisposition(contentDisposition);
//            headers.add("Access-Control-Expose-Headers", "Content-Disposition");
//            headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
//            response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            HttpHeaders headers = new HttpHeaders();
//            headers.setContentDispositionFormData("", "");
//            byte[] contents = new byte[0];
//            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
//        }
//        return response;
//    }
 }
