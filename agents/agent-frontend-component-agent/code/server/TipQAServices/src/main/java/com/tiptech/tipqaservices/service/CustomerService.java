// LINT_TAG 50D234E253397CDF28B37932F6689A480AB1143EE94D9A676F2B94C851373860
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CustomerDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.domain.GCustomer;
import com.tiptech.tipqadatamodel.domain.GCustomerParts;
import com.tiptech.tipqadatamodel.domain.GCustomerSiteContacts;
import com.tiptech.tipqadatamodel.domain.GCustomerSites;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.dto.CustomerMasterDeleteAddressRequestDTO;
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
import com.tiptech.tipqadatamodel.dto.CustomerPartNumberRelDTO;
import com.tiptech.tipqadatamodel.dto.CustomerSiteContactRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomerSiteContactResponseDTO;
import com.tiptech.tipqadatamodel.dto.CustomerSitesRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomerSitesResponseDTO;
import com.tiptech.tipqadatamodel.dto.InactiveOrActiveCustomerResponseDTO;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.CustomerRequestDTO;
import com.tiptech.tipqaservices.dto.CustomerResponseDTO;
import com.tiptech.tipqaservices.dto.DefaultCustomerSiteResponseDTO;
import com.tiptech.tipqaservices.dto.GCustomerPartRequestDTO;
import com.tiptech.tipqaservices.dto.GCustomerPartResponseDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

import static java.util.Objects.isNull;

/**
 *
 * @author Paul
 */
@Service(value = "CustomerService")
@Scope("singleton")
public class CustomerService {
    
    final static Logger logger = LogManager.getLogger(CustomerService.class);
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private CustomerDAO customerDAO;
    
    @Autowired
    private ItemDAO itemDAO;
    
    @Autowired
    private SessionFactory sessionFactory;
            
    @Autowired
    private UserInfo userInfo;
    
   public CustomerResponseDTO getCustomer(CustomerRequestDTO req) {
       CustomerResponseDTO response = new CustomerResponseDTO();
       
       List<String> buList = businessUnitService.getBusinessUnitList( req.getBusinessUnit() );
       
       GCustomer cust = customerDAO.getCustomerRecord( req.getCustomerNumber(), buList );

       GCustomerSites custSite = customerDAO.getDefaultCustomerSite(req.getCustomerNumber(), buList );
       
       response.setCustomer( cust );
       response.setCustomerSite(custSite);
       
       return response;
   }
   
    public DefaultCustomerSiteResponseDTO getDefaultCustomerSite(CustomerRequestDTO req) {
        DefaultCustomerSiteResponseDTO response = new DefaultCustomerSiteResponseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList( req.getBusinessUnit() );
        GCustomer cust = customerDAO.getCustomerRecord( req.getCustomerNumber(), buList );
        response.setCustomer( cust );
        if(cust != null) {
           GCustomerSites defaultSite = customerDAO.getDefaultCustomerSite(cust.getCustomerNumber(), buList);
           response.setCustomerSite(defaultSite);
        }
        return response;
    }
    
    @Transactional
    public CustomerMasterSaveGeneralResponseDTO saveGeneralCustomerData(CustomerMasterSaveGeneralRequestDTO request) {
        CustomerMasterSaveGeneralResponseDTO response = new CustomerMasterSaveGeneralResponseDTO();

        GCustomer gCustomer = request.getgCustomer();
        boolean isNew = false;
        if(gCustomer.getGCustomerPk() == 0) {
            isNew = true;
        }
        
        Session session = sessionFactory.getCurrentSession();
        
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(session, request.getgCustomer().getBusinessUnit());
        GCustomer aRecord = customerDAO.getCustomerRecord(gCustomer.getCustomerNumber(), businessUnitList, session);
        if(isNew) {
            if(isNull(aRecord)) {
                gCustomer.setRStatus("A");
                if(StringUtils.isEmpty(gCustomer.getAppliesToFracas())) {
                    gCustomer.setAppliesToFracas("F");
                }
                session.save(gCustomer);
                response.setgCustomer(gCustomer);
                //saving blank site is not consitant
//                GCustomerSites site = new GCustomerSites();
//                site.setCustomerNumber(gCustomer.getCustomerNumber());
//                site.setBusinessUnit(gCustomer.getBusinessUnit());
//                site.setSiteId(1);
//                site.setRStatus("A");
//                site.setUseForComplaintReport("F");
//                session.save(site);
            } else {
                response.setMessage("WARRING_DUPLICATE_CUSTOMER_RECORD");
            }
        } else {
            if(isNull(aRecord)) {
                response.setMessage("RECORD_NOT_FOUND");
            } else {
                String[] ignoreProperties = { "GCustomerPk", "businessUnit", "customerNumber" };
                PropertyHelper.copyProperties(gCustomer, aRecord, ignoreProperties);
                session.update(aRecord);
                response.setgCustomer(aRecord);
            }
        }
        return response;
    }

