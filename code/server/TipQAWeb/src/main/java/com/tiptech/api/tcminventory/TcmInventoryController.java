// LINT_TAG B7A939F12E7DDFE6C5047FA427ABA4235A0D60086948656594A52B1417F6A808
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.api.tcminventory;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventorySaveOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventorySaveOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.GetInventoryRecordForTransactionOutResponseDTO;
import com.tiptech.tipqaservices.dto.SaveTcmTransactionInRecordRequestDTO;
import com.tiptech.tipqaservices.dto.TcFilterRequestDTO;
import com.tiptech.tipqaservices.dto.TcFilterResponseDTO;
import com.tiptech.tipqaservices.dto.TcmTransactionSnListResponseDTO;
import com.tiptech.tipqaservices.dto.TransactOrReturnMaterialRequestDTO;
import com.tiptech.tipqaservices.service.TCMInventoryMasterService;
import com.tiptech.tipqaservices.service.TemperatureControlledMaterialService;
import com.tiptech.tipqaservices.service.TraceableConfigurationListService;
import com.tiptech.tipqaservices.service.utils.TIPException;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;
import java.util.HashSet;
import java.util.List;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import  com.tiptech.tipqaservices.service.UserService;

/**
 *
 * @author Dhaivat
 */
 @RestController(value = "TcmInventoryControllerAPI")
public class TcmInventoryController {
   
    
    final static Logger logger = LogManager.getLogger(TcmInventoryController.class);
    
    @Autowired
    private TCMInventoryMasterService tcmInventoryMasterService;

    @Autowired
    TraceableConfigurationListService traceableConfigurationListService;

    @Autowired
    private TemperatureControlledMaterialService temperatureControlledMaterialService;

    @Autowired
    private UserService userservice;

    @Autowired
    private ObjectMapper objectMapper;


    @RequestMapping(value = "/api/tcm/createInventoryRecord", method = RequestMethod.PUT)
    public @ResponseBody TCMInventorySaveOrUpdateResponseDTO createInventoryRecord(@RequestBody Map<String, Object> rawRequest) throws Throwable {
        TCMInventorySaveOrUpdateResponseDTO response = null;
        TCMInventorySaveOrUpdateRequestDTO req = objectMapper.convertValue(rawRequest, TCMInventorySaveOrUpdateRequestDTO.class);
        Object rawInventory = rawRequest == null ? null : rawRequest.get("inventory");
        if (rawInventory instanceof Map) {
            req.setInventoryPresentFields(new HashSet<String>(((Map<String, Object>) rawInventory).keySet()));
        }
        try {
            if (req != null && req.validate()) {
                req.setFromAPI(true);
                response = tcmInventoryMasterService.saveOrUpdateInventory(req, false);
            }
        } catch (Exception e) {
            response = new TCMInventorySaveOrUpdateResponseDTO();
            if (!(e instanceof TIPException)) {
                logger.error(e.getMessage(), e);
            }
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/api/tcm/saveTcmTransactionInRecord", method = RequestMethod.PUT)
    public TcmTransactionSnListResponseDTO saveTcmTransactionInRecord(@RequestBody SaveTcmTransactionInRecordRequestDTO req) {
        TcmTransactionSnListResponseDTO response = null;
        Map menuAccessMap = userservice.getMenuAccessMapForApi(req.getLoginId(), req.getBusinessUnit());
        String[] menuAccessMapValues = {"TCMfrmTransactionIn998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    req.setFromAPI(true);
                    response = temperatureControlledMaterialService.getInvalidTransactionInMessage(req);
                    if (!StringHelper.isNullorEmpty(response.getMessage())) {
                        return response;
                    }
                    response = temperatureControlledMaterialService.saveTcmTransactionInRecord(req, true);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new TcmTransactionSnListResponseDTO();
            if (!(e instanceof TIPException)) {
                logger.error(e.getMessage(), e);
            }
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/api/tcm/saveTcmTransactionOutRecord", method = RequestMethod.PUT)
    public TcmTransactionSnListResponseDTO saveTcmTransactionOutRecord(@RequestBody GetInventoryRecordForTransactionOutResponseDTO req) {
        TcmTransactionSnListResponseDTO response = null;
        Map menuAccessMap = userservice.getMenuAccessMapForApi(req.getLoginId(), req.getBusinessUnit());
        String[] menuAccessMapValues = {"TCMfrmTransactionOut998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = temperatureControlledMaterialService.getInvalidTransactionOutMessage(req);
                    if (!StringHelper.isNullorEmpty(response.getMessage())) {
                        return response;
                    }
                    response = temperatureControlledMaterialService.saveTcmTransactionOutRecord(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new TcmTransactionSnListResponseDTO();
            if (!(e instanceof TIPException)) {
                logger.error(e.getMessage(), e);
            }
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/api/tcm/transactOrReturnMaterial", method = RequestMethod.PUT)
    public BaseDTO transactOrReturnMaterial(@RequestBody TransactOrReturnMaterialRequestDTO req) {
        BaseDTO response = new BaseDTO();
        try {
            response = traceableConfigurationListService.transactOrReturnMaterial(req);

        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        System.out.println(req);
        return response;
    }

    @RequestMapping(value = "api/tc/filter", method = RequestMethod.PUT)
    public TcFilterResponseDTO traceableConfigurationFilter(@RequestBody TcFilterRequestDTO request) throws Exception {
        TcFilterResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = traceableConfigurationListService.filterTraceableConfiguration(request);
            }
        } catch (Exception e) {
            if (!(e instanceof TIPException)) {
                logger.error(e.getMessage(), e);
            }
            response = new TcFilterResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
}
