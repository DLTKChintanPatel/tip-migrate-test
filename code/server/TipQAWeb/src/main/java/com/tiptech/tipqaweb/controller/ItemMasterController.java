// LINT_TAG 5CFCA6628422CB42E4B284676BE7A248B9D5A550D94EAFC1CFB782DE0C3B597D
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.FindPartNumberRequestDTO;
import com.tiptech.tipqaservices.dto.FindPartNumberResponseDTO;
import com.tiptech.tipqaservices.dto.GetIntervalControlRequestDTO;
import com.tiptech.tipqaservices.dto.GetIntervalControlResponseDTO;
import com.tiptech.tipqaservices.dto.GetRelatedSegmentListRequestDTO;
import com.tiptech.tipqaservices.dto.GetRelatedSegmentListResponseDTO;
import com.tiptech.tipqaservices.dto.ItemMasterRequestDTO;
import com.tiptech.tipqaservices.dto.ItemMasterResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartNumberInfoRequestDTO;
import com.tiptech.tipqaservices.dto.SaveUpdateIntervalControlRequestDTO;
import com.tiptech.tipqaservices.dto.SaveUpdateRelatedSegmentRequestDTO;
import com.tiptech.tipqaservices.service.ItemMasterService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
@RestController(value = "ItemMasterController")
public class ItemMasterController {
    
    final static Logger logger = LogManager.getLogger(ItemMasterController.class);
    
    @Autowired
    ItemMasterService itemMasterService;

    @Autowired
    private HttpSession httpSession;
    
    @RequestMapping(value = "itemMaster/getItemMaster", method = RequestMethod.PUT)
    public @ResponseBody ItemMasterResponseDTO getItemMaster(@RequestBody ItemMasterRequestDTO req){
        ItemMasterResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"APQfrmApqProcess1075", "CMfrmCmProcess1130", "IPfrmIpCharacteristicManagement4",
                "MDtsGCustPartRel964", "GTfrmGtMaintBase231", "MDfrmItemMaster953", "IPfrmIpCriteria121","CHfrmChProcess502",
                "CHtsProduct503", "CHtsComplaint503", "CHfrmChType506", "CAfrmCaProcess1", "SFEfrmIpFirstReceipt827",
                "FMEfrmFmeProcess1098","IPfrmIpInspect4", "IPfrmIpRecord121","IPfrmIpSkipLot121", "SNfrmSnLogEvents5",
                "MDfrmRouting953","SFEfrmManufacturingPlan822", "NCtsDisposition349", "NCfrmNcProcess65", "RIfrmRIInspect2",
                "RIfrmRiRecord70", "RSKfrmRskProcess1114","RSKfrmRskType1124", "SFEfrmGSerialAssignments822",
                "SNfrmGSerialAssignments5", "SNfrmSnTransHist214", "SFEfrmSfeProcess822", "SNfrmSnTestInsp5", "SNfrmSnBOM5",
                "SPCfrmSpcPastResults302", "TCMfrmMaterialAllocation998", "TCMfrmInventoryMaster998","SNfrmSnConfiguration5",
                "SNfrmSnSetup482", "SNfrmSnConfiguration5", "RIfrmRiMaster70", "RIfrmRICriteria70", "RIfrmRiFirstArticle70"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return itemMasterService.getItemMaster(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new ItemMasterResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "itemMaster/getIntervalControl", method = RequestMethod.PUT)
    public @ResponseBody
    GetIntervalControlResponseDTO getIntervalControl(@RequestBody GetIntervalControlRequestDTO req) {
        GetIntervalControlResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnEvents214", "MDfrmItemMaster953", "SNfrmSnLogEvents5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return itemMasterService.getIntervalControl(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new GetIntervalControlResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "itemMaster/saveUpdateIntervalControl", method = RequestMethod.PUT)
    public @ResponseBody
    GetIntervalControlResponseDTO saveUpdateIntervalControl(@RequestBody SaveUpdateIntervalControlRequestDTO req) {
        GetIntervalControlResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmItemMaster953"};

        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return itemMasterService.saveUpdateIntervalControl(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new GetIntervalControlResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "itemMaster/getRelatedSegmentList", method = RequestMethod.PUT)
    public @ResponseBody
    GetRelatedSegmentListResponseDTO getRelatedSegmentList(@RequestBody GetRelatedSegmentListRequestDTO req) {
        GetRelatedSegmentListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmItemMaster953", "SNfrmSnLogEvents5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return itemMasterService.getRelatedSegmentList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new GetRelatedSegmentListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "itemMaster/saveUpdateRelatedSegment", method = RequestMethod.PUT)
    public @ResponseBody
    GetRelatedSegmentListResponseDTO saveUpdateRelatedSegment(@RequestBody SaveUpdateRelatedSegmentRequestDTO req) {
        GetRelatedSegmentListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmItemMaster953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return itemMasterService.saveUpdateRelatedSegment(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new GetRelatedSegmentListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "itemMaster/getPartFamilies", method = RequestMethod.PUT)
    public @ResponseBody FindPartNumberResponseDTO getPartFamilies(@RequestBody FindPartNumberRequestDTO req) {
        FindPartNumberResponseDTO response = null;
        //this end-point is being called from find-form tip-part-family-find-form
        try {
            if (req != null && req.validate()) {
                response =  itemMasterService.getPartFamilies( req );
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new FindPartNumberResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "itemMaster/getPartNumberInfoList", method = RequestMethod.PUT)
    public @ResponseBody FindPartNumberResponseDTO getPartNumberInfoList(@RequestBody PartNumberInfoRequestDTO req) {
        FindPartNumberResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmCheckOutCustomer233", "GTfrmCheckOutEmp233", "GTfrmCheckOutSupplier233", "GTfrmTransferOutEmp233"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = itemMasterService.getPartNumberInfoList(req);
                } else {
                    throw new IllegalStateException("Unauthorized Access");
                }
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new FindPartNumberResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
}
