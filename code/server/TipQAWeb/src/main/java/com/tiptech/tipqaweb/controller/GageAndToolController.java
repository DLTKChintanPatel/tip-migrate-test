// LINT_TAG 2805343CC0B1765736FAC5C507C6BABD699667FC216360D7070BBEF777CCA4C6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtMasterRequestDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.GtAssetTransactionsResponseDTO;
import com.tiptech.tipqaservices.dto.GtMasterResponseDTO;
import com.tiptech.tipqaservices.dto.GtStockRoomListResponse;
import com.tiptech.tipqaservices.dto.GtTypeGetRequestDTO;
import com.tiptech.tipqaservices.dto.GtTypeRespDTO;
import com.tiptech.tipqaservices.service.GageAndToolService;
import com.tiptech.tipqaweb.aspect.Loggable;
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
    
    @Loggable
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
    
    @RequestMapping(value = "gt/deleteReactiveGtMaster", method = RequestMethod.PUT)
    public @ResponseBody GtMasterResponseDTO deleteReactiveGtMaster(@RequestBody GtMasterRequestDTO req){
        GtMasterResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = gageAndToolService.deleteReactiveGtMaster(req);
            }
        } catch (Throwable e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new GtMasterResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "gt/getGtType", method = RequestMethod.PUT)
    public @ResponseBody GtTypeRespDTO getGtType(@RequestBody GtTypeGetRequestDTO req){
        GtTypeRespDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = gageAndToolService.getGtType(req);
            }
        } catch (Throwable e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new GtTypeRespDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/gt/saveOrUpdateGtmaster", method = RequestMethod.PUT)
    public GtMasterResponseDTO saveOrupdateGtmaster(@RequestBody GtMasterRequestDTO request) {
        GtMasterResponseDTO response = null;
        try {
            response = gageAndToolService.saveOrUpdateGtMaster(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtMasterResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