    public CustomerMasterSaveAddressResponseDTO saveUpdateCustomerAddress(CustomerMasterSaveAddressRequestDTO request) {
        CustomerMasterSaveAddressResponseDTO response = new CustomerMasterSaveAddressResponseDTO();

        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getgCustomerSites().getBusinessUnit());
        long numberOfCustomers = 0L;
        if(!StringHelper.isNullorEmpty(request.getgCustomerSites().getCustomerNumber())){
            List<GCustomerSites> customerSites = customerDAO.getCustomerSites(request.getgCustomerSites().getCustomerNumber(), request.getgCustomerSites().getRStatus(), businessUnitList);
            //numberOfCustomers = ((customerSites != null && !customerSites.isEmpty()) ? customerSites.size() : 0L);
            if(customerSites != null && !customerSites.isEmpty()){
                numberOfCustomers = customerSites.get(0).getSiteId();
            }
        }
        request.getgCustomerSites().setSiteId(numberOfCustomers + 1);
        if(StringHelper.isNullorEmpty(request.getgCustomerSites().getBusinessUnit())){
            request.getgCustomerSites().setBusinessUnit(userInfo.getBusinessUnit());
        }

        //check for complaint report duplicate
        if("T".equals(request.getgCustomerSites().getUseForComplaintReport())) {
            List<GCustomerSites> customerList = customerDAO.getCustomerSites(request.getgCustomerSites().getCustomerNumber(), request.getgCustomerSites().getRStatus(), businessUnitList);
            for(GCustomerSites site : customerList) {
                if("T".equals(site.getUseForComplaintReport())) {
                    site.setUseForComplaintReport("F");
                    customerDAO.saveAddressCustomerData(site);
                }
            }
        }

