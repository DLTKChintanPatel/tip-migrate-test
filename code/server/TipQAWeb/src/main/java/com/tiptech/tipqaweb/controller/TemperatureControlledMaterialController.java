// LINT_TAG A9F27F22E895B96D58211EC72854793FB815A7FA84F0FFE7CF92933B726C8C46
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.InvAndInStatusResponseDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryListResponseDTO;
import com.tiptech.tipqaservices.dto.GetInventoryRecordForTransactionOutRequestDTO;
import com.tiptech.tipqaservices.dto.GetInventoryRecordForTransactionOutResponseDTO;
import com.tiptech.tipqaservices.dto.ImSetupListResponseDTO;
import com.tiptech.tipqaservices.dto.SaveImSetupRequestDTO;
import com.tiptech.tipqaservices.dto.SaveTcmTransactionInRecordRequestDTO;
import com.tiptech.tipqaservices.dto.SplitInventoryItemTransactionInRequestDTO;
import com.tiptech.tipqaservices.dto.TcmInventoryStatusByStatusTypeRequestDTO;
import com.tiptech.tipqaservices.dto.TcmInventoryStatusByStatusTypeResponseDTO;
import com.tiptech.tipqaservices.dto.TcmTransactionSnListResponseDTO;
import com.tiptech.tipqaservices.service.TemperatureControlledMaterialService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "TemperatureControlledMaterialController")
public class TemperatureControlledMaterialController {

    final static Logger logger = LogManager.getLogger(TemperatureControlledMaterialController.class);

    @Autowired
    private TemperatureControlledMaterialService temperatureControlledMaterialService;

    @RequestMapping(value = "tcm/getImSetupRevisionList", method = RequestMethod.PUT)
    public ImSetupListResponseDTO getImSetupRevisionList(@RequestBody BaseRequestDTO req) {
        ImSetupListResponseDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = temperatureControlledMaterialService.getImSetupRevisionList(req);
            }
        } catch (Exception e) {
            response = new ImSetupListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "tcm/saveImSetup", method = RequestMethod.PUT)
    public SaveImSetupRequestDTO saveImSetup(@RequestBody SaveImSetupRequestDTO req) {
        SaveImSetupRequestDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = temperatureControlledMaterialService.saveImSetup(req);
            }
        } catch (Exception e) {
            response = new SaveImSetupRequestDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "tcm/getInventoryRecordForTransactionOut", method = RequestMethod.PUT)
    public GetInventoryRecordForTransactionOutResponseDTO getInventoryRecordForTransactionOut(@RequestBody GetInventoryRecordForTransactionOutRequestDTO req) {
        GetInventoryRecordForTransactionOutResponseDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = temperatureControlledMaterialService.getInventoryRecordForTransactionOut(req);
            }
        } catch (Exception e) {
            response = new GetInventoryRecordForTransactionOutResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "tcm/saveTcmTransactionOutRecord", method = RequestMethod.PUT)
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

    @RequestMapping(value = "tcm/getInventoryRecordForTransactionIn", method = RequestMethod.PUT)
    public GetInventoryRecordForTransactionOutResponseDTO getInventoryRecordForTransactionIn(@RequestBody GetInventoryRecordForTransactionOutRequestDTO req) {
        GetInventoryRecordForTransactionOutResponseDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = temperatureControlledMaterialService.getInventoryRecordForTransactionIn(req);
            }
        } catch (Exception e) {
            response = new GetInventoryRecordForTransactionOutResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "tcm/saveTcmTransactionInRecord", method = RequestMethod.PUT)
    public TcmTransactionSnListResponseDTO saveTcmTransactionInRecord(@RequestBody SaveTcmTransactionInRecordRequestDTO req) {
        TcmTransactionSnListResponseDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = temperatureControlledMaterialService.saveTcmTransactionInRecord(req);
            }
        } catch (Exception e) {
            response = new TcmTransactionSnListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "tcm/getInventoryStatusByStatusType", method = RequestMethod.PUT)
    public TcmInventoryStatusByStatusTypeResponseDTO getInventoryStatusByStatusType(@RequestBody TcmInventoryStatusByStatusTypeRequestDTO req) {
        TcmInventoryStatusByStatusTypeResponseDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = temperatureControlledMaterialService.getInventoryStatusByStatusType(req);
            }
        } catch (Exception e) {
            response = new TcmInventoryStatusByStatusTypeResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "tcm/splitInventoryItemTransactionIn", method = RequestMethod.PUT)
    public GetInventoryRecordForTransactionOutResponseDTO splitInventoryItemTransactionIn(@RequestBody SplitInventoryItemTransactionInRequestDTO req){
        GetInventoryRecordForTransactionOutResponseDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = temperatureControlledMaterialService.splitInventoryItemTransactionIn(req);
            }
        } catch (Exception e) {
            response = new GetInventoryRecordForTransactionOutResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "tcm/getInventoryItemNumberRecords", method = RequestMethod.PUT)
    public TCMInventoryListResponseDTO getInventoryItemNumberRecords(@RequestBody GetInventoryRecordForTransactionOutRequestDTO request){
        TCMInventoryListResponseDTO response = null;
        try{
            if(request != null && request.validate()){
                response = temperatureControlledMaterialService.getInventoryItemNumberRecords(request);
            }
        } catch(Exception e){
            response = new TCMInventoryListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "tcm/getInvAndInInventoryStatuses", method = RequestMethod.PUT)
    public InvAndInStatusResponseDTO getInvAndInInventoryStatuses(@RequestBody BaseRequestDTO request){
        InvAndInStatusResponseDTO response = null;
        try{
            if(request != null && request.validate()){
                response = temperatureControlledMaterialService.getInvAndInInventoryStatuses(request);
            }
        } catch(Exception e){
            response = new InvAndInStatusResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
}
