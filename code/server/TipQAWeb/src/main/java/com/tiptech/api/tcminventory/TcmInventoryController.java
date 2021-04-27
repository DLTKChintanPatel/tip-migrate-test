// LINT_TAG 7E8A0B4176685A5AEA8B2AC3B848D27F50755F6B95D2D6FE6ABCEFA0B4BD6775
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.api.tcminventory;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventorySaveOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventorySaveOrUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.UpdateGWorkOrdersPickListRequestDTO;
import com.tiptech.tipqadatamodel.dto.UpdateLotTransactionRecordRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.GetInventoryRecordForTransactionOutResponseDTO;
import com.tiptech.tipqaservices.dto.OutboundRecordCreationNonTcmReqDTO;
import com.tiptech.tipqaservices.dto.SaveTcmTransactionInRecordRequestDTO;
import com.tiptech.tipqaservices.dto.TcFilterRequestDTO;
import com.tiptech.tipqaservices.dto.TcFilterResponseDTO;
import com.tiptech.tipqaservices.dto.TcmTransactionSnListResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationUpdateLowerLevelRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationUpdateLowerLevelResponseDTO;
import com.tiptech.tipqaservices.dto.TransactMaterialRequestDTO;
import com.tiptech.tipqaservices.service.ShopFloorService;
import com.tiptech.tipqaservices.service.TCMInventoryMasterService;
import com.tiptech.tipqaservices.service.TemperatureControlledMaterialService;
import com.tiptech.tipqaservices.service.TraceableConfigurationListService;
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
 * @author Dhaivat
 */
 @RestController(value = "TcmInventoryControllerAPI")
public class TcmInventoryController {
   
    
    final static Logger logger = LogManager.getLogger(TcmInventoryController.class);
    
    @Autowired
    private TCMInventoryMasterService tcmInventoryMasterService;

    @Autowired
    private ShopFloorService shopFloorService;

    @Autowired
    TraceableConfigurationListService traceableConfigurationListService;

    @Autowired
    private TemperatureControlledMaterialService temperatureControlledMaterialService;
    
    @RequestMapping(value = "/api/tcm/createInventoryRecord", method = RequestMethod.PUT)
    public @ResponseBody TCMInventorySaveOrUpdateResponseDTO createInventoryRecord(@RequestBody TCMInventorySaveOrUpdateRequestDTO req) throws Throwable {
        TCMInventorySaveOrUpdateResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = tcmInventoryMasterService.saveOrUpdateInventory(req, false);
            }
        } catch (Exception e) {
            response = new TCMInventorySaveOrUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/api/tcm/saveTcmTransactionInRecord", method = RequestMethod.PUT)
    public TcmTransactionSnListResponseDTO saveTcmTransactionInRecord(@RequestBody SaveTcmTransactionInRecordRequestDTO req) {
        TcmTransactionSnListResponseDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = temperatureControlledMaterialService.saveTcmTransactionInRecord(req, true);
            }
        } catch (Exception e) {
            response = new TcmTransactionSnListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/api/tcm/saveTcmTransactionOutRecord", method = RequestMethod.PUT)
    public TcmTransactionSnListResponseDTO saveTcmTransactionOutRecord(@RequestBody GetInventoryRecordForTransactionOutResponseDTO req) {
        TcmTransactionSnListResponseDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = temperatureControlledMaterialService.saveTcmTransactionOutRecord(req);
            }
        } catch (Exception e) {
            response = new TcmTransactionSnListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/api/tcm/transactMaterial", method = RequestMethod.PUT)
    public BaseDTO transactMaterial(@RequestBody TransactMaterialRequestDTO req) {
         BaseDTO response = new BaseDTO();
         TCMInventorySaveOrUpdateRequestDTO inventorySaveUpdate = req.getInventorySaveUpdate();
         UpdateLotTransactionRecordRequestDTO updateLotTransaction = req.getUpdateLotTransaction();
         TraceableConfigurationUpdateLowerLevelRequestDTO updateLowerLevel = req.getUpdateLowerLevel();
         OutboundRecordCreationNonTcmReqDTO outboundRecord = req.getOutboundRecord();
         UpdateGWorkOrdersPickListRequestDTO updateGWorkOrdersPickList = req.getUpdateGWorkOrdersPickList();
        try {
            if(inventorySaveUpdate != null && inventorySaveUpdate.validate()  && updateLotTransaction != null && updateLotTransaction.validate() && updateGWorkOrdersPickList != null && updateGWorkOrdersPickList.validate() && updateLowerLevel != null && updateLowerLevel.validate() && outboundRecord != null && outboundRecord.validate()) {
                tcmInventoryMasterService.saveOrUpdateInventory(inventorySaveUpdate, true);
                shopFloorService.updateLotTransactionRecord(updateLotTransaction);
                shopFloorService.createOrUpdateGWorkOrdersPickList(updateGWorkOrdersPickList);
                traceableConfigurationListService.updateLowerLevel(updateLowerLevel);
                shopFloorService.outboundRecordCreationNonTcm(outboundRecord);
                response.setMessage("Success");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            }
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
            logger.error(e.getMessage(), e);
            response = new TcFilterResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
}
