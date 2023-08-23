// LINT_TAG 76246BBEE017F19BFC671F7266494706C91EFD4BCA0A5A30597E6B8D05F02BAB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.GTaskCodeRequestDTO;
import com.tiptech.tipqaservices.dto.DmTaskCodeResponseDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateDmTaskCodeRequestDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateDmTaskCodeResponseDTO;
import com.tiptech.tipqaservices.service.DmTaskCodeService;
import static com.tiptech.tipqaweb.controller.DMCategoryController.logger;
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
/**
 *
 * @author Ryali
 */

@RestController(value = "DmTaskCodeController")
public class DmTaskCodeController {
    
    
    @Autowired
    private DmTaskCodeService dmTaskCodeService;

    @Autowired
    private HttpSession httpSession;
    
    
    @RequestMapping(value = "dm/getDMTaskCode", method = RequestMethod.PUT)
    public DmTaskCodeResponseDTO getDMTaskCode(@RequestBody GTaskCodeRequestDTO req) {
        DmTaskCodeResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmGTaskCodes953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = dmTaskCodeService.getDmTaskCode(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new DmTaskCodeResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    
    @RequestMapping(value = "dm/updateDMTaskCode", method = RequestMethod.PUT)
    public SaveOrUpdateDmTaskCodeResponseDTO updateDMTaskCode(@RequestBody SaveOrUpdateDmTaskCodeRequestDTO request){
        SaveOrUpdateDmTaskCodeResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmGTaskCodes953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = dmTaskCodeService.updateDmTaskCode(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveOrUpdateDmTaskCodeResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "dm/getDmTaskCodeList", method = RequestMethod.PUT)
    public @ResponseBody DmTaskCodeResponseDTO getDmTaskCodeList(@RequestBody GTaskCodeRequestDTO req) {
        DmTaskCodeResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"APQfrmApqProcess1075", "CMfrmCmProcess1130", "DMfrmDmProcess646", "RSKfrmRskProcess1114"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = dmTaskCodeService.getDmTaskCodeList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DmTaskCodeResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
}
