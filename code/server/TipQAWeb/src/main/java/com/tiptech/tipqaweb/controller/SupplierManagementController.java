/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BidCalculatorRequestDTO;
import com.tiptech.tipqadatamodel.dto.BidCalculatorResponseDTO;
import com.tiptech.tipqadatamodel.dto.GItemMasterPartInfoRequestDTO;
import com.tiptech.tipqadatamodel.dto.GItemMasterPartInfoResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailListRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailMassUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailMassUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailResponseDTO;
import com.tiptech.tipqaservices.service.BidCalculatorService;
import com.tiptech.tipqaservices.service.ItemMasterService;
import com.tiptech.tipqaservices.service.PurchasingDetailService;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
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
    final static Logger logger = LogManager.getLogger(SupplierPerformanceController.class);

    @Autowired
    PurchasingDetailService purchasingDetailService;
    
    @Autowired
    BidCalculatorService bidCalculatorService;
    
    @Autowired
    ItemMasterService itemMasterService;
    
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
    
}
