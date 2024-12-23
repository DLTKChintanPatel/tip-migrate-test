// LINT_TAG 68954A4404EDEAAC7FA0F71E3A8543C30790A066CDC95928020AEC6215FD07E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.ImSetupResponseDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.RequalificationDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.RequalificationDataResponseDTO;
import com.tiptech.tipqadatamodel.dto.StockRoomValidationRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryDeleteOrReactivateRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryFindFormQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryGetMaxContainerDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryListDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryListFindFormResponseDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryListResponseDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryPartDataDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryPartResponseDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryPoValidationDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventorySaveOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventorySaveOrUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryValidatePoResponseDTO;
import com.tiptech.tipqadatamodel.dto.TcmInventoryWorkOrderDataDTO;
import com.tiptech.tipqadatamodel.dto.TcmInventoryListMassCompeletionRequestDTO;
import com.tiptech.tipqadatamodel.dto.TcmReQualificationResponseDTO;
import com.tiptech.tipqadatamodel.dto.TcmRequalificationRequestDTO;
import com.tiptech.tipqadatamodel.dto.ToolNumLookUpRequestDTO;
import com.tiptech.tipqadatamodel.dto.ValidateResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.AddMaterialAllocationToGridRequestDTO;
import com.tiptech.tipqaservices.dto.AddMaterialAllocationToGridResponseDTO;
import com.tiptech.tipqaservices.dto.CureMaterialAllocationRecordRequestDTO;
import com.tiptech.tipqaservices.dto.DeleteMaterialAllocationRequestDTO;
import com.tiptech.tipqaservices.dto.GetMaterialAllocationListRequestDTO;
import com.tiptech.tipqaservices.dto.GetMaterialAllocationListResponseDTO;
import com.tiptech.tipqaservices.dto.GetPnByTcmInventoryResponseDTO;
import com.tiptech.tipqaservices.dto.MaterialExpirSupOverrideRequestDTO;
import com.tiptech.tipqaservices.dto.MaterialExpirSupOverrideResponseListDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.SaveMaterialAllocationRequestDTO;
import com.tiptech.tipqaservices.dto.TCMInventoryMassUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.TCMInventoryMassUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.TCMInventoryReportRequestDTO;
import com.tiptech.tipqaservices.dto.TCMViewAllocationMassUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.TcmInventoryBaseReqDTO;
import com.tiptech.tipqaservices.dto.TcmInventoryListResponseDTO;
import com.tiptech.tipqaservices.dto.ValidateInventoryForSingleUseItemNumberRequestDTO;
import com.tiptech.tipqaservices.dto.ValidateInventoryForSingleUseItemNumberResponseDTO;
import com.tiptech.tipqaservices.dto.ViewAllocationQueryResponseDTO;
import com.tiptech.tipqaservices.dto.ViewTransactionQueryResponseDTO;
import com.tiptech.tipqaservices.service.TCMInventoryMasterService;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

/**
 *
 * @author rafiul
 */
@RestController(value = "TCMInventoryMasterController")
public class TCMInventoryMasterController {
    
    final static Logger logger = LogManager.getLogger(TCMInventoryMasterController.class);
    
    @Autowired
    private TCMInventoryMasterService tcmInventoryMasterService;

    @Autowired
    private HttpSession httpSession;
    
