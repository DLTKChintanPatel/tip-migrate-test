// LINT_TAG FDB58F6C9EF2F7E4C669D1B803198BAA65301035AD9D8A8D9E7C5183CCF8511A
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.aspect.LoggableList;
import com.tiptech.tipqadatamodel.dto.ApqApprovalCommentsAttachRequestDTO;
import com.tiptech.tipqadatamodel.dto.ApqApprovalCommentsAttachResponseDTO;
import com.tiptech.tipqadatamodel.dto.ApqListEscalationRequestDTO;
import com.tiptech.tipqadatamodel.dto.ApqListForEscResponseDTO;
import com.tiptech.tipqadatamodel.dto.ApqPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.ApqReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.ApqTrackingReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.ApqTypeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ApqTypeToRptTypeRelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ApqVoidDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.ApqVoidDataResponseDTO;
import com.tiptech.tipqadatamodel.dto.ApqVoidRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveApqEscalationDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.AdvProductQualityRequestDTO;
import com.tiptech.tipqaservices.dto.AdvProductQualityResponseDTO;
import com.tiptech.tipqaservices.dto.ApqActionHistoryListRequestDTO;
import com.tiptech.tipqaservices.dto.ApqActionHistoryListResponseDTO;
import com.tiptech.tipqaservices.dto.ApqApprovalsCreateOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ApqApprovalsCreateOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ApqApprovalsListRequestDTO;
import com.tiptech.tipqaservices.dto.ApqApprovalsListResponseDTO;
import com.tiptech.tipqaservices.dto.ApqApprovalsListSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ApqAuxiliaryDataResponseDTO;
import com.tiptech.tipqaservices.dto.ApqCreateOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ApqCreateOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ApqDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ApqListResponseDTO;
import com.tiptech.tipqaservices.dto.ApqProcessReportDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ApqProcessReportListResponseDTO;
import com.tiptech.tipqaservices.dto.ApqProcessReportUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ApqProcessReportUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.ApqProcessStatusRequestDTO;
import com.tiptech.tipqaservices.dto.ApqReverseRequestDTO;
import com.tiptech.tipqaservices.dto.ApqTaskPlanListRequestDTO;
import com.tiptech.tipqaservices.dto.ApqTaskPlanListResponseDTO;
import com.tiptech.tipqaservices.dto.ApqTaskPlanSaveRequestDTO;
import com.tiptech.tipqaservices.dto.GanttChartExportRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignApqRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.service.AdvProductQualityReportService;
import com.tiptech.tipqaservices.service.AdvProductQualityService;
import com.tiptech.tipqaservices.service.ReportService;
import org.apache.commons.lang.StringUtils;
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

import javax.servlet.ServletContext;
import javax.servlet.http.HttpSession;
import java.io.ByteArrayOutputStream;
import java.io.ObjectOutputStream;
import java.util.Map;

@RestController(value = "AdvProductQualityController")
public class AdvProductQualityController {

    final static Logger logger = LogManager.getLogger(AdvProductQualityController.class);

    @Autowired
    private AdvProductQualityService advProductQualityService;

    @Autowired
    private AdvProductQualityReportService advProductQualityReportService;

    @Autowired
    ServletContext context;

    @Autowired
    ReportService reportService;

    @Autowired
    HttpSession httpSession;


