// LINT_TAG AAAE0836A5D9178B36B6B1A06D58DF61AF4603DD6423DCB1905DF76DD2ADB12A
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.CreateOrUpdateItemMasterHoldRequestDTO;
import com.tiptech.tipqaservices.dto.ItemMasterHoldListResponseDTO;
import com.tiptech.tipqaservices.dto.ItemMasterHoldRequestDTO;
import com.tiptech.tipqaservices.dto.ItemMasterHoldResponseDTO;
import com.tiptech.tipqaservices.service.ItemMasterHoldService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

@RestController(value = "ItemMasterHoldController")
public class ItemMasterHoldController {
    final static Logger logger = LogManager.getLogger(ItemMasterHoldController.class);
    
    @Autowired
    ItemMasterHoldService itemMasterHoldService;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "/getItemMasterOnHold", method = RequestMethod.PUT)
    public @ResponseBody ItemMasterHoldResponseDTO getItemMasterOnHold(@RequestBody ItemMasterHoldRequestDTO req){
        ItemMasterHoldResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4", "SFEfrmGSerialAssignments822", "SNfrmGSerialAssignments5", "SFEfrmSfeProcess822", "SNfrmSnTestInsp5", "SFEfrmSfeProcess822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return itemMasterHoldService.getItemMasterOnHold(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ItemMasterHoldResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }    
    
    @RequestMapping(value = "itemMaster/getItemMasterHoldList", method = RequestMethod.PUT)
    public @ResponseBody ItemMasterHoldListResponseDTO getItemMasterHoldList(@RequestBody ItemMasterHoldRequestDTO req){
        ItemMasterHoldListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmItemMaster953", "IPfrmIpInspect4"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return itemMasterHoldService.getItemMasterHoldList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ItemMasterHoldListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }   
    
    @RequestMapping(value = "itemMaster/getItemMasterHoldAuditList", method = RequestMethod.PUT)
    public @ResponseBody ItemMasterHoldListResponseDTO getItemMasterHoldAuditList(@RequestBody ItemMasterHoldRequestDTO req){
        ItemMasterHoldListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmItemMaster953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return itemMasterHoldService.getItemMasterHoldAuditList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ItemMasterHoldListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }  
    
    @RequestMapping(value = "itemMaster/holdOrReleasePart", method = RequestMethod.PUT)
    public @ResponseBody CreateOrUpdateItemMasterHoldRequestDTO holdOrReleasePart(@RequestBody CreateOrUpdateItemMasterHoldRequestDTO req){
        CreateOrUpdateItemMasterHoldRequestDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmItemMaster953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                return itemMasterHoldService.createOrUpdateItemMaster(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CreateOrUpdateItemMasterHoldRequestDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    } 
    
    
    
}