        customerDAO.saveAddressCustomerData(request.getgCustomerSites());
        List<GCustomerSites> customerSitesList = customerDAO.getCustomerSites(request.getgCustomerSites().getCustomerNumber(), request.getgCustomerSites().getRStatus(), businessUnitList);
        response.setgCustomerSites(customerSitesList);
        return response;
    }

    public CustomerMasterSaveAddressResponseDTO deleteCustomerAddress(CustomerMasterDeleteAddressRequestDTO request) {
        CustomerMasterSaveAddressResponseDTO response = new CustomerMasterSaveAddressResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        customerDAO.deleteCustomerAddress(request.getGCustomerSitesPk());
        List<GCustomerSites> customerSitesList = customerDAO.getCustomerSites(request.getCustomerNumber(), request.getRStatus(), businessUnitList);
        response.setgCustomerSites(customerSitesList);
        return response;
    }

    public CustomerSiteContactResponseDTO getCustomerSiteContactData(CustomerSiteContactRequestDTO request) {
        CustomerSiteContactResponseDTO response = new CustomerSiteContactResponseDTO();
        List<GCustomerSiteContacts> customerContacts = customerDAO.getCustomerSiteContactData(request.getSiteId(), request.getRStatus(), request.getCustomerNumber(), request.getBusinessUnit());
        response.setCustomerSiteContactsData(customerContacts);
        return response;
    }

    public SuccessDTO deleteCustomerContact(CustomerMasterDeleteContactRequestDTO request) {
        SuccessDTO response = new SuccessDTO();
        
        boolean res = customerDAO.deleteCustomerContact(request.getGCustomerSiteContactsPk());
        
        response.setSuccess(res);
        
        return response;
    }

    public CustomerSiteContactResponseDTO saveUpdateCustomerContact(CustomerMasterSaveContactRequestDTO request) {
        CustomerSiteContactResponseDTO response = new CustomerSiteContactResponseDTO();
        GCustomerSiteContacts siteContact = request.getgCustomerSiteContacts();
        
        if(siteContact.getGCustomerSiteContactsPk() == 0) {
            List<GCustomerSiteContacts> contacts = customerDAO.getCustomerSiteContactData(siteContact.getSiteId(), null, siteContact.getCustomerNumber(), siteContact.getBusinessUnit());
            long numberOfContacts = contacts.size();
            siteContact.setContactId(numberOfContacts + 1);
        }
        customerDAO.saveUpdateCustomerContact(siteContact);
        
        List<GCustomerSiteContacts> contactsList = new ArrayList<>();
        contactsList.add(siteContact);
        response.setCustomerSiteContactsData(contactsList);
        return response;
    }
    
    public GCustomerPartResponseDTO getCustomerPartRel(GCustomerPartRequestDTO req) {
        GCustomerPartResponseDTO response = new GCustomerPartResponseDTO();
        
        GCustomerParts res = customerDAO.getCustomerPartRel(req.getCustomerNumber(), req.getPartNumber(), req.getBusinessUnit());
        
        response.setgCustomerParts(res);
        
        return response;
    }

    @Transactional
    public CustomerSitesResponseDTO saveUpdateCustomerPartRel(CustomerMasterSavePartNumberRelRequestDTO request) {
        CustomerSitesResponseDTO response = new CustomerSitesResponseDTO();
        CustomerPartNumberRelDTO pnr = request.getPartNumberRel();
        
        Session session = sessionFactory.getCurrentSession();
        
        GItemMaster gItemMaster = itemDAO.getGItemMaster(pnr.getPartNumber(), pnr.getOrigBusinessUnit());
        if(gItemMaster == null) {
            response.setMessage("ENTER_VALID_PART_NUMBER");
            return response;
        }
        
        GCustomerParts gCustomerParts = null;
        boolean isNew = false;
        if (pnr.getGCustomerPartsPk() < 1) {
            gCustomerParts = new GCustomerParts();
            isNew = true;
        } else {
            gCustomerParts = customerDAO.getCustomerPartRel(session, pnr.getGCustomerPartsPk());
        }
        PropertyHelper.copyProperties(pnr, gCustomerParts);
        gCustomerParts.setOrigBusinessUnit(gItemMaster.getBusinessUnit());
        
        if( isNew) {
            session.save(gCustomerParts);
        }
        session.flush();
        
        List<String> buList = businessUnitService.getBusinessUnitList(session, gCustomerParts.getBusinessUnit());
        List<CustomerPartNumberRelDTO> custPartRelList = customerDAO.getCustomerPartRelList(session, gCustomerParts.getCustomerNumber(), buList);
        
        response.setCustomerPartNumberRel(custPartRelList);
                
        return response;
    }

    public CustomerSitesResponseDTO deleteCustomerPartRel(CustomerMasterDeletePartNumberRelRequestDTO request) {
        CustomerSitesResponseDTO response = new CustomerSitesResponseDTO();
        List<CustomerPartNumberRelDTO> res = new ArrayList();
        customerDAO.deleteCustomerPartRel(request.getGCustomerPartsPk());
        List<GCustomerParts> customerPartNumRel = customerDAO.getCustomerPartNumRel(request.getCustomerNumber(), request.getBusinessUnit());
        for(GCustomerParts rel : customerPartNumRel) {
            GItemMaster gItemMaster = itemDAO.getGItemMaster(rel.getPartNumber(), rel.getBusinessUnit());
            CustomerPartNumberRelDTO obj = new CustomerPartNumberRelDTO();
            PropertyHelper.copyProperties(rel, obj);
            obj.setPartDesc(gItemMaster.getPartDesc());
            res.add(obj);
        }
        response.setCustomerPartNumberRel(res);

        return response;
    }

    public InactiveOrActiveCustomerResponseDTO inactivateOrActiveCustomer(CustomerMasterInactivateCustomerRequestDTO request) {
        InactiveOrActiveCustomerResponseDTO response = new InactiveOrActiveCustomerResponseDTO();
        List<String> buList = new ArrayList();
        String bu = request.getBusinessUnit();
        buList.add(bu);
        GCustomer gCustomer = customerDAO.getCustomerRecordToActivateOrInactivate(request.getCustomerNumber(), buList);
        gCustomer.setRStatus(request.getRStatus());
        customerDAO.saveUpdateCustomerData(gCustomer);
        return response;
    }

    public CustomerMasterQueryResponseDTO getCustomerMasterQueryResult(CustomerMasterQueryRequestDTO request) {
        CustomerMasterQueryResponseDTO response = new CustomerMasterQueryResponseDTO();
        List<String> businessUnitList;
        if(request.getQueryLbu()) {
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }

        List<GCustomer> customerList = customerDAO.getCustomerInfo(request, businessUnitList);
        response.setCustomerMasterQueryList(customerList);

        return response;
    }

    public CustomerSitesResponseDTO getCustomerSites(CustomerSitesRequestDTO request) {
        CustomerSitesResponseDTO response = new CustomerSitesResponseDTO();
        
        List<String> buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());

        List<GCustomerSites> customerSitesList = customerDAO.getCustomerSites(request.getCustomerNumber(), request.getRStatus(), buList);
        List<CustomerPartNumberRelDTO> custPartRelList = customerDAO.getCustomerPartRelList(request.getCustomerNumber(), buList);
        
        response.setCustomerPartNumberRel(custPartRelList);
        response.setCustomerSitesData(customerSitesList);

        return response;
    }

    
}
