// LINT_TAG B6E031CDAEECCD69CCED2F088ACD24EDC75A158B341CAD2C146486B0442EFC92
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqaservices.dto.GtAssetTransactionsResponseDTO;
import com.tiptech.tipqaservices.dto.GtStockRoomListResponse;
import com.tiptech.tipqaservices.service.GageAndToolService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "GageAndToolController")
public class GageAndToolController {
    
    final static Logger logger = LogManager.getLogger(GageAndToolController.class);
    
    @Autowired
    private GageAndToolService gageAndToolService;
    
    @RequestMapping(value = "gt/toolTypeStockRoomRel", method = RequestMethod.PUT)
    public @ResponseBody GtStockRoomListResponse getCustomer(@RequestBody BaseRequestDTO req){
        GtStockRoomListResponse response = null;
        try {
            if (req != null && req.validate()) {
                response = gageAndToolService.getToolTypeToStockRoomLocation(req);
            }
        } catch (Throwable e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new GtStockRoomListResponse();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "gt/queryAssetTrans", method = RequestMethod.PUT)
    public @ResponseBody GtAssetTransactionsResponseDTO queryAssetTrans(@RequestBody QueryRequestDTO req){
        GtAssetTransactionsResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = gageAndToolService.queryAssetTrans(req);
            }
        } catch (Throwable e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new GtAssetTransactionsResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }
}
