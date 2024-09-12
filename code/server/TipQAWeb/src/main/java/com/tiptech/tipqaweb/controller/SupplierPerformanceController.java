// LINT_TAG F7F492FF4033F3DFD435DCD3ABCA023344CC028680A6808C0BED7CFF8B87EC5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.aspect.LoggableList;
import com.tiptech.tipqadatamodel.aspect.LoggableProcessScreen;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SaveOrUpdateSrLetterDistributionRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveOrUpdateSrLetterDistributionResponseDTO;
import com.tiptech.tipqadatamodel.dto.SrLetterDistributionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.SrLetterDistributionListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierAddressResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierLetterDistributionRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierMonthlyResultRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierMonthlyResultResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierNameRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierNameResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceResponseDTO;
import com.tiptech.tipqadatamodel.dto.ValidateCommodityRequestDTO;
import com.tiptech.tipqadatamodel.dto.ValidatePNReqestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.BaseSupplierRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierRatingDTO;
import com.tiptech.tipqaservices.dto.SupplierRatingHistoryRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierRatingListDTO;
import com.tiptech.tipqaservices.service.SupplierMonthlyResultService;
import com.tiptech.tipqaservices.service.SupplierPerformanceCronService;
import com.tiptech.tipqaservices.service.SupplierPerformanceReportService;
import com.tiptech.tipqaservices.service.SupplierPerformanceService;
import com.tiptech.tipqaservices.service.SupplierRatingAgentService;
import com.tiptech.tipqaservices.service.SupplierRatingService;
import org.apache.commons.lang3.StringUtils;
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

import static org.springframework.http.MediaType.APPLICATION_FORM_URLENCODED_VALUE;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

/**
 *
 * @author mob
 */
@RestController(value = "SupplierPerformanceController")
public class SupplierPerformanceController {

    final static Logger logger = LogManager.getLogger(SupplierPerformanceController.class);

    @Autowired
    SupplierPerformanceService supplierPerformanceService;

    @Autowired
    SupplierPerformanceCronService supplierPerformanceCronService;

    @Autowired
    SupplierRatingService supplierRatingService;

    @Autowired
    SupplierMonthlyResultService supplierMonthlyResultService;

    @Autowired
    SupplierPerformanceReportService supplierPerformanceReportService;

    @Autowired
    SupplierRatingAgentService supplierRatingAgentService;

    @Autowired
    private HttpSession httpSession;

