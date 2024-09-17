// LINT_TAG DAA25E69D2D63B564334188BA2C8B172A332941EA5F4B0CBDDB43ABD6AB968E2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.CustomerMasterDeleteAddressRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CustomerMasterDeleteContactRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomerMasterDeletePartNumberRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomerMasterInactivateCustomerRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomerMasterQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomerMasterQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.CustomerMasterSaveAddressRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomerMasterSaveAddressResponseDTO;
import com.tiptech.tipqadatamodel.dto.CustomerMasterSaveContactRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomerMasterSaveGeneralRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomerMasterSaveGeneralResponseDTO;
import com.tiptech.tipqadatamodel.dto.CustomerMasterSavePartNumberRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomerSiteContactRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomerSiteContactResponseDTO;
import com.tiptech.tipqadatamodel.dto.CustomerSitesRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomerSitesResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.CustomerRequestDTO;
import com.tiptech.tipqaservices.dto.CustomerResponseDTO;
import com.tiptech.tipqaservices.dto.DefaultCustomerSiteResponseDTO;
import com.tiptech.tipqaservices.dto.GCustomerPartRequestDTO;
import com.tiptech.tipqaservices.dto.GCustomerPartResponseDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.service.CustomerService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

/**
 *
 * @author Paul
 */
@RestController(value = "CustomerController")
public class CustomerController {
    
    final static Logger logger = LogManager.getLogger(CustomerController.class);
    
    @Autowired
    private CustomerService customerService;

    @Autowired
    private HttpSession httpSession;
    
    @RequestMapping(value = "customer/getCustomer", method = RequestMethod.PUT)
    public @ResponseBody CustomerResponseDTO getCustomer(@RequestBody CustomerRequestDTO req){
        CustomerResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChProcess502" , "SNfrmSnConfiguration5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = customerService.getCustomer(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new CustomerResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "customer/getCustomerDefaultSite", method = RequestMethod.PUT)
    public @ResponseBody DefaultCustomerSiteResponseDTO getCustomerDefaultSite(@RequestBody CustomerRequestDTO req){
        DefaultCustomerSiteResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                response = customerService.getDefaultCustomerSite(req);
            }
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new DefaultCustomerSiteResponseDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/saveUpdateGeneralCustomerData", method = RequestMethod.PUT)
    public CustomerMasterSaveGeneralResponseDTO saveGeneralCustomerData(@RequestBody CustomerMasterSaveGeneralRequestDTO request) {
        CustomerMasterSaveGeneralResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDtsGCustGeneral964"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = customerService.saveGeneralCustomerData(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CustomerMasterSaveGeneralResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/saveUpdateCustomerAddress", method = RequestMethod.PUT)
    public CustomerMasterSaveAddressResponseDTO saveUpdateCustomerAddress(@RequestBody CustomerMasterSaveAddressRequestDTO request) {
        CustomerMasterSaveAddressResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDtsGCustAddress964"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = customerService.saveUpdateCustomerAddress(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CustomerMasterSaveAddressResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/deleteCustomerAddress", method = RequestMethod.PUT)
    public CustomerMasterSaveAddressResponseDTO deleteCustomerAddress(@RequestBody CustomerMasterDeleteAddressRequestDTO request) {
        CustomerMasterSaveAddressResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDtsGCustAddress964"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = customerService.deleteCustomerAddress(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CustomerMasterSaveAddressResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/getCustomerSiteContactData", method = RequestMethod.PUT)
    public CustomerSiteContactResponseDTO getCustomerSiteContactData(@RequestBody CustomerSiteContactRequestDTO request) {
        CustomerSiteContactResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDtsGCustContact964"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = customerService.getCustomerSiteContactData(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CustomerSiteContactResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/deleteCustomerContact", method = RequestMethod.PUT)
    public SuccessDTO deleteCustomerContact(@RequestBody CustomerMasterDeleteContactRequestDTO request) {
        SuccessDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDtsGCustContact964"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = customerService.deleteCustomerContact(request);
                } else if (request == null) {
                    response = new SuccessDTO();
                    response.setMessage("NO_DATA_PROVIDED_FOR_REQUEST");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SuccessDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/saveUpdateCustomerContact", method = RequestMethod.PUT)
    public CustomerSiteContactResponseDTO saveUpdateCustomerContact(@RequestBody CustomerMasterSaveContactRequestDTO request) {
        CustomerSiteContactResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDtsGCustContact964"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = customerService.saveUpdateCustomerContact(request);
                } else {
                    response = new CustomerSiteContactResponseDTO();
                    response.setMessage("NO_DATA_PROVIDED_FOR_REQUEST");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CustomerSiteContactResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "customer/getCustomerPartRel", method = RequestMethod.PUT)
    public GCustomerPartResponseDTO getCustomerPartRel(@RequestBody GCustomerPartRequestDTO req) {
        GCustomerPartResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SFEfrmGSerialAssignments822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = customerService.getCustomerPartRel(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GCustomerPartResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/saveUpdateCustomerPartRel", method = RequestMethod.PUT)
    public CustomerSitesResponseDTO saveUpdateCustomerPartRel(@RequestBody CustomerMasterSavePartNumberRelRequestDTO req) {
        CustomerSitesResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDtsGCustPartRel964"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = customerService.saveUpdateCustomerPartRel(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CustomerSitesResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/deleteCustomerPartRel", method = RequestMethod.PUT)
    public CustomerSitesResponseDTO deleteCustomerPartRel(@RequestBody CustomerMasterDeletePartNumberRelRequestDTO request) {
        CustomerSitesResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDtsGCustPartRel964"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = customerService.deleteCustomerPartRel(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CustomerSitesResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/inactivateOrActiveCustomer", method = RequestMethod.PUT)
    public BaseDTO inactivateOrActiveCustomer(@RequestBody CustomerMasterInactivateCustomerRequestDTO request) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmCustomerMaster953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                customerService.inactivateOrActiveCustomer(request);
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
    
    @RequestMapping(value = "/cm/getCustomerMasterQueryResult", method = RequestMethod.PUT)
    public CustomerMasterQueryResponseDTO getCustomerMasterQueryResult(@RequestBody CustomerMasterQueryRequestDTO request) {
        CustomerMasterQueryResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmCustomerMaster953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = customerService.getCustomerMasterQueryResult(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CustomerMasterQueryResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/cm/getCustomerSites", method = RequestMethod.PUT)
    public CustomerSitesResponseDTO getCustomerSites(@RequestBody CustomerSitesRequestDTO request) {
        CustomerSitesResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmCustomerMaster953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = customerService.getCustomerSites(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CustomerSitesResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    
}
