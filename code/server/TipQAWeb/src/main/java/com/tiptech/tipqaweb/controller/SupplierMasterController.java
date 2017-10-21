/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;


import com.tiptech.tipqadatamodel.domain.VendorSurveyResponseDTO;
import com.tiptech.tipqadatamodel.dto.EffectiveDateFlagsResponseDTO;
import com.tiptech.tipqadatamodel.dto.GBusinessUnitResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartStatusListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartStatusMassUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartStatusMassUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartStatusRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartStatusResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartStatusSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartStatusSaveResponseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CommCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SiteDetailsCreateOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.SiteDetailsCreateOrUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.SiteDetailsRequestDTO;
import com.tiptech.tipqadatamodel.dto.SiteDetailsResultDTO;
import com.tiptech.tipqadatamodel.dto.SmCreateOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.SmCreateOrUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.SrCommodityStatusListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SrCommodityStatusMassUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.SrCommodityStatusMassUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.SrCommodityStatusRequestDTO;
import com.tiptech.tipqadatamodel.dto.SrCommodityStatusResponseDTO;
import com.tiptech.tipqadatamodel.dto.SrCommodityStatusSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.SrCommodityStatusSaveResponseDTO;
import com.tiptech.tipqadatamodel.dto.SrConfigurationRequestDTO;
import com.tiptech.tipqadatamodel.dto.SrConfigurationResponseDTO;
import com.tiptech.tipqadatamodel.dto.SubtierSupplierAddDTO;
import com.tiptech.tipqadatamodel.dto.SubtierSupplierDeleteDTO;
import com.tiptech.tipqadatamodel.dto.SubtierSupplierListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SubtierSupplierResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierRecoveryDocTypeResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierRecoveryList;
import com.tiptech.tipqadatamodel.dto.VendorReportSetupRequestDTO;
import com.tiptech.tipqadatamodel.dto.VendorReportSetupResponseDTO;
import com.tiptech.tipqadatamodel.dto.VendorReportSetupSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.VendorReportSetupSaveResponseDTO;
import com.tiptech.tipqadatamodel.dto.VendorSurveyCreateOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.VendorSurveyCreateOrUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.VendorSurveyRequestDTO;
import com.tiptech.tipqaservices.dto.CodeRequestDTO;
import com.tiptech.tipqaservices.dto.ProcessCapabilityUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ProcessCapabilityUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ProcessCodeListDTO;
import com.tiptech.tipqaservices.dto.SupplierListRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierListResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierProcessCapabilityListResponseDTO;
import com.tiptech.tipqaservices.dto.BaseSupplierRequestDTO;
import com.tiptech.tipqaservices.dto.SrPnCertListDTO;
import com.tiptech.tipqaservices.dto.SrQICRanksRequestDTO;
import com.tiptech.tipqaservices.dto.SrQICRanksResponseDTO;
import com.tiptech.tipqaservices.dto.SrQICRanksSaveRequestDTO;
import com.tiptech.tipqaservices.dto.SrQICRanksSaveResponseDTO;
/*import com.tiptech.tipqaservices.dto.SrQICRanksRequestDTO;
import com.tiptech.tipqaservices.dto.SrQICRanksResponseDTO;
import com.tiptech.tipqaservices.dto.SrQICRanksSaveRequestDTO;
import com.tiptech.tipqaservices.dto.SrQICRanksSaveResponseDTO;*/
import com.tiptech.tipqaservices.dto.SupplierRecoveryRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierSiteCodeListDTO;
import com.tiptech.tipqaservices.dto.SupplierSiteCodeRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierStatusListResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierStatusUpdateRequestDTO;
import com.tiptech.tipqaservices.service.SupplierMasterService;
import com.tiptech.tipqaservices.service.SupplierPartCertificationsService;
import java.util.ArrayList;
import java.util.List;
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
    
    @Autowired
    private SupplierPartCertificationsService partCertificationsService;
    
    public SupplierMasterController(){
    }
    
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
    
    @RequestMapping(value = "/supplierMaster/getSubtierSuppliersList", method = RequestMethod.PUT)
    public @ResponseBody SubtierSupplierListResponseDTO getSupplierSubtiersList(@RequestBody SupplierListRequestDTO req){
        SubtierSupplierListResponseDTO response = new SubtierSupplierListResponseDTO();
        try {
            response = supplierMasterService.getSupplierSubtiersList(req);
        } catch (Exception e){
            System.out.println(req.toString());
            logger.error(e.getMessage(),e);
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/supplierMaster/addSubtierSupplier", method = RequestMethod.PUT)
    public @ResponseBody SubtierSupplierListResponseDTO addSubtierSupplier(@RequestBody SubtierSupplierAddDTO req){
        SubtierSupplierListResponseDTO response = new SubtierSupplierListResponseDTO();
        try {
            response = supplierMasterService.addSubtierSupplier(req);
        } catch (Exception e){
            System.out.println(req.toString());
            logger.error(e.getMessage(),e);
            response.setMessage("Request failed: " + e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/supplierMaster/delSubtierSupplier", method = RequestMethod.PUT)
    public @ResponseBody SubtierSupplierListResponseDTO delSubtierSupplier(@RequestBody SubtierSupplierDeleteDTO req){
        SubtierSupplierListResponseDTO response = new SubtierSupplierListResponseDTO();
        try {
            response = supplierMasterService.delSubtierSupplier(req);
        } catch (Exception e){
            System.out.println(req.toString());
            logger.error(e.getMessage(),e);
            response.setMessage("Request failed: " + e.getMessage());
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
    
    @RequestMapping(value = "/supplierMaster/getSupplierRecoveryDocumentTypeList", method = RequestMethod.PUT)
    public @ResponseBody List<SupplierRecoveryDocTypeResponseDTO> getSupplierRecoveryDocumentTypeList(@RequestBody BaseRequestDTO req){
        try {
            return  supplierMasterService.getSupplierRecoveryDocumentTypeList(req);
        } catch (Exception e){
            logger.error(e.getMessage(),e);
            List<SupplierRecoveryDocTypeResponseDTO> response = new ArrayList();
            response.add(new SupplierRecoveryDocTypeResponseDTO());
            response.get(0).setMessage("Service failed due to unexpected exception." + e.getMessage());
            return response;
        }
    }    
    
    @RequestMapping(value = "/supplierMaster/supplierProcessCapability/list", method = RequestMethod.PUT)
    public @ResponseBody SupplierProcessCapabilityListResponseDTO supplierProcessCapabilityList(@RequestBody BaseSupplierRequestDTO req){
        SupplierProcessCapabilityListResponseDTO response = new SupplierProcessCapabilityListResponseDTO();
        try {
            response = supplierMasterService.getSupplierProcessCapabilityList(req);
        } catch (Exception e){
            logger.error(e.getMessage(),e);
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }
    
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
    }
    
    @RequestMapping(value = "/supplierMaster/processCodes", method = RequestMethod.PUT)
    public @ResponseBody ProcessCodeListDTO getProcessCodesForSr(@RequestBody BaseSupplierRequestDTO req){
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
    
    @RequestMapping(value = "/sm/getSupplierSites", method = RequestMethod.PUT)
    public @ResponseBody SupplierSiteCodeListDTO getSupplierSiteCodes(@RequestBody SupplierSiteCodeRequestDTO req){
        SupplierSiteCodeListDTO response = null;
        try {
            response = supplierMasterService.getSupplierSiteCodes(req);
        } catch (Exception e) {
            response = new SupplierSiteCodeListDTO();
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }

    @RequestMapping(value = "/supplierMaster/supplierStatus/list", method = RequestMethod.PUT)
    public @ResponseBody SupplierStatusListResponseDTO getSupplierStatusList(@RequestBody BaseSupplierRequestDTO req){
        SupplierStatusListResponseDTO response = new SupplierStatusListResponseDTO();
        try {
            response = supplierMasterService.getSupplierStatusList(req);
        } catch (Exception e){
            logger.error(e.getMessage(),e);
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/supplierMaster/supplierStatus/update", method = RequestMethod.PUT)
    public @ResponseBody SupplierStatusListResponseDTO updateSupplierStatus(@RequestBody SupplierStatusUpdateRequestDTO req){
        SupplierStatusListResponseDTO response = new SupplierStatusListResponseDTO();
        try {
            response = supplierMasterService.updateSupplierStatus(req);
        } catch (Exception e){
            logger.error(e.getMessage(),e);
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }
    
//    @RequestMapping(value = "/supplierMaster/supplierProcessCapability/update", method = RequestMethod.PUT)
//    public @ResponseBody ProcessCapabilityUpdateResponseDTO supplierProcessCapabilityList(@RequestBody ProcessCapabilityUpdateRequestDTO req){
//        ProcessCapabilityUpdateResponseDTO response = new ProcessCapabilityUpdateResponseDTO();
//        try {
//            response = supplierMasterService.updateSupplierProcessCapabilities(req);
//        } catch (Exception e){
//            logger.error(e.getMessage(),e);
//            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
//        }
//        return response;
//    }
//    
//    @RequestMapping(value = "/supplierMaster/processCodes", method = RequestMethod.PUT)
//    public @ResponseBody ProcessCodeListDTO getProcessCodesForSr(@RequestBody BaseSupplierRequestDTO req){
//        ProcessCodeListDTO response = new ProcessCodeListDTO();
//        try {
//            response = supplierMasterService.getProcessCodes(req);
//        } catch (Exception e){
//            logger.error(e.getMessage(),e);
//            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
//        }
//        return response;
//    }

    @RequestMapping(value = "/sm/partStatusList", method = RequestMethod.PUT)
    public @ResponseBody PartStatusListResponseDTO getPartStatusList(@RequestBody PartStatusRequestDTO req){
        PartStatusListResponseDTO response = new PartStatusListResponseDTO();
        try {
            response = supplierMasterService.getPartStatusList(req);
        } catch (Exception e){
            logger.error(e.getMessage(),e);
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/sm/savePartStatus", method = RequestMethod.PUT)
    public @ResponseBody PartStatusSaveResponseDTO savePartStatus(@RequestBody PartStatusSaveRequestDTO req){
        PartStatusSaveResponseDTO response = null;
        try {
            response = supplierMasterService.createOrUpdatePartStatus(req);
        } catch (Exception e) {
            response = new PartStatusSaveResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }

    @RequestMapping(value = "/sm/getPartStatusRecord", method = RequestMethod.PUT)
    public @ResponseBody PartStatusResponseDTO getPartStatusRecord(@RequestBody PartStatusRequestDTO req){
        PartStatusResponseDTO response = new PartStatusResponseDTO();
        try {
            response = supplierMasterService.getPartStatusRecord(req);
        } catch (Exception e){
            logger.error(e.getMessage(),e);
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/sm/getHostOrganization", method = RequestMethod.PUT)
    public @ResponseBody GBusinessUnitResponseDTO getHostOrganization(@RequestBody CodeRequestDTO req){
        
         GBusinessUnitResponseDTO response = null;
        try {
            response = supplierMasterService.getHostOrganization(req);
        } catch (Exception e){
            logger.error(e.getMessage(),e);
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "sm/partStatusMassUpdate", method = RequestMethod.PUT)
    public @ResponseBody PartStatusMassUpdateResponseDTO processPartStatusMassUpdate(@RequestBody PartStatusMassUpdateRequestDTO req){
        try {
            return supplierMasterService.processPartStatusMassUpdate(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            PartStatusMassUpdateResponseDTO response = new PartStatusMassUpdateResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
    @RequestMapping(value = "sm/getEffectiveDateFlags", method = RequestMethod.PUT)
    public @ResponseBody EffectiveDateFlagsResponseDTO getEffectiveDateFlags(@RequestBody VendorSurveyRequestDTO req){
        try {
            return supplierMasterService.getEffectiveDateFlags(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            EffectiveDateFlagsResponseDTO response = new EffectiveDateFlagsResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
    @RequestMapping(value = "sm/deletePartStatus", method = RequestMethod.PUT)
    public @ResponseBody Boolean deletePartStatus(@RequestBody PartStatusSaveRequestDTO req){
        try {
            return supplierMasterService.deletePartStatus(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            return false;
        }
    }
   
        @RequestMapping(value = "sm/commodityStatusList", method = RequestMethod.PUT)
    public @ResponseBody SrCommodityStatusListResponseDTO getCommodityStatusList(@RequestBody SrCommodityStatusRequestDTO req){
        SrCommodityStatusListResponseDTO response = new SrCommodityStatusListResponseDTO();
        try {
            response = supplierMasterService.getCommodityStatusList(req);
        } catch (Exception e){
            logger.error(e.getMessage(),e);
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sm/saveCommodityStatus", method = RequestMethod.PUT)
    public @ResponseBody SrCommodityStatusSaveResponseDTO saveCommodityStatus(@RequestBody SrCommodityStatusSaveRequestDTO req){
        SrCommodityStatusSaveResponseDTO response = null;
        try {
            response = supplierMasterService.saveSrCommodityStatus(req);
        } catch (Exception e) {
            response = new SrCommodityStatusSaveResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }

    @RequestMapping(value = "sm/getCommodityStatus", method = RequestMethod.PUT)
    public @ResponseBody SrCommodityStatusResponseDTO getCommodityStatusRecord(@RequestBody SrCommodityStatusRequestDTO req){
        SrCommodityStatusResponseDTO response = new SrCommodityStatusResponseDTO();
        try {
            response = supplierMasterService.getSrCommodityStatusRecord(req);
        } catch (Exception e){
            logger.error(e.getMessage(),e);
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sm/commodityStatusMassUpdate", method = RequestMethod.PUT)
    public @ResponseBody SrCommodityStatusMassUpdateResponseDTO processCommodityStatusMassUpdate(@RequestBody SrCommodityStatusMassUpdateRequestDTO req){
        try {
            return supplierMasterService.processSrCommodityStatusMassUpdate(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            SrCommodityStatusMassUpdateResponseDTO response = new SrCommodityStatusMassUpdateResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
    @RequestMapping(value = "/sm/getQualitativeAnanlysisData", method = RequestMethod.PUT)
    public @ResponseBody SrQICRanksResponseDTO getQualitativeAnanlysisData(@RequestBody SrQICRanksRequestDTO req){
        SrQICRanksResponseDTO response = null;
        try {
            response = supplierMasterService.getQADataFromDB(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
             response = new SrQICRanksResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/sm/updateSrQICRanks", method = RequestMethod.PUT)
    public @ResponseBody SrQICRanksSaveResponseDTO updateSrQICRanks(@RequestBody SrQICRanksSaveRequestDTO req){
        SrQICRanksSaveResponseDTO response = null;
        try {
            response = supplierMasterService.updateSrQICRanksRecords(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
             response = new SrQICRanksSaveResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "sm/deleteCommodityStatus", method = RequestMethod.PUT)
    public @ResponseBody Boolean deleteCommodityStatus(@RequestBody SrCommodityStatusSaveRequestDTO req){
        try {
            return supplierMasterService.deleteCommodityStatus(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            return false;
        }
    }
    
    @RequestMapping(value = "sm/getCommCodeList", method = RequestMethod.PUT)
    public @ResponseBody CommCodeListResponseDTO getCommCodeList(@RequestBody CodeRequestDTO req){
        
         CommCodeListResponseDTO response = null;
        try {
            response = supplierMasterService.getCommCodeList(req);
        } catch (Exception e){
            logger.error(e.getMessage(),e);
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }
    
        
    @RequestMapping(value = "/sm/supplierPartCertifications/list", method = RequestMethod.PUT)
    public @ResponseBody SrPnCertListDTO getSupplierPartCertificationList(@RequestBody BaseSupplierRequestDTO req){
        SrPnCertListDTO response = new SrPnCertListDTO();
        try {
            return partCertificationsService.getSupplierPartCertifications(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
}