    /**
     * SupplierRIDelivery, SupplierRIQuality, SupplierPODelivery, SpCaRate,
     * SpNcRate, SpQualitative SpBlendRate, SpBlendMonthMatrix
     * SpBlendMonthSummary
     *
     * @param req SupplierPerformanceRequestDTO
     * @return SupplierPerformanceResponseDTO
     */
    @LoggableProcessScreen
    @RequestMapping(value = "/SupplierPerformance/calculateSupplierRating", method = RequestMethod.PUT)
    public @ResponseBody
    SupplierPerformanceResponseDTO calculateSupplierRating(@RequestBody SupplierPerformanceRequestDTO req) {
        SupplierPerformanceResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmCalcRating3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    AgentInfoDTO agentInfo = null;
                    response = supplierPerformanceService.calculateSupplierRating(req, false, agentInfo);
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                    response.setMessage("Supplier Performance Results");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SupplierPerformanceResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/SupplierPerformance/calculateSupplierRatingExecutor", method = RequestMethod.PUT)
    public @ResponseBody
    SupplierPerformanceResponseDTO calculateSupplierRatingExecutor(@RequestBody SupplierPerformanceRequestDTO req) {
        SupplierPerformanceResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                supplierRatingAgentService.startCron(req);
                //response = supplierPerformanceCronService.calculateSupplierRating(req);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                response.setMessage("Supplier Performance Results");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SupplierPerformanceResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/SupplierPerformance/calculateSupplierRatingScheduled", method = RequestMethod.PUT)
    public @ResponseBody
    SupplierPerformanceResponseDTO calculateSupplierRatingScheduled(@RequestBody SupplierPerformanceRequestDTO req) {
        SupplierPerformanceResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                supplierRatingAgentService.startScheduled(req);
                //response = supplierPerformanceCronService.calculateSupplierRating(req);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                response.setMessage("Supplier Performance Results");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SupplierPerformanceResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/SupplierPerformance/calculateSupplierRatingCron", method = RequestMethod.PUT)
    public @ResponseBody
    SupplierPerformanceResponseDTO calculateSupplierRatingCron(@RequestBody SupplierPerformanceRequestDTO req) {
        SupplierPerformanceResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                response = supplierPerformanceCronService.calculateSupplierRating(req);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                response.setMessage("Supplier Performance Results");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SupplierPerformanceResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    @RequestMapping(value = "/SupplierPerformance/validateSupplier", method = RequestMethod.PUT)
    public @ResponseBody
    SupplierNameResponseDTO validateSupplier(@RequestBody SupplierNameRequestDTO req) {
        SupplierNameResponseDTO response = null;
        //this end-point is being called from the majority of modules throughout the application
        try {
            if (req != null && req.validate()) {
                response = supplierPerformanceService.validateSupplier(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SupplierNameResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/SupplierPerformance/validatePartNumber", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO validatePartNumber(@RequestBody ValidatePNReqestDTO req) {
        BaseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                response = supplierPerformanceService.validatePartNumber(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/SupplierPerformance/validateCommodity", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO validateCommodity(@RequestBody ValidateCommodityRequestDTO req) {
        BaseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                response = supplierPerformanceService.validateCommodity(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @LoggableProcessScreen
    @RequestMapping(value = "/SupplierPerformance/getCurrentRatings", method = RequestMethod.PUT)
    public @ResponseBody
    SupplierRatingDTO getCurrentRating(@RequestBody BaseSupplierRequestDTO req) {
        SupplierRatingDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierRatingService.getCurrentRating(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SupplierRatingDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @LoggableProcessScreen
    @RequestMapping(value = "/SupplierPerformance/getRatingHistory", method = RequestMethod.PUT)
    public @ResponseBody
    SupplierRatingListDTO getRatingHistory(@RequestBody SupplierRatingHistoryRequestDTO req) {
        SupplierRatingListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierRatingService.getRatingHistory(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SupplierRatingListDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @LoggableList
    @RequestMapping(value = "/SupplierPerformance/getMonthlyResults", method = RequestMethod.PUT)
    public @ResponseBody
    SupplierMonthlyResultResponseDTO viewResult(@RequestBody SupplierMonthlyResultRequestDTO request) {
        SupplierMonthlyResultResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmViewMonthly3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = supplierMonthlyResultService.getMonthlyResults(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SupplierMonthlyResultResponseDTO();
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/SupplierPerformance/getMonthlyResultsByCalcType", method = RequestMethod.PUT)
    public @ResponseBody
    SupplierMonthlyResultResponseDTO viewResultByCalcType(@RequestBody SupplierMonthlyResultRequestDTO request) {
        SupplierMonthlyResultResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmViewMonthly3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = supplierMonthlyResultService.getMonthlyResultsByCalcType(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SupplierMonthlyResultResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/SupplierPerformance/getLetterDistribution", consumes = APPLICATION_FORM_URLENCODED_VALUE, method = RequestMethod.POST)
    public ResponseEntity<byte[]> downloadReport(@ModelAttribute SupplierLetterDistributionRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSRMonthlyLetter35"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    ReportResponseDTO attachment = supplierPerformanceReportService.getLetterDistribution(req, false);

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
            //response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }

    @RequestMapping(value = "/SupplierPerformance/sendReport", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO sendReport(@RequestBody SupplierLetterDistributionRequestDTO req) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSRMonthlyLetter35"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierPerformanceReportService.prepareLetterToSend(req);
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

    @RequestMapping(value = "/SupplierPerformance/saveOrUpdateLetterDistribution", method = RequestMethod.PUT)
    public @ResponseBody
    SaveOrUpdateSrLetterDistributionResponseDTO saveOrUpdateLetterDistribution(@RequestBody SaveOrUpdateSrLetterDistributionRequestDTO req) {
        SaveOrUpdateSrLetterDistributionResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSRMonthlyLetter35"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierPerformanceReportService.saveOrUpdateSrLetterDistribution(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveOrUpdateSrLetterDistributionResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/SupplierPerformance/getSrLetterDistributionList", method = RequestMethod.PUT)
    public SrLetterDistributionListResponseDTO getSrLetterDistributionList(@RequestBody SrLetterDistributionListRequestDTO request) {
        SrLetterDistributionListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSRMonthlyLetter35"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = supplierPerformanceReportService.getSrLetterDistributionList(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SrLetterDistributionListResponseDTO();
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }


    @RequestMapping(value = "/SupplierPerformance/getSupplierAddressForReport", method = RequestMethod.PUT)
    public @ResponseBody
    SupplierAddressResponseDTO getSupplierAddressForReport(@RequestBody SupplierLetterDistributionRequestDTO req) {
        SupplierAddressResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSRMonthlyLetter35"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = supplierPerformanceReportService.getSupplierAddressForReport(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SupplierAddressResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
}
