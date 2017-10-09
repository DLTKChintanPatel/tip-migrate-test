/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;


<<<<<<< HEAD
=======
import com.sun.org.apache.bcel.internal.generic.AALOAD;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.GDllCodesDAO;
import com.tiptech.tipqadatamodel.dao.GProcessCodesDAO;
import com.tiptech.tipqadatamodel.dao.SupplierMasterDAO;
import com.tiptech.tipqadatamodel.dao.SupplierRecoveryDAO;
import com.tiptech.tipqadatamodel.dto.SupplierBySiteCodeDTO;
import com.tiptech.tipqadatamodel.dto.SupplierListResultDTO;
import com.tiptech.tipqadatamodel.dto.SupplierRecoveryDetails;
import com.tiptech.tipqadatamodel.dto.SupplierRecoveryList;
import com.tiptech.tipqaservices.dto.SupplierBySiteCodeRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierBySiteCodeResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierListRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierListResponseDTO;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.dao.GVendorReportSetupDAO;
import com.tiptech.tipqadatamodel.dao.GVendorSitesDAO;
import com.tiptech.tipqadatamodel.dao.GVendorSurveyDAO;
import com.tiptech.tipqadatamodel.dao.SrConfigurationDAO;
import com.tiptech.tipqadatamodel.domain.GVendorReportSetup;
import com.tiptech.tipqadatamodel.domain.GVendorSites;
import com.tiptech.tipqadatamodel.dao.SupplierProcessCapabilityDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GHostVendorProcess;
import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import com.tiptech.tipqadatamodel.domain.SrPCodes;
import com.tiptech.tipqadatamodel.domain.GVendorSurvey;
import com.tiptech.tipqadatamodel.domain.SrConfiguration;
>>>>>>> af3208953072702f03d4c74d26ce05596107f2f3
import com.tiptech.tipqadatamodel.domain.VendorSurveyResponseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierRecoveryDocTypeResponseDTO;
import com.tiptech.tipqadatamodel.dto.SiteDetailsCreateOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.SiteDetailsCreateOrUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.SiteDetailsRequestDTO;
import com.tiptech.tipqadatamodel.dto.SiteDetailsResultDTO;
import com.tiptech.tipqadatamodel.dto.SmCreateOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.SmCreateOrUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.SrConfigurationRequestDTO;
import com.tiptech.tipqadatamodel.dto.SrConfigurationResponseDTO;
import com.tiptech.tipqadatamodel.dto.SubtierSupplierResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierRecoveryList;
import com.tiptech.tipqadatamodel.dto.VendorReportSetupRequestDTO;
import com.tiptech.tipqadatamodel.dto.VendorReportSetupResponseDTO;
import com.tiptech.tipqadatamodel.dto.VendorReportSetupSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.VendorReportSetupSaveResponseDTO;
import com.tiptech.tipqadatamodel.dto.VendorSurveyCreateOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.VendorSurveyCreateOrUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.VendorSurveyRequestDTO;
import com.tiptech.tipqaservices.dto.ProcessCapabilityUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ProcessCapabilityUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ProcessCodeListDTO;
import com.tiptech.tipqaservices.dto.SiteDetailsResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierBySiteCodeRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierBySiteCodeResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierListRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierListResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierProcessCapabilityListResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierProcessCapabilityRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierRecoveryRequestDTO;
<<<<<<< HEAD
import com.tiptech.tipqaservices.service.SupplierMasterService;
=======
import com.tiptech.tipqaservices.dto.SupplierSiteCodeListDTO;
import com.tiptech.tipqaservices.dto.SupplierSiteCodeRequestDTO;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
>>>>>>> af3208953072702f03d4c74d26ce05596107f2f3
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author rs
 */

@RestController(value = "SupplerMasterController")
public class SupplierMasterController {
    
    final static Logger logger = LogManager.getLogger(SupplierMasterController.class);
    
    @Autowired
    private SupplierMasterService supplierMasterService;
    
<<<<<<< HEAD
    public SupplierMasterController(){
    }
=======
    @Autowired
    private GDllCodesDAO gDllCodesDao;
    
    @Autowired
    BusinessUnitDAO businessUnitDao;
    
>>>>>>> af3208953072702f03d4c74d26ce05596107f2f3
    
