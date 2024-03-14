// LINT_TAG A8A154A1CC7EF015B63CEE1454BEEC753597F7FDCA738D14510DFA5C03692036
package com.tiptech.tipqaweb.controller;

// import com.tiptech.tipqadatamodel.dto.*;
import com.tiptech.tipqadatamodel.dto.TCMWOChildRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMWORelationsRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMWOValidateRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMWOPatchRelationsRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMWOPatchRelationsResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.TCMWORelationChildResponseDTO;
import com.tiptech.tipqaservices.dto.TCMWORelationsResponseDTO;
import com.tiptech.tipqaservices.dto.TCMWOValidateResponseDTO;
import com.tiptech.tipqaservices.service.TCMWORelationsService;
import com.tiptech.tipqaweb.controller.codemaintenance.TCMInventoryStatusController;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.apache.logging.log4j.LogManager;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;


@RestController(value = "TCMWORelationController")
public class TCMWORelationController {
    
    final static org.apache.logging.log4j.Logger logger = LogManager.getLogger(TCMInventoryStatusController.class);
    
    @Autowired
    private TCMWORelationsService TCMWORelationsService;

    @Autowired
    private HttpSession httpSession;
    
    @RequestMapping(value = "/tcm/proc/woRelation/getRelationsList", method = RequestMethod.PUT)
    public TCMWORelationsResponseDTO getRelationsList(@RequestBody TCMWORelationsRequestDTO request) {
        TCMWORelationsResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmWorkOrderRelation998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = TCMWORelationsService.getRelationsList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new TCMWORelationsResponseDTO();
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/tcm/proc/woRelation/getChildWorkOrder", method = RequestMethod.PUT)
    public TCMWORelationChildResponseDTO getChildWorkOrder(@RequestBody TCMWOChildRequestDTO request) {
        TCMWORelationChildResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (request != null && request.validate()) {
                response = TCMWORelationsService.getByChild(request);
            }
        } catch (Exception e) {
            response = new TCMWORelationChildResponseDTO();
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/tcm/proc/woRelation/validateRelation", method = RequestMethod.PUT)
    public TCMWOValidateResponseDTO validateRelation(@RequestBody TCMWOValidateRequestDTO request) {
        TCMWOValidateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmWorkOrderRelation998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = TCMWORelationsService.validate(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new TCMWOValidateResponseDTO();
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/tcm/proc/woRelation/patchRelations", method = RequestMethod.PUT)
    public TCMWOPatchRelationsResponseDTO patchRelations(@RequestBody TCMWOPatchRelationsRequestDTO request) {
        TCMWOPatchRelationsResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmWorkOrderRelation998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = TCMWORelationsService.patchRelations(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new TCMWOPatchRelationsResponseDTO();
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }
}
