// LINT_TAG FDB58F6C9EF2F7E4C669D1B803198BAA65301035AD9D8A8D9E7C5183CCF8511A
package com.tiptech.tipqaweb.controller;


import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormWorkCenterRequestDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiskManagementModuleResponseDTO;
import com.tiptech.tipqadatamodel.dto.RskListEscalationRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskListForEscResponseDTO;
import com.tiptech.tipqadatamodel.dto.RskPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.RskTrackingReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeRelProcessReportListRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeRelProcessReportListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeToCaTypeRelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeToRptTypeRelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RskVoidDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskVoidDataResponseDTO;
import com.tiptech.tipqadatamodel.dto.SaveAccessControlModuleDTO;
import com.tiptech.tipqadatamodel.dto.SaveApqEscalationDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveRiskManagementModuleDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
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
import com.tiptech.tipqaservices.dto.ApqTypeResponseDTO;
import com.tiptech.tipqaservices.dto.ChTypeToCaTypeSaveUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.FindFormWorkCenterResponseDTO;
import com.tiptech.tipqaservices.dto.GanttChartExportRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignApqRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.dto.RskAuxiliaryDataResponseDTO;
import com.tiptech.tipqaservices.dto.RskCreateOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.RskCreateOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.RskProcessReportDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.RskProcessReportListResponseDTO;
import com.tiptech.tipqaservices.dto.RskProcessReportUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.RskProcessReportUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.RskTaskPlanListRequestDTO;
import com.tiptech.tipqaservices.dto.RskTaskPlanListResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeRelProcessReportTypeDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.RskTypeResponseDTO;
import com.tiptech.tipqaservices.service.AdvProductQualityReportService;
import com.tiptech.tipqaservices.service.AdvProductQualityService;
import com.tiptech.tipqaservices.service.ReportService;
import com.tiptech.tipqaservices.service.RiskManagementReportService;
import com.tiptech.tipqaservices.service.RiskManagementService;
import com.tiptech.tipqaservices.service.RskTypeService;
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
    RskTypeService rskTypeService;

    @RequestMapping(value = "/rsk/pwAdmin", method = RequestMethod.PUT)
    public @ResponseBody
    RskPwAdminResponseDTO getPwAdmin(@RequestBody pwAdminRequestDTO req) {
        RskPwAdminResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = riskManagementService.getPwAdmin(req);
            }
        } catch (Exception e) {
            response = new RskPwAdminResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/saveriskmanagementmoduledata", method = RequestMethod.PUT)
    public RiskManagementModuleResponseDTO saveOrUpdateRiskManagementModule(@RequestBody SaveRiskManagementModuleDTO request) {
        RiskManagementModuleResponseDTO response = null;
        try {
            response = riskManagementService.saveOrUpdateRiskManagementModule(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RiskManagementModuleResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/rsk/getRskAuxiliaryData", method = RequestMethod.PUT)
    public RskAuxiliaryDataResponseDTO getRskAuxiliaryData(@RequestBody BaseRequestDTO request) {
        RskAuxiliaryDataResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = riskManagementService.getRskAuxiliaryData(request);
            }
        } catch (Exception e) {
            response = new RskAuxiliaryDataResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "rsk/getRskTypeListForEscRsk", method = RequestMethod.PUT)
    public RskTypeListResponseDTO getRskTypeListForEscRsk(@RequestBody BaseRequestDTO req) {
        RskTypeListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = riskManagementService.getRskTypeListForEscRsk(req);
            }
        } catch (Exception e) {
            response = new RskTypeListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "rsk/getRskProcessReportList", method = RequestMethod.PUT)
    public RskProcessReportListResponseDTO getRskProcessReportList(@RequestBody BaseRequestDTO req) {
        RskProcessReportListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = riskManagementReportService.getRskProcessReportList(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RskProcessReportListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/rsk/getRskTrackingReport", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> getRskTrackingReport(@RequestBody RskTrackingReportRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        try {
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
        try {
            if (req != null && req.validate()) {
                response = riskManagementService.getRskListForEscRsk(req);
            }
        } catch (Exception e) {
            response = new RskListForEscResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "rsk/getRskTypesToCreate", method = RequestMethod.PUT)
    public RskTypeResponseDTO getRskTypesToCreate(@RequestBody BaseRequestDTO request) {
        RskTypeResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = rskTypeService.getRskTypesToCreate(request);
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new RskTypeResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "rsk/updateSaveRskProcessReportRecord", method = RequestMethod.PUT)
    public RskProcessReportUpdateSaveResponseDTO updateSaveApqProcessReportRecord(@RequestBody RskProcessReportUpdateSaveRequestDTO req) {
        RskProcessReportUpdateSaveResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = riskManagementReportService.updateSaveRskProcessReportRecord(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RskProcessReportUpdateSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/rsk/deleteRskProcessReportRecord", method = RequestMethod.PUT)
    public BaseDTO deleteRskProcessReportRecord(@RequestBody RskProcessReportDeleteRequestDTO request) {
        BaseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = riskManagementReportService.deleteRskProcessReportRecord(request);
            }
        } catch (Exception e) {
            response = new ChTypeToCaTypeSaveUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "rsk/getRskVoidData", method = RequestMethod.PUT)
    public RskVoidDataResponseDTO getRskVoidData(@RequestBody RskVoidDataRequestDTO req) {
        RskVoidDataResponseDTO response = null;
        try {
            if (req != null) {
                response = riskManagementService.getRskVoidData(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new RskVoidDataResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/rsk/createOrUpdate", method = RequestMethod.PUT)
    public RskCreateOrUpdateResponseDTO createOrUpdate(@RequestBody RskCreateOrUpdateRequestDTO req) {
        RskCreateOrUpdateResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = riskManagementService.createOrUpdate(req);
            }
        } catch (Exception e) {
            response = new RskCreateOrUpdateResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "rsk/getRskTypeToCaTypeRelList", method = RequestMethod.PUT)
    public RskTypeToCaTypeRelListResponseDTO getRskTypeToCaTypeRelList(@RequestBody BaseRequestDTO req) {
        RskTypeToCaTypeRelListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = riskManagementService.getRskTypeToCaTypeRelList(req);
            }
        } catch (Exception e) {
            response = new RskTypeToCaTypeRelListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }


//    @RequestMapping(value = "rsk/getRskTypeRelProcessReportList", method = RequestMethod.PUT)
//    public RskTypeRelProcessReportListResponseDTO getRskTypeRelProcessReportList(@RequestBody RskTypeRelProcessReportListRequestDTO request){
//        RskTypeRelProcessReportListResponseDTO response = null;
//        try {
//            response = rskTypeService.getRskTypeRelProcessReportList(request);
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new RskTypeRelProcessReportListResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//        return response;
//    }

    @RequestMapping(value = "rsk/getRskTaskPlanList", method = RequestMethod.PUT)
    public RskTaskPlanListResponseDTO getRskTaskPlanList(@RequestBody RskTaskPlanListRequestDTO req) {
        RskTaskPlanListResponseDTO response = new RskTaskPlanListResponseDTO();;
        try {
            if (req != null && req.validate()) {
                response = riskManagementService.getRskTaskPlanList(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/rsk/getPotentialAreasOfImpactList", method = RequestMethod.PUT)
    public FindFormWorkCenterResponseDTO getPotentialAreasOfImpactList(@RequestBody FindFormWorkCenterRequestDTO req) {
        FindFormWorkCenterResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
             //   response = riskManagementService.getPotentialAreasOfImpactList(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormWorkCenterResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
 }
