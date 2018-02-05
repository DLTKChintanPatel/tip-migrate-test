/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierLetterDistributionRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierMonthlyResultRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierMonthlyResultResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierNameRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierNameResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierRatingDTO;
import com.tiptech.tipqadatamodel.dto.ValidatePNReqestDTO;
import com.tiptech.tipqadatamodel.dto.ValidateCommodityRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.BaseSupplierRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierRatingHistoryRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierRatingListDTO;
import com.tiptech.tipqaservices.service.SrAgentService;
import com.tiptech.tipqaservices.service.SupplierMonthlyResultService;
import com.tiptech.tipqaservices.service.SupplierPerformanceCronService;
import com.tiptech.tipqaservices.service.SupplierPerformanceReportService;
import com.tiptech.tipqaservices.service.SupplierPerformanceService;
import com.tiptech.tipqaservices.service.SupplierRatingAgentService;
import com.tiptech.tipqaservices.service.SupplierRatingService;
import static com.tiptech.tipqaweb.controller.SupplierCommunicationController.logger;
import java.util.Date;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import static org.springframework.http.MediaType.APPLICATION_FORM_URLENCODED_VALUE;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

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

    /** SupplierRIDelivery,
     * SupplierRIQuality,
     * SupplierPODelivery,
     * SpCaRate,
     * SpNcRate,
     * SpQualitative
     * SpBlendRate,
     * SpBlendMonthMatrix
     * SpBlendMonthSummary
     * @param req SupplierPerformanceRequestDTO
     * @return SupplierPerformanceResponseDTO
     */
    @RequestMapping(value = "/SupplierPerformance/calculateSupplierRating", method = RequestMethod.PUT)
    public @ResponseBody SupplierPerformanceResponseDTO calculateSupplierRating(@RequestBody SupplierPerformanceRequestDTO req){
        SupplierPerformanceResponseDTO response;
        try {
            response = supplierPerformanceService.calculateSupplierRating(req);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("Supplier Performance Results");
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SupplierPerformanceResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }

        @RequestMapping(value = "/SupplierPerformance/calculateSupplierRatingExecutor", method = RequestMethod.PUT)
    public @ResponseBody SupplierPerformanceResponseDTO calculateSupplierRatingExecutor(@RequestBody SupplierPerformanceRequestDTO req){
        SupplierPerformanceResponseDTO response = new SupplierPerformanceResponseDTO();
        try {

            supplierRatingAgentService.startCron(req);
            //response = supplierPerformanceCronService.calculateSupplierRating(req);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("Supplier Performance Results");
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SupplierPerformanceResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }

        @RequestMapping(value = "/SupplierPerformance/calculateSupplierRatingScheduled", method = RequestMethod.PUT)
    public @ResponseBody SupplierPerformanceResponseDTO calculateSupplierRatingScheduled(@RequestBody SupplierPerformanceRequestDTO req){
        SupplierPerformanceResponseDTO response = new SupplierPerformanceResponseDTO();
        try {

            supplierRatingAgentService.startScheduled(req);
            //response = supplierPerformanceCronService.calculateSupplierRating(req);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("Supplier Performance Results");
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SupplierPerformanceResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }



    
    @RequestMapping(value = "/SupplierPerformance/calculateSupplierRatingCron", method = RequestMethod.PUT)
    public @ResponseBody SupplierPerformanceResponseDTO calculateSupplierRatingCron(@RequestBody SupplierPerformanceRequestDTO req){
        SupplierPerformanceResponseDTO response;
        try {
            response = supplierPerformanceCronService.calculateSupplierRating(req);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("Supplier Performance Results");
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SupplierPerformanceResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }

    @RequestMapping(value = "/SupplierPerformance/validateSupplier", method = RequestMethod.PUT)
    public @ResponseBody SupplierNameResponseDTO validateSupplier(@RequestBody SupplierNameRequestDTO req){
        SupplierNameResponseDTO response;
        try {
            response = supplierPerformanceService.validateSupplier(req);
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SupplierNameResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }

    @RequestMapping(value = "/SupplierPerformance/validatePartNumber", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO validatePartNumber(@RequestBody ValidatePNReqestDTO req){
        BaseDTO response;
        try {
            response = supplierPerformanceService.validatePartNumber(req);
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }

    @RequestMapping(value = "/SupplierPerformance/validateCommodity", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO validateCommodity(@RequestBody ValidateCommodityRequestDTO req){
        BaseDTO response;
        try {
            response = supplierPerformanceService.validateCommodity(req);
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }

    @RequestMapping(value = "/SupplierPerformance/getCurrentRatings", method = RequestMethod.PUT)
    public @ResponseBody SupplierRatingDTO getCurrentRating(@RequestBody BaseSupplierRequestDTO req){
        SupplierRatingDTO response;
        try {
            response = supplierRatingService.getCurrentRating(req);
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SupplierRatingDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }

    @RequestMapping(value = "/SupplierPerformance/getRatingHistory", method = RequestMethod.PUT)
    public @ResponseBody SupplierRatingListDTO getRatingHistory(@RequestBody SupplierRatingHistoryRequestDTO req){
        SupplierRatingListDTO response;
        try {
            response = supplierRatingService.getRatingHistory(req);
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SupplierRatingListDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }

    @RequestMapping(value = "/SupplierPerformance/getMonthlyResults", method = RequestMethod.PUT)
    public @ResponseBody SupplierMonthlyResultResponseDTO viewResult(@RequestBody SupplierMonthlyResultRequestDTO request){
        SupplierMonthlyResultResponseDTO response;
        try {
            response = supplierMonthlyResultService.getMonthlyResults(request);
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SupplierMonthlyResultResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
    @RequestMapping(value = "/SupplierPerformance/getMonthlyResultsByCalcType", method = RequestMethod.PUT)
    public @ResponseBody SupplierMonthlyResultResponseDTO viewResultByCalcType(@RequestBody SupplierMonthlyResultRequestDTO request){
        SupplierMonthlyResultResponseDTO response;
        try {
            response = supplierMonthlyResultService.getMonthlyResultsByCalcType(request);
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SupplierMonthlyResultResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
    @RequestMapping(value="/SupplierPerformance/getMonthlyReport", consumes=APPLICATION_FORM_URLENCODED_VALUE, method=RequestMethod.POST)
    public ResponseEntity<byte[]> downloadReport() {
        try {

            ReportResponseDTO attachment = supplierPerformanceReportService.gererateSupplierPerformanceReport();
            
            byte[] contents = attachment.getAttachment();
            
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
            String filename = attachment.getFilename();
            headers.setContentDispositionFormData("attachment", filename);
            headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
            ResponseEntity<byte[]> response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            ResponseEntity<byte[]> response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            //response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
    @RequestMapping(value = "/SupplierPerformance/getLetterDistribution", consumes=APPLICATION_FORM_URLENCODED_VALUE, method=RequestMethod.POST)
    public ResponseEntity<byte[]> downloadReport(@ModelAttribute SupplierLetterDistributionRequestDTO req) {
        try {

            ReportResponseDTO attachment = supplierPerformanceReportService.getLetterDistribution(req);
            
            byte[] contents = attachment.getAttachment();
            
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
            String filename = attachment.getFilename();
            headers.setContentDispositionFormData("attachment", filename);
            headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
            ResponseEntity<byte[]> response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            ResponseEntity<byte[]> response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            //response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
}