    @RequestMapping(value = "tcm/queryTcmInventoryList", method = RequestMethod.PUT)
    public TCMInventoryListResponseDTO queryTcmInventoryList(@RequestBody QueryRequestDTO req) {
        TCMInventoryListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmInventoryMaster998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = tcmInventoryMasterService.queryTcmInventoryList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new TCMInventoryListResponseDTO();
            logger.error(e.getMessage(), e);
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);

        }
        return response;
    }
    
    @RequestMapping(value = "tcm/TcmInventoryListFindForm", method = RequestMethod.PUT)
    public TCMInventoryListFindFormResponseDTO TcmInventoryListFindForm(@RequestBody TCMInventoryFindFormQueryRequestDTO req) {
        TCMInventoryListFindFormResponseDTO response = null;
        //this end-point is being called from tip-inventory-item-number-find-form
        try {
            if(req != null && req.validate()) {
                response = tcmInventoryMasterService.queryTcmInventoryListFindForm(req);
            }
        } catch (Throwable e) {
            response = new TCMInventoryListFindFormResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "tcm/getInventoryList", method = RequestMethod.PUT)
    public TCMInventoryListDTO getInventoryList(@RequestBody TCMInventoryFindFormQueryRequestDTO req) {
        TCMInventoryListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnTestInsp5", "SFEfrmSfeProcess822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = tcmInventoryMasterService.getTcmInventoryList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new TCMInventoryListDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "tcm/saveOrUpdateInventory", method = RequestMethod.PUT)
    public TCMInventorySaveOrUpdateResponseDTO saveOrUpdateInventory(@RequestBody TCMInventorySaveOrUpdateRequestDTO req) {
        TCMInventorySaveOrUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnTestInsp5", "SFEfrmSfeProcess822", "TCMfrmInventoryMaster998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = tcmInventoryMasterService.saveOrUpdateInventory(req, true);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new TCMInventorySaveOrUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "tcm/getMaxContainerVal", method = RequestMethod.PUT)
    public TCMInventoryGetMaxContainerDTO getMaxContainerVal(@RequestBody TCMInventoryFindFormQueryRequestDTO request) {
        TCMInventoryGetMaxContainerDTO response = new TCMInventoryGetMaxContainerDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmInventoryMaster998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response.setMaxContainerValue(tcmInventoryMasterService.getMaxContainerVal(request.getLotCode(), request.getPartNumber()));
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new TCMInventoryGetMaxContainerDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "tcm/deleteOrReactivateInventory", method = RequestMethod.PUT)
    public BaseDTO deleteOrReactivateInventory(@RequestBody TCMInventoryDeleteOrReactivateRequestDTO req) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmInventoryMaster998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = tcmInventoryMasterService.deleteOrReactivateInventory(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "tcm/validatePoData", method = RequestMethod.PUT)
    public TCMInventoryValidatePoResponseDTO validatePoData(@RequestBody TCMInventoryPoValidationDTO req) {
        TCMInventoryValidatePoResponseDTO response = new TCMInventoryValidatePoResponseDTO();
        response.setValidData(false);
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmInventoryMaster998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response.setValidData(tcmInventoryMasterService.validatePoData(req));
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new TCMInventoryValidatePoResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "tcm/getAdditionalPartData", method = RequestMethod.PUT)
    public TCMInventoryPartResponseDTO getAdditionalPartData(@RequestBody TCMInventoryPartDataDTO req) {
        TCMInventoryPartResponseDTO response = new TCMInventoryPartResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmInventoryMaster998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = tcmInventoryMasterService.getAdditionalPartData(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new TCMInventoryPartResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "im/addMaterialAllocationToGrid", method = RequestMethod.PUT)
    public AddMaterialAllocationToGridResponseDTO addMaterialAllocationToGrid(@RequestBody AddMaterialAllocationToGridRequestDTO request) {
        AddMaterialAllocationToGridResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmMaterialAllocation998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = tcmInventoryMasterService.addMaterialAllocationToGrid(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AddMaterialAllocationToGridResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "im/getMaterialAllocationList", method = RequestMethod.PUT)
    public GetMaterialAllocationListResponseDTO getMaterialAllocationList(@RequestBody GetMaterialAllocationListRequestDTO request) {
        GetMaterialAllocationListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmMaterialAllocation998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = tcmInventoryMasterService.getMaterialAllocationList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetMaterialAllocationListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "im/getMaterialAllocationListWithBlankDataSegment", method = RequestMethod.PUT)
    public GetMaterialAllocationListResponseDTO getMaterialAllocationListWithBlankDataSegment(@RequestBody GetMaterialAllocationListRequestDTO request) {
        GetMaterialAllocationListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnTestInsp5", "SFEfrmSfeProcess822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = tcmInventoryMasterService.getMaterialAllocationListWithBlankDataSegment(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetMaterialAllocationListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    @RequestMapping(value = "im/saveMaterialAllocationListForDataSegment", method = RequestMethod.PUT)
    public BaseDTO saveMaterialAllocationListForDataSegment(@RequestBody CureMaterialAllocationRecordRequestDTO request) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnTestInsp5", "SFEfrmSfeProcess822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = tcmInventoryMasterService.saveMaterialAllocationListForDataSegment(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "im/sfeCureMaterialAllocationRecord", method = RequestMethod.PUT)
    public BaseDTO sfeCureMaterialAllocationRecord(@RequestBody CureMaterialAllocationRecordRequestDTO request) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnTestInsp5", "SFEfrmSfeProcess822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = tcmInventoryMasterService.sfeCureMaterialAllocationRecord(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "im/saveMaterialAllocations", method = RequestMethod.PUT)
    public BaseDTO saveMaterialAllocations(@RequestBody SaveMaterialAllocationRequestDTO request) {
        BaseDTO response = new BaseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmMaterialAllocation998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = tcmInventoryMasterService.saveMaterialAllocations(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "im/deleteMaterialAllocation", method = RequestMethod.PUT)
    public BaseDTO deleteMaterialAllocation(@RequestBody DeleteMaterialAllocationRequestDTO request) {
        BaseDTO response = new BaseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmMaterialAllocation998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    tcmInventoryMasterService.deleteMaterialAllocation(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "tcm/requalification", method = RequestMethod.PUT)
    public TcmReQualificationResponseDTO requalifyInventory(@RequestBody TcmRequalificationRequestDTO request) throws Throwable {
        TcmReQualificationResponseDTO response = new TcmReQualificationResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmInventoryMaster998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    tcmInventoryMasterService.requalifyInventory(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "tcm/getRequalificationData", method = RequestMethod.PUT)
    public RequalificationDataResponseDTO getRequalificationData(@RequestBody RequalificationDataRequestDTO request) throws Throwable {
        RequalificationDataResponseDTO response = new RequalificationDataResponseDTO();
        //this end-point is not being called from front-end
        try {
            if(request != null && request.validate()) {
                response = tcmInventoryMasterService.getRequalificationData(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "tcm/getImSetup", method = RequestMethod.PUT)
    public ImSetupResponseDTO getImSetup(@RequestBody BaseRequestDTO request) throws Throwable {
        ImSetupResponseDTO response = new ImSetupResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmInventoryMaster998", "SNfrmSnTestInsp5", "SFEfrmSfeProcess822", "TCMfrmMaterialAllocation998", "SNfrmSnConfiguration5","TCMfrmTransactionOut998",
        "TCMfrmTransactionIn998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response.setImSetup(tcmInventoryMasterService.getImSetup(request));
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "tcm/validateToolNum", method = RequestMethod.PUT)
    public ValidateResponseDTO toolNumLookUp(@RequestBody ToolNumLookUpRequestDTO request) throws Throwable {
        ValidateResponseDTO response = new ValidateResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmInventoryMaster998", "SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response.setValid(tcmInventoryMasterService.validateToolNum(request));
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "tcm/getViewTransactionQueryList", method = RequestMethod.PUT)
    public ViewTransactionQueryResponseDTO getViewTransactionQueryList(@RequestBody QueryRequestDTO request) throws Throwable {
        ViewTransactionQueryResponseDTO response = new ViewTransactionQueryResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmViewTransactions998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = tcmInventoryMasterService.getViewTransactionQueryList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "im/getViewAllocationQueryList", method = RequestMethod.PUT)
    public ViewAllocationQueryResponseDTO getViewAllocationQueryList(@RequestBody QueryRequestDTO request) throws Throwable {
        ViewAllocationQueryResponseDTO response = new ViewAllocationQueryResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmViewAllocations998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = tcmInventoryMasterService.getViewAllocationQueryList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "im/massUpdateViewAllocationList", method = RequestMethod.PUT)
    public ViewAllocationQueryResponseDTO massUpdateInventoryList(@RequestBody TCMViewAllocationMassUpdateRequestDTO req) {
        ViewAllocationQueryResponseDTO response = new ViewAllocationQueryResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmViewAllocations998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = tcmInventoryMasterService.massUpdateViewAllocationList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/tcm/getLabel", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadLabel(@RequestBody TCMInventoryReportRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                ReportResponseDTO attachment = tcmInventoryMasterService.generateTcmLabel(req);
                byte[] contents = attachment.getAttachment();
                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                String filename = attachment.getFilename();
                headers.setContentDispositionFormData("attachment", filename);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "tcm/getMaterialExpirSupOverrideList", method = RequestMethod.PUT)
    public MaterialExpirSupOverrideResponseListDTO getMaterialExpirSupOverrideList(@RequestBody MaterialExpirSupOverrideRequestDTO request) throws Throwable {
        MaterialExpirSupOverrideResponseListDTO response = new MaterialExpirSupOverrideResponseListDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmViewAllocations998", "TCMfrmViewTransactions998", "SNfrmSnTestInsp5", "SFEfrmSfeProcess822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = tcmInventoryMasterService.getMaterialExpirSupOverrideList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "tcm/massUpdateInventoryList", method = RequestMethod.PUT)
    public TCMInventoryMassUpdateResponseDTO massUpdateInventoryList(@RequestBody TCMInventoryMassUpdateRequestDTO req) {
        TCMInventoryMassUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmInventoryMaster998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = tcmInventoryMasterService.massUpdateOrRequalificationInventory(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new TCMInventoryMassUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "tcm/getPnListByInventoryNumber", method = RequestMethod.PUT)
    public GetPnByTcmInventoryResponseDTO getPnListByInventoryNumber(@RequestBody TcmInventoryBaseReqDTO req) {
        GetPnByTcmInventoryResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmMaterialAllocation998", "TCMfrmTransactionIn998", "TCMfrmTransactionOut998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = tcmInventoryMasterService.getPartNumListByInventoryNum(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            response = new GetPnByTcmInventoryResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "tcm/validateMatAllocForSingleUseItemNumber", method = RequestMethod.PUT)
    public ValidateInventoryForSingleUseItemNumberResponseDTO validateMatAllocForSingleUseItemNumber(@RequestBody ValidateInventoryForSingleUseItemNumberRequestDTO request) {
        ValidateInventoryForSingleUseItemNumberResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmMaterialAllocation998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = tcmInventoryMasterService.validateMatAllocForSingleUseItemNumber(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ValidateInventoryForSingleUseItemNumberResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "tcm/getTcmInventoryListMassCompletion", method = RequestMethod.PUT)
    public TcmInventoryListResponseDTO getTcmInventoryListMassCompletion(@RequestBody TcmInventoryListMassCompeletionRequestDTO request) {
        TcmInventoryListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = tcmInventoryMasterService.getTcmInventoryListMassCompletion(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TcmInventoryListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "tcm/validateStockRoomLocation", method = RequestMethod.PUT)
    public BaseDTO validateStockRoomLocation(@RequestBody StockRoomValidationRequestDTO request) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnConfiguration5", "TCMfrmTransactionIn998","TCMfrmInventoryMaster998", "GTfrmGtMaintBase231"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = tcmInventoryMasterService.validateStockRoomLocation(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "tcm/checkWorkOrderAllocationStatus", method = RequestMethod.PUT)
    public BaseDTO checkWorkOrderAllocationStatus(@RequestBody TcmInventoryWorkOrderDataDTO req) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmMaterialAllocation998", "SFEfrmSfeProcess822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = tcmInventoryMasterService.checkWorkOrderAllocationStatus(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

}