    @LoggableList
    @RequestMapping(value = "/apq/queryApqList", method = RequestMethod.PUT)
    public ApqListResponseDTO queryAPQList(@RequestBody QueryRequestDTO req) {
        ApqListResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("APQfrmApqProcess1075")) ? menuAccessMap.get("APQfrmApqProcess1075").getAccessType() : null)) {
                if (req != null && req.validate()) {
                    response = advProductQualityService.queryApqList(req);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new ApqListResponseDTO();
            String message = StringUtils.isNotBlank(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/apq/createOrUpdate", method = RequestMethod.PUT)
    public ApqCreateOrUpdateResponseDTO createOrUpdate(@RequestBody ApqCreateOrUpdateRequestDTO req) {
        ApqCreateOrUpdateResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("APQfrmApqProcess1075")) ? menuAccessMap.get("APQfrmApqProcess1075").getAccessType() : null)) {
                if (req != null && req.validate()) {
                    response = advProductQualityService.createOrUpdate(req);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ApqCreateOrUpdateResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/apq/delete", method = RequestMethod.PUT)
    public BaseDTO deleteApq(@RequestBody ApqDeleteRequestDTO req) {
        BaseDTO response = new BaseDTO();

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("APQfrmApqProcess1075")) ? menuAccessMap.get("APQfrmApqProcess1075").getAccessType() : null)) {
                if (req != null && req.validate()) {
                    advProductQualityService.deleteApq(req);
                }
            } else {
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

    @RequestMapping(value = "/apq/getApqData", method = RequestMethod.PUT)
    public AdvProductQualityResponseDTO getApqData(@RequestBody AdvProductQualityRequestDTO request) {
        AdvProductQualityResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("APQfrmApqProcess1075")) ? menuAccessMap.get("APQfrmApqProcess1075").getAccessType() : null)) {
                if (request != null && request.validate()) {
                    response = advProductQualityService.getAdvProductQualityData(request);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new AdvProductQualityResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/apq/getApqAuxiliaryData", method = RequestMethod.PUT)
    public ApqAuxiliaryDataResponseDTO getApqAuxiliaryData(@RequestBody BaseRequestDTO request) {
        ApqAuxiliaryDataResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("APQfrmApqProcess1075")) ? menuAccessMap.get("APQfrmApqProcess1075").getAccessType() : null)) {
                if (request != null && request.validate()) {
                    response = advProductQualityService.getApqAuxiliaryData(request);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ApqAuxiliaryDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "apq/getApqVoidData", method = RequestMethod.PUT)
    public ApqVoidDataResponseDTO getApqVoidData(@RequestBody ApqVoidDataRequestDTO req) {
        ApqVoidDataResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("APQfrmApqVoid1079")) ? menuAccessMap.get("APQfrmApqVoid1079").getAccessType() : null)) {
                if (req != null) {
                    response = advProductQualityService.getApqVoidData(req);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new ApqVoidDataResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "apq/voidApqDocument", method = RequestMethod.PUT)
    public ResultDTO voidApqDocument(@RequestBody ApqVoidRequestDTO req) {
        ResultDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("APQfrmApqVoid1079")) ? menuAccessMap.get("APQfrmApqVoid1079").getAccessType() : null)) {
                if (req != null && req.validate()) {
                    response = advProductQualityService.voidApqDocument(req);
                }
            } else {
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

    @RequestMapping(value = "/apq/getApqTrackingReport", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> getApqTrackingReport(@RequestBody ApqTrackingReportRequestDTO req) {
        ResponseEntity<byte[]> response = null;

//        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            // TODO TWJ-9437 - Fairly certain this is unused.
//            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
//                    (menuAccessMap != null && menuAccessMap.containsKey("")) ? menuAccessMap.get("").getAccessType() : null)) {
                ByteArrayOutputStream bos = new ByteArrayOutputStream();
                ObjectOutputStream out = null;
                ReportResponseDTO attachment = advProductQualityService.getApqTrackingReport(req);
                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_PDF);
                String filename = attachment.getFilename();
                ContentDisposition contentDisposition = ContentDisposition.builder("inline").filename(filename).build();
                headers.setContentDisposition(contentDisposition);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
//            } else {
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }

    @RequestMapping(value = "apq/getApqListForEscApq", method = RequestMethod.PUT)
    public ApqListForEscResponseDTO getApqListForEscApq(@RequestBody ApqListEscalationRequestDTO req) {
        ApqListForEscResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("APQfrmApqEscalation1079")) ? menuAccessMap.get("APQfrmApqEscalation1079").getAccessType() : null)) {
                if (req != null && req.validate()) {
                    response = advProductQualityService.getApqListForEscApq(req);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ApqListForEscResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "apq/getApqTypeListForEscApq", method = RequestMethod.PUT)
    public ApqTypeListResponseDTO getApqTypeListForEscApq(@RequestBody BaseRequestDTO req) {
        ApqTypeListResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("APQfrmApqEscalation1079")) ? menuAccessMap.get("APQfrmApqEscalation1079").getAccessType() : null)) {
                if (req != null && req.validate()) {
                    response = advProductQualityService.getApqTypeListForEscApq(req);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ApqTypeListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "apq/saveApqEscalationData", method = RequestMethod.PUT)
    public ApqListForEscResponseDTO saveApqEscalationData(@RequestBody SaveApqEscalationDataRequestDTO req) {
        ApqListForEscResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("APQfrmApqEscalation1079")) ? menuAccessMap.get("APQfrmApqEscalation1079").getAccessType() : null)) {
                if (req != null && req.validate()) {
                    response = advProductQualityService.saveApqEscalationData(req);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ApqListForEscResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }
   
    @RequestMapping(value = "apq/getApqProcessReportList", method = RequestMethod.PUT)
    public ApqProcessReportListResponseDTO getApqProcessReportList(@RequestBody BaseRequestDTO req) {
        ApqProcessReportListResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            String[] menuAccessMapValues = { "APQfrmApqProcess1075", "APQfrmApqPrcessReport1080", "APQfrmApqType1080" };
            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = advProductQualityReportService.getApqProcessReportList(req);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ApqProcessReportListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "apq/updateSaveApqProcessReportRecord", method = RequestMethod.PUT)
    public ApqProcessReportUpdateSaveResponseDTO updateSaveApqProcessReportRecord(@RequestBody ApqProcessReportUpdateSaveRequestDTO req) {
        ApqProcessReportUpdateSaveResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("APQfrmApqPrcessReport1080")) ? menuAccessMap.get("APQfrmApqPrcessReport1080").getAccessType() : null)) {
                if (req != null && req.validate()) {
                    response = advProductQualityReportService.updateSaveApqProcessReportRecord(req);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ApqProcessReportUpdateSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "apq/deleteApqProcessReportRecord", method = RequestMethod.PUT)
    public BaseDTO deleteApqProcessReportRecord(@RequestBody ApqProcessReportDeleteRequestDTO req) {
        BaseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("APQfrmApqPrcessReport1080")) ? menuAccessMap.get("APQfrmApqPrcessReport1080").getAccessType() : null)) {
                if (req != null && req.validate()) {
                    response = advProductQualityReportService.deleteApqProcessReportRecord(req);
                }
            } else {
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
    @RequestMapping(value = "/apq/processToNextStatus", method = RequestMethod.PUT)
    public ApqCreateOrUpdateResponseDTO processToNextStatus(@RequestBody ApqProcessStatusRequestDTO req) {
        ApqCreateOrUpdateResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("APQfrmApqProcess1075")) ? menuAccessMap.get("APQfrmApqProcess1075").getAccessType() : null)) {
                if (req != null && req.validate()) {
                    response = advProductQualityService.processToNextStatus(req);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ApqCreateOrUpdateResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    @RequestMapping(value = "/apq/reassignApqRecord", method = RequestMethod.PUT)
    public ApqCreateOrUpdateResponseDTO reassignApqRecord(@RequestBody ReassignApqRequestDTO req) {
        ApqCreateOrUpdateResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("APQfrmApqProcess1075")) ? menuAccessMap.get("APQfrmApqProcess1075").getAccessType() : null)) {
                if (req != null && req.validate()) {
                    response = advProductQualityService.reassignApqRecord(req);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ApqCreateOrUpdateResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    @RequestMapping(value = "/apq/reverseApqRecord", method = RequestMethod.PUT)
    public ApqCreateOrUpdateResponseDTO reverseApqRecord(@RequestBody ApqReverseRequestDTO req) {
        ApqCreateOrUpdateResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("APQfrmApqProcess1075")) ? menuAccessMap.get("APQfrmApqProcess1075").getAccessType() : null)) {
                if (req != null && req.validate()) {
                    response = advProductQualityService.reverseApqRecord(req);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ApqCreateOrUpdateResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "apq/getApqApprovalsList", method = RequestMethod.PUT)
    public ApqApprovalsListResponseDTO getApqApprovalsList(@RequestBody ApqApprovalsListRequestDTO request) {
        ApqApprovalsListResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("APQfrmApqProcess1075")) ? menuAccessMap.get("APQfrmApqProcess1075").getAccessType() : null)) {
                if (request != null && request.validate()) {
                    response = advProductQualityService.getApqApprovalsList(request);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new ApqApprovalsListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "apq/saveApprovalList", method = RequestMethod.PUT)
    public ApqApprovalsListResponseDTO saveApprovalList(@RequestBody ApqApprovalsListSaveRequestDTO request) {
        ApqApprovalsListResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            String[] menuAccessMapValues = { "APQfrmApqProcess1075", "FMEfrmFmeProcess1098" };
            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = advProductQualityService.saveApprovalList(request);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new ApqApprovalsListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }


    @RequestMapping(value = "apq/createOrUpdateApqApproval", method = RequestMethod.PUT)
    public ApqApprovalsCreateOrUpdateResponseDTO createOrUpdateApqApproval(@RequestBody ApqApprovalsCreateOrUpdateRequestDTO request) {
        ApqApprovalsCreateOrUpdateResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("APQfrmApqProcess1075")) ? menuAccessMap.get("APQfrmApqProcess1075").getAccessType() : null)) {
                if (request != null && request.validate()) {
                    response = advProductQualityService.createOrUpdateApqApproval(request);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new ApqApprovalsCreateOrUpdateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "apq/updateApqApprovalCommentsAndAttach", method = RequestMethod.PUT)
    public ApqApprovalCommentsAttachResponseDTO updateApqApprovalCommentsAndAttach(@RequestBody ApqApprovalCommentsAttachRequestDTO request) {
        ApqApprovalCommentsAttachResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("APQfrmApqProcess1075")) ? menuAccessMap.get("APQfrmApqProcess1075").getAccessType() : null)) {
                if (request != null && request.validate()) {
                    response = advProductQualityService.updateApqApprovalCommentsAndAttach(request);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new ApqApprovalCommentsAttachResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "apq/getApqTaskPlanList", method = RequestMethod.PUT)
    public ApqTaskPlanListResponseDTO getApqTaskPlanList(@RequestBody ApqTaskPlanListRequestDTO req) {
        ApqTaskPlanListResponseDTO response = new ApqTaskPlanListResponseDTO();

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("APQfrmApqProcess1075")) ? menuAccessMap.get("APQfrmApqProcess1075").getAccessType() : null)) {
                if (req != null && req.validate()) {
                    response = advProductQualityService.getApqTaskPlanList(req);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "apq/saveApqTaskPlans", method = RequestMethod.PUT)
    public ApqTaskPlanListResponseDTO saveApqTaskPlans(@RequestBody ApqTaskPlanSaveRequestDTO req) {
        ApqTaskPlanListResponseDTO response = new ApqTaskPlanListResponseDTO();

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("APQfrmApqProcess1075")) ? menuAccessMap.get("APQfrmApqProcess1075").getAccessType() : null)) {
                if (req != null && req.validate()) {
                    response = advProductQualityService.saveApqTaskPlans(req);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "apq/getApqActionHistoryList", method = RequestMethod.PUT)
    public ApqActionHistoryListResponseDTO getApqActionHistoryList(@RequestBody ApqActionHistoryListRequestDTO request) {
        ApqActionHistoryListResponseDTO response = new ApqActionHistoryListResponseDTO();

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("APQfrmApqProcess1075")) ? menuAccessMap.get("APQfrmApqProcess1075").getAccessType() : null)) {
                if (request != null && request.validate()) {
                    response = advProductQualityService.getApqActionHistoryList(request);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "apq/getApqTypeToRptTypeRelList", method = RequestMethod.PUT)
    public ApqTypeToRptTypeRelListResponseDTO getApqTypeToRptTypeRelList(@RequestBody BaseRequestDTO req) {
        ApqTypeToRptTypeRelListResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("APQfrmApqProcess1075")) ? menuAccessMap.get("APQfrmApqProcess1075").getAccessType() : null)) {
                if (req != null && req.validate()) {
                    response = advProductQualityService.getApqTypeToRptTypeRelList(req);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ApqTypeToRptTypeRelListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "apq/apqProcessReport", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadApqProcessReport(@RequestBody ApqReportRequestDTO req) {
        ResponseEntity<byte[]> response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("APQfrmApqProcess1075")) ? menuAccessMap.get("APQfrmApqProcess1075").getAccessType() : null)) {
                if (req != null) {
                    ReportResponseDTO attachment = advProductQualityReportService.generateApqReportFromUI(req);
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
            } else {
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
    @RequestMapping(value = "apq/pwAdmin", method = RequestMethod.PUT)
    public @ResponseBody
    ApqPwAdminResponseDTO getPwAdmin(@RequestBody pwAdminRequestDTO req) {
        ApqPwAdminResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACfrmGMotd326")) ? menuAccessMap.get("ACfrmGMotd326").getAccessType() : null)) {
                if (req != null && req.validate()) {
                    response = advProductQualityService.getPwAdmin(req);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ApqPwAdminResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/exportGanttChart", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> exportGanttChart(@RequestBody GanttChartExportRequestDTO req) {
        ResponseEntity<byte[]> response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            // TODO TWJ-9437 - No Access Control String
//            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
//                    (menuAccessMap != null && menuAccessMap.containsKey("")) ? menuAccessMap.get("").getAccessType() : null)) {
                ReportResponseDTO attachment = reportService.exportGanttChart(req);
                byte[] contents = attachment.getAttachment();
                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_PDF);
                String filename = attachment.getFilename();
                ContentDisposition contentDisposition = ContentDisposition.builder("inline").filename(filename).build();
                headers.setContentDisposition(contentDisposition);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
//            } else {
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }
 }
