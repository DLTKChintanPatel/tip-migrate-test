// LINT_TAG AB10ADB474AB95445D9D280C5397E0355EAEDAB8625B18FBC90601D067411800
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.InvAndInStatusResponseDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ValidateResponseDTO;
import com.tiptech.tipqaservices.dto.AvailableMaterialResponseDTO;
import com.tiptech.tipqaservices.dto.GetInventoryRecordForTransactionOutRequestDTO;
import com.tiptech.tipqaservices.dto.GetInventoryRecordForTransactionOutResponseDTO;
import com.tiptech.tipqaservices.dto.GetInventoryRecordListForTransactionRequestDTO;
import com.tiptech.tipqaservices.dto.GetInventoryRecordListForTransactionResponseDTO;
import com.tiptech.tipqaservices.dto.GtToolNumRequestDTO;
import com.tiptech.tipqaservices.dto.ImSetupListResponseDTO;
import com.tiptech.tipqaservices.dto.SaveImSetupRequestDTO;
import com.tiptech.tipqaservices.dto.SaveTcmTransactionInRecordRequestDTO;
import com.tiptech.tipqaservices.dto.SplitInventoryItemTransactionInRequestDTO;
import com.tiptech.tipqaservices.dto.TcmExcludedLocationCodeRequestDTO;
import com.tiptech.tipqaservices.dto.TcmExcludedLocationCodeResponseDTO;
import com.tiptech.tipqaservices.dto.TcmFilteredWorkOrderBomRequestDTO;
import com.tiptech.tipqaservices.dto.TcmFilteredWorkOrderBomResponseDTO;
import com.tiptech.tipqaservices.dto.TcmHostInventoryListResponseDTO;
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

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

@RestController(value = "TemperatureControlledMaterialController")
public class TemperatureControlledMaterialController {

    final static Logger logger = LogManager.getLogger(TemperatureControlledMaterialController.class);

    @Autowired
    private TemperatureControlledMaterialService temperatureControlledMaterialService;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "tcm/getImSetupRevisionList", method = RequestMethod.PUT)
    public ImSetupListResponseDTO getImSetupRevisionList(@RequestBody BaseRequestDTO req) {
        ImSetupListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmIMSetup1010"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = temperatureControlledMaterialService.getImSetupRevisionList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmIMSetup1010"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = temperatureControlledMaterialService.saveImSetup(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new SaveImSetupRequestDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "tcm/getInventoryRecordForTransactionOut", method = RequestMethod.PUT)
    public GetInventoryRecordListForTransactionResponseDTO getInventoryRecordForTransactionOut(@RequestBody GetInventoryRecordListForTransactionRequestDTO req) {
        GetInventoryRecordListForTransactionResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmTransactionOut998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = temperatureControlledMaterialService.getInventoryRecordForTransactionOut(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new GetInventoryRecordListForTransactionResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "tcm/getTcmFilteredWorkOrderBomList", method = RequestMethod.PUT)
    public TcmFilteredWorkOrderBomResponseDTO getTcmFilteredWorkOrderBomList(@RequestBody TcmFilteredWorkOrderBomRequestDTO req) {
        TcmFilteredWorkOrderBomResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmTransactionOut998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = temperatureControlledMaterialService.getTcmFilteredWorkOrderBomList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new TcmFilteredWorkOrderBomResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "tcm/getAvailableMaterialList", method = RequestMethod.PUT)
    public AvailableMaterialResponseDTO getAvailableMaterialList(@RequestBody TcmFilteredWorkOrderBomRequestDTO req) {
        AvailableMaterialResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmTransactionOut998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = temperatureControlledMaterialService.getAvailableMaterialList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new AvailableMaterialResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "tcm/saveTcmTransactionOutRecord", method = RequestMethod.PUT)
    public TcmTransactionSnListResponseDTO saveTcmTransactionOutRecord(@RequestBody GetInventoryRecordForTransactionOutResponseDTO req) {
        TcmTransactionSnListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmTransactionOut998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = temperatureControlledMaterialService.saveTcmTransactionOutRecord(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new TcmTransactionSnListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "tcm/getInventoryRecordForTransactionIn", method = RequestMethod.PUT)
    public GetInventoryRecordListForTransactionResponseDTO getInventoryRecordForTransactionIn(@RequestBody GetInventoryRecordListForTransactionRequestDTO req) {
        GetInventoryRecordListForTransactionResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmTransactionIn998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = temperatureControlledMaterialService.getInventoryRecordForTransactionIn(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new GetInventoryRecordListForTransactionResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "tcm/saveTcmTransactionInRecord", method = RequestMethod.PUT)
    public TcmTransactionSnListResponseDTO saveTcmTransactionInRecord(@RequestBody SaveTcmTransactionInRecordRequestDTO req) {
        TcmTransactionSnListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmTransactionIn998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = temperatureControlledMaterialService.saveTcmTransactionInRecord(req, false);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        //this end-point is being called from tip-inventory-item-number-find-form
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmTransactionIn998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = temperatureControlledMaterialService.splitInventoryItemTransactionIn(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmDataSegments953"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = temperatureControlledMaterialService.getInventoryItemNumberRecords(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmInventoryMaster998"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = temperatureControlledMaterialService.getInvAndInInventoryStatuses(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e){
            response = new InvAndInStatusResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "tcm/warningOverdueFreezerOrCoolerCalibrations", method = RequestMethod.PUT)
    public ValidateResponseDTO warningOverdueFreezerOrCoolerCalibrations(@RequestBody GtToolNumRequestDTO request){
        ValidateResponseDTO response = new ValidateResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmInventoryMaster998","TCMfrmTransactionIn998"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = temperatureControlledMaterialService.warningOverdueFreezerOrCoolerCalibrations(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e){
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "tcm/getExcludedLocationCodeList", method = RequestMethod.PUT)
    public TcmExcludedLocationCodeResponseDTO getExcludedLocationCodeList(@RequestBody TcmExcludedLocationCodeRequestDTO req) {
        TcmExcludedLocationCodeResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmIMSetup1010"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = temperatureControlledMaterialService.getExcludedLocationCodeList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            response = new TcmExcludedLocationCodeResponseDTO();
            logger.error(ex.getMessage(), ex);
            response.setMessage(ex.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "tcm/getHostInventoryList", method = RequestMethod.PUT)
    public TcmHostInventoryListResponseDTO getTcmHostInventoryList(@RequestBody QueryRequestDTO req)  {
        TcmHostInventoryListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmHostInventory998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = temperatureControlledMaterialService.getTcmHostInventoryList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            response = new TcmHostInventoryListResponseDTO();
            logger.error(ex.getMessage(), ex);
            response.setMessage(ex.getMessage());
        }
        return response;
    }
}
