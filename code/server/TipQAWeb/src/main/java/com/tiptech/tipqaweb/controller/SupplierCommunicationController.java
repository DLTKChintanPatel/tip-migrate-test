// LINT_TAG 967C848C80B16043E88F3852428CB15AB6C0B34EBD7CDA9F4D301BBD79F8D7DD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierCommunicationDetailRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierCommunicationDetailResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierCommunicationDuplicateCheckRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierCommunicationSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierCommunicationResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierCommunicationSaveResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.service.SupplierCommunicationService;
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

@RestController(value = "SupplierCommunicationController")
public class SupplierCommunicationController {

    final static Logger logger = LogManager.getLogger(SupplierCommunicationController.class);

    @Autowired
    SupplierCommunicationService supplierCommunicationService;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "/supplierCommunication/getLetterSetupList", method = RequestMethod.PUT)
    public SupplierCommunicationResponseDTO getLetterSetupList(@RequestBody BaseRequestDTO request) {
        SupplierCommunicationResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSRMonthlyLetter35", "SRfrmSrLetterText468"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    return supplierCommunicationService.getLetterSetupList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SupplierCommunicationResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/supplierCommunication/saveLetterSetup", method = RequestMethod.PUT)
    public SupplierCommunicationSaveResponseDTO saveLetterSetup(@RequestBody SupplierCommunicationSaveRequestDTO request) {
        SupplierCommunicationSaveResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSrLetterText468"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    return supplierCommunicationService.saveLetterSetup(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SupplierCommunicationSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/supplierCommunication/deleteLetterSetup", method = RequestMethod.PUT)
    public SupplierCommunicationSaveResponseDTO deleteLetterSetup(@RequestBody SupplierCommunicationSaveRequestDTO request) {
        SupplierCommunicationSaveResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSrLetterText468"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    return supplierCommunicationService.deleteLetterSetup(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SupplierCommunicationSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/supplierCommunication/getLetterSetupDetails", method = RequestMethod.PUT)
    public SupplierCommunicationDetailResponseDTO getLetterSetupDetails(@RequestBody SupplierCommunicationDetailRequestDTO request) {
        SupplierCommunicationDetailResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSrLetterText468"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    return supplierCommunicationService.getLetterSetupDetails(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SupplierCommunicationDetailResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/supplierCommunication/checkForDuplicateLetterType", method = RequestMethod.PUT)
    public SupplierCommunicationSaveResponseDTO checkForDuplicateLetterType(@RequestBody SupplierCommunicationDuplicateCheckRequestDTO request) {
        SupplierCommunicationSaveResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSrLetterText468"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    return supplierCommunicationService.checkForDuplicateLetterType(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SupplierCommunicationSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