    @RequestMapping(value = "/supplierMaster/getSupplierList", method = RequestMethod.PUT)
    public @ResponseBody SupplierListResponseDTO getSupplierList(@RequestBody SupplierListRequestDTO req){
        SupplierListResponseDTO response = null;
        try {
            response = supplierMasterService.getSupplierList(req);
        } catch (Exception e){
            System.out.println(req.toString());
            logger.error(e.getMessage(),e);
            response = new SupplierListResponseDTO();
            //response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/supplierMaster/getSubtierSuppliers", method = RequestMethod.PUT)
    public @ResponseBody SubtierSupplierResponseDTO getSupplierSubtiers(@RequestBody SupplierListRequestDTO req){
        SubtierSupplierResponseDTO response = new SubtierSupplierResponseDTO();
        try {
               response = supplierMasterService.getSupplierSubtiers(req);
        } catch (Exception e){
            System.out.println(req.toString());
            logger.error(e.getMessage(),e);
            //response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/sm/createOrUpdate", method = RequestMethod.PUT)
    public @ResponseBody SmCreateOrUpdateResponseDTO createOrUpdate(@RequestBody SmCreateOrUpdateRequestDTO req){
        SmCreateOrUpdateResponseDTO response = null;
        try {
            response = supplierMasterService.createOrUpdate(req);
        } catch (Exception e) {
            response = new SmCreateOrUpdateResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    

    @RequestMapping(value = "/supplierMaster/supplierRecoveryList", method = RequestMethod.PUT)
    public @ResponseBody SupplierRecoveryList supplierRecoveryList(@RequestBody SupplierRecoveryRequestDTO req){
        SupplierRecoveryList response = new SupplierRecoveryList();
        try {
            response = supplierMasterService.getSupplierRecoveryList(req);
        } catch (Exception e){
            logger.error(e.getMessage(),e);
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/supplierMaster/supplierProcessCapability/list", method = RequestMethod.PUT)
    public @ResponseBody SupplierProcessCapabilityListResponseDTO supplierProcessCapabilityList(@RequestBody SupplierProcessCapabilityRequestDTO req){
        SupplierProcessCapabilityListResponseDTO response = new SupplierProcessCapabilityListResponseDTO();
        try {
            response = supplierMasterService.getSupplierProcessCapabilityList(req);
        } catch (Exception e){
            logger.error(e.getMessage(),e);
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }
    
<<<<<<< HEAD
    @RequestMapping(value = "/supplierMaster/supplierProcessCapability/update", method = RequestMethod.PUT)
    public @ResponseBody ProcessCapabilityUpdateResponseDTO supplierProcessCapabilityList(@RequestBody ProcessCapabilityUpdateRequestDTO req){
        ProcessCapabilityUpdateResponseDTO response = new ProcessCapabilityUpdateResponseDTO();
        try {
            response = supplierMasterService.updateSupplierProcessCapabilities(req);
        } catch (Exception e){
            logger.error(e.getMessage(),e);
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
=======
    public SubtierSupplierResponseDTO getSupplierSubtiers(SupplierListRequestDTO req){
        
        List<String> temp = gVendorDAO.getSubtierSuppliers(req.getSupplierNumber(),req.getSiteCode(), req.getBusinessUnit());
        
        SubtierSupplierResponseDTO response = new SubtierSupplierResponseDTO();
        
        response.setSubtierSuppliers(temp);
           return response;
    }
    public List<SupplierRecoveryDocTypeResponseDTO> getSupplierRecoveryDocumentTypeList(BaseRequestDTO request){
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<SupplierRecoveryDocTypeResponseDTO> response = (List<SupplierRecoveryDocTypeResponseDTO>)(Object)gDllCodesDao.getGDllCodeList(businessUnitList, 57);
        
        return response;        
    }
    public SupplierRecoveryList getSupplierRecoveryList(SupplierRecoveryRequestDTO req){
        SupplierRecoveryList response = new SupplierRecoveryList();
        List<SupplierRecoveryDetails> supRecovery = supplierRecoveryDAO.getSupplierRecoveryList(req.getSupplierList(), req.getCaNumberList(), 
                req.getReferenceDocumentList(), req.getDocTypeList(), req.getBusinessUnit(), req.getMasterBusinessUnit());
        response.setSupplierRecovery(supRecovery); 
       return response;
>>>>>>> af3208953072702f03d4c74d26ce05596107f2f3
    }
    
    @RequestMapping(value = "/supplierMaster/processCodes", method = RequestMethod.PUT)
    public @ResponseBody ProcessCodeListDTO getProcessCodesForSr(@RequestBody SupplierProcessCapabilityRequestDTO req){
        ProcessCodeListDTO response = new ProcessCodeListDTO();
        try {
            response = supplierMasterService.getProcessCodes(req);
        } catch (Exception e){
            logger.error(e.getMessage(),e);
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/supplierMaster/getSiteDetails", method = RequestMethod.PUT)
    public @ResponseBody SiteDetailsResultDTO getSiteDeteails(@RequestBody SiteDetailsRequestDTO req){
        SiteDetailsResultDTO response = null;                                                         
        try {
            response = supplierMasterService.getSiteDetails(req);
        } catch (Exception e){
            System.out.println(req.toString());
            logger.error(e.getMessage(),e);
            response = new SiteDetailsResultDTO();
            //response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/sm/createOrUpdateSiteDetails", method = RequestMethod.PUT)
    public @ResponseBody SiteDetailsCreateOrUpdateResponseDTO createOrUpdateSiteDetails(@RequestBody SiteDetailsCreateOrUpdateRequestDTO req){
        SiteDetailsCreateOrUpdateResponseDTO response = null;
        try {
            response = supplierMasterService.createOrUpdateSiteDetails(req);
        } catch (Exception e) {
            response = new SiteDetailsCreateOrUpdateResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/sm/getSrConfigurationDetails", method = RequestMethod.PUT)
    public @ResponseBody SrConfigurationResponseDTO getSrConfigurationDetails(@RequestBody SrConfigurationRequestDTO req){
        SrConfigurationResponseDTO response = null;
        try {
            response = supplierMasterService.getSrConfigurationDetails(req);
        } catch (Exception e) {
            response = new SrConfigurationResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
       

    @RequestMapping(value = "/sm/getReportSetupRecord", method = RequestMethod.PUT)
    public @ResponseBody VendorReportSetupResponseDTO getReportSetupRecord(@RequestBody VendorReportSetupRequestDTO req){
        VendorReportSetupResponseDTO response = null;
        try {
            response = supplierMasterService.getReportSetupRecord(req);
        } catch (Exception e) {
            response = new VendorReportSetupResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/sm/saveReportSetupRecord", method = RequestMethod.PUT)
    public @ResponseBody VendorReportSetupSaveResponseDTO saveReportSetupRecord(@RequestBody VendorReportSetupSaveRequestDTO req){
        VendorReportSetupSaveResponseDTO response = null;
        try {
            response = supplierMasterService.createOrUpdateVendorReportSetup(req);
        } catch (Exception e) {
            response = new VendorReportSetupSaveResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/sm/getSurveyRecord", method = RequestMethod.PUT)
    public @ResponseBody VendorSurveyResponseDTO getSurveyRecord(@RequestBody VendorSurveyRequestDTO req){
        VendorSurveyResponseDTO response = null;
        try {
            response = supplierMasterService.getSurveyRecord(req);
        } catch (Exception e) {
            response = new VendorSurveyResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/sm/saveSurveyRecord", method = RequestMethod.PUT)
    public @ResponseBody VendorSurveyCreateOrUpdateResponseDTO saveSurveyRecord(@RequestBody VendorSurveyCreateOrUpdateRequestDTO req){
        VendorSurveyCreateOrUpdateResponseDTO response = null;
        try {
            response = supplierMasterService.createOrUpdateVendorSurvey(req);
        } catch (Exception e) {
            response = new VendorSurveyCreateOrUpdateResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
<<<<<<< HEAD


=======
    
    public SupplierSiteCodeListDTO getSupplierSiteCodes(SupplierSiteCodeRequestDTO request){
        SupplierSiteCodeListDTO response = new SupplierSiteCodeListDTO();
        List<GVendorSites> supplierSites = gVendorSitesDAO.getVendorSites(request.getSupplierNumber(), request.getBusinessUnit());
        GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit(request.getBusinessUnit());
        List<String> siteCodes = new ArrayList<>();
        for(GVendorSites site: supplierSites){
            if(!site.getSiteCode().equals(gBusinessUnit.getDefaultSiteCode())){
                siteCodes.add(site.getSiteCode());
            }
        }
        response.setSiteCodeList(siteCodes);
        return response;
    }
>>>>>>> af3208953072702f03d4c74d26ce05596107f2f3
}
