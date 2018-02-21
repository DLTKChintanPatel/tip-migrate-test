/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.BidCalculatorRequestDTO;
import com.tiptech.tipqadatamodel.dto.BidCalculatorResponseDTO;
import com.tiptech.tipqadatamodel.dto.GItemMasterPartInfoRequestDTO;
import com.tiptech.tipqadatamodel.dto.GItemMasterPartInfoResponseDTO;
import com.tiptech.tipqadatamodel.dto.GRouteCodeResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailListRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailMassUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailMassUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailClauseCreateResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailClauseCreateRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailClauseDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailClauseDeleteResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailClauseListRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailClauseListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierLetterDistributionRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.service.AttachmentsService;
import com.tiptech.tipqaservices.service.BidCalculatorService;
import com.tiptech.tipqaservices.service.ItemMasterService;
import com.tiptech.tipqaservices.service.PurchasingDetailService;
import static com.tiptech.tipqaweb.controller.SupplierPerformanceController.logger;
import java.util.ArrayList;
import java.util.List;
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
 * @author mwi
 */
@RestController(value = "SupplierManagementController")
public class SupplierManagementController {
    final static Logger logger = LogManager.getLogger(SupplierManagementController.class);

    @Autowired
    PurchasingDetailService purchasingDetailService;
    
    @Autowired
    BidCalculatorService bidCalculatorService;
    
    @Autowired
    ItemMasterService itemMasterService;
    
    @Autowired
    AttachmentsService attachmentService;
    
    @RequestMapping(value = "/SupplierManagement/getPurchasingDetailList", method = RequestMethod.PUT)
    public @ResponseBody List<PurchasingDetailListResponseDTO> getPurchasingDetailList(@RequestBody PurchasingDetailListRequestDTO req){
        try {
            return purchasingDetailService.getPurchasingDetailList(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            List<PurchasingDetailListResponseDTO> response = new ArrayList();
            response.add(new PurchasingDetailListResponseDTO());
            response.get(0).setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
    @RequestMapping(value = "/SupplierManagement/getPurchasingDetail", method = RequestMethod.PUT)
    public @ResponseBody PurchasingDetailResponseDTO getPurchasingDetail(@RequestBody PurchasingDetailRequestDTO req){
        try {
            return purchasingDetailService.getPurchasingDetail(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            PurchasingDetailResponseDTO response = new PurchasingDetailResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
    @RequestMapping(value = "/SupplierManagement/getPurchasingDetailClauseCodeList", method = RequestMethod.PUT)
    public @ResponseBody List<PurchasingDetailClauseListResponseDTO> getPurchasingDetailClause(@RequestBody PurchasingDetailClauseListRequestDTO req){
        try {
            return purchasingDetailService.getPurchasingDetailClauseCodeList(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            List<PurchasingDetailClauseListResponseDTO> response = new ArrayList();
            response.add(new PurchasingDetailClauseListResponseDTO());
            response.get(0).setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    @RequestMapping(value = "/SupplierManagement/createPurchasingDetailClause", method = RequestMethod.PUT)
    public @ResponseBody PurchasingDetailClauseCreateResponseDTO createPurchasingDetailClause(@RequestBody PurchasingDetailClauseCreateRequestDTO req){
        try {
            return purchasingDetailService.createPurchasingDetailClause(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            PurchasingDetailClauseCreateResponseDTO response = new PurchasingDetailClauseCreateResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
    @RequestMapping(value = "/SupplierManagement/deletePurchasingDetailClause", method = RequestMethod.PUT)
    public @ResponseBody PurchasingDetailClauseDeleteResponseDTO deletePurchasingDetailClause(@RequestBody PurchasingDetailClauseDeleteRequestDTO req){
        try {
            return purchasingDetailService.deletePurchasingDetailClause(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            PurchasingDetailClauseDeleteResponseDTO response = new PurchasingDetailClauseDeleteResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            
            return response;
        }
    }

    @RequestMapping(value = "/SupplierManagement/getSupplierData", method = RequestMethod.PUT)
    public @ResponseBody BidCalculatorResponseDTO getSupplierData(@RequestBody BidCalculatorRequestDTO req){
        try {
            return bidCalculatorService.getSupplierData(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            BidCalculatorResponseDTO response = new BidCalculatorResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
    @RequestMapping(value = "/SupplierManagement/getPartInfo", method = RequestMethod.PUT)
    public @ResponseBody GItemMasterPartInfoResponseDTO getPartInfo(@RequestBody GItemMasterPartInfoRequestDTO req){
        try {
            return itemMasterService.getPartInfo(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            GItemMasterPartInfoResponseDTO response = new GItemMasterPartInfoResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
    @RequestMapping(value = "/SupplierManagement/purchasingDetailUpdate", method = RequestMethod.PUT)
    public @ResponseBody PurchasingDetailUpdateResponseDTO purchasingDetailUpdate(@RequestBody PurchasingDetailUpdateRequestDTO req){
        try {
            return purchasingDetailService.processPurchasingDetailUpdate(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            PurchasingDetailUpdateResponseDTO response = new PurchasingDetailUpdateResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    @RequestMapping(value = "/SupplierManagement/purchasingDetailMassUpdate", method = RequestMethod.PUT)
    public @ResponseBody PurchasingDetailMassUpdateResponseDTO purchasingDetailMassUpdate(@RequestBody PurchasingDetailMassUpdateRequestDTO req){
        try {
            return purchasingDetailService.processPurchasingDetailMassUpdate(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            PurchasingDetailMassUpdateResponseDTO response = new PurchasingDetailMassUpdateResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
    @RequestMapping(value = "/SupplierManagement/getRouteCodeList", method = RequestMethod.PUT)
    public @ResponseBody List<GRouteCodeResponseDTO> getRouteCodeList(@RequestBody BaseRequestDTO req){
        try {
            return purchasingDetailService.getRouteCodeList(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            List<GRouteCodeResponseDTO> response = new ArrayList();
            response.add(new GRouteCodeResponseDTO());
            response.get(0).setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
    @RequestMapping(value = "/SupplierManagement/getRatingHistoryList", method = RequestMethod.PUT)
    public @ResponseBody List<GRouteCodeResponseDTO> getRatingHistoryList(@RequestBody BaseRequestDTO req){
        try {
            return purchasingDetailService.getRouteCodeList(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            List<GRouteCodeResponseDTO> response = new ArrayList();
            response.add(new GRouteCodeResponseDTO());
            response.get(0).setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }      
    
    @RequestMapping(value = "/sqm/downloadUserGuide", consumes=APPLICATION_FORM_URLENCODED_VALUE, method=RequestMethod.POST)
    public ResponseEntity<byte[]> downloadReport(@ModelAttribute SupplierLetterDistributionRequestDTO req) {
        try {

            ReportResponseDTO attachment = attachmentService.getUserGuide();
            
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
