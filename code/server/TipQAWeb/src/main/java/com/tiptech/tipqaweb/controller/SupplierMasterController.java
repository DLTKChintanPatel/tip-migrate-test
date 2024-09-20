// LINT_TAG 4F94DB39C1605B680CACD05A5242B62C0A3F23C2C508E9309E9F13CC634475ED
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.aspect.LoggableList;
import com.tiptech.tipqadatamodel.aspect.LoggableProcessScreen;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CommCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.DMDocumentDownloadRequestDTO;
import com.tiptech.tipqadatamodel.dto.DMRepositoryRequestDTO;
import com.tiptech.tipqadatamodel.dto.DMRepositoryResultDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentListResultDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentResultDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.EffectiveDateFlagsResponseDTO;
import com.tiptech.tipqadatamodel.dto.GBusinessUnitResponseDTO;
import com.tiptech.tipqadatamodel.dto.GDmVendorRelResultDTO;
import com.tiptech.tipqadatamodel.dto.GVendorRequestDTO;
import com.tiptech.tipqadatamodel.dto.GVendorResultDTO;
import com.tiptech.tipqadatamodel.dto.PartStatusListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartStatusMassUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartStatusMassUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartStatusRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartStatusResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartStatusSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartStatusSaveResponseDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.SiteDetailsCreateOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.SiteDetailsCreateOrUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.SiteDetailsReactivateRequestDTO;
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
import com.tiptech.tipqadatamodel.dto.SrPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.SrQICRanksPreviewRequestDTO;
import com.tiptech.tipqadatamodel.dto.SrQICRanksPreviewResponseDTO;
import com.tiptech.tipqadatamodel.dto.SubtierSupplierAddDTO;
import com.tiptech.tipqadatamodel.dto.SubtierSupplierDeleteDTO;
import com.tiptech.tipqadatamodel.dto.SubtierSupplierListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SubtierSupplierResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierDefaultResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierRecoveryDocTypeResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierRecoveryList;
import com.tiptech.tipqadatamodel.dto.UserSavedQueriesRequestDTO;
import com.tiptech.tipqadatamodel.dto.UserSavedQueriesResponseDTO;
import com.tiptech.tipqadatamodel.dto.UserSavedQueryDTO;
import com.tiptech.tipqadatamodel.dto.UserSavedQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.ValidateGVendorsRequestDTO;
import com.tiptech.tipqadatamodel.dto.VendorContactDTO;
import com.tiptech.tipqadatamodel.dto.VendorReportSetupRequestDTO;
import com.tiptech.tipqadatamodel.dto.VendorReportSetupResponseDTO;
import com.tiptech.tipqadatamodel.dto.VendorReportSetupSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.VendorReportSetupSaveResponseDTO;
import com.tiptech.tipqadatamodel.dto.VendorSurveyCreateOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.VendorSurveyCreateOrUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.VendorSurveyRequestDTO;
import com.tiptech.tipqadatamodel.dto.VendorSurveyResponseDTO;
import com.tiptech.tipqadatamodel.dto.ZNextIdRequestDTO;
import com.tiptech.tipqadatamodel.dto.ZNextIdResultDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmVendorRelValidationRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.BaseSupplierChildHistoryRequestDTO;
import com.tiptech.tipqaservices.dto.BaseSupplierHistoryListResponseDTO;
import com.tiptech.tipqaservices.dto.BaseSupplierHistoryRequestDTO;
import com.tiptech.tipqaservices.dto.BaseSupplierRequestDTO;
import com.tiptech.tipqaservices.dto.CodeRequestDTO;
import com.tiptech.tipqaservices.dto.PartValidateRequestDTO;
import com.tiptech.tipqaservices.dto.ProcessCapabilityUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ProcessCapabilityUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ProcessCodeListDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.SiteDetailsListResultDTO;
import com.tiptech.tipqaservices.dto.SrCategoryRequestDTO;
import com.tiptech.tipqaservices.dto.SrPnCertListDTO;
import com.tiptech.tipqaservices.dto.SrPnCertParamsResponseDTO;
import com.tiptech.tipqaservices.dto.SrQICRanksAuditRequestDTO;
import com.tiptech.tipqaservices.dto.SrQICRanksAuditResponseDTO;
import com.tiptech.tipqaservices.dto.SrQICRanksRequestDTO;
import com.tiptech.tipqaservices.dto.SrQICRanksResponseDTO;
import com.tiptech.tipqaservices.dto.SrQICRanksSaveRequestDTO;
import com.tiptech.tipqaservices.dto.SrQICRanksSaveResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierDefaultContactRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierDefaultContactResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierListRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierListResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierPartCertificationListDTO;
import com.tiptech.tipqaservices.dto.SupplierProcessCapabilityListResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierRecoveryRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierSiteCodeListDTO;
import com.tiptech.tipqaservices.dto.SupplierSiteCodeRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierStatusListResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierStatusUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ValidateGVendorsResponseDTO;
import com.tiptech.tipqaservices.dto.VendorContactInfoRequestDTO;
import com.tiptech.tipqaservices.service.AttachmentsService;
import com.tiptech.tipqaservices.service.SupplierMasterService;
import com.tiptech.tipqaservices.service.SupplierPartCertificationsService;
import com.tiptech.tipqaservices.service.SupplierSiteMigrationService;
import com.tiptech.tipqaservices.service.ValidationService;
import com.tiptech.tipqaservices.util.ResultAndMessage;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.ArrayList;
import java.util.List;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

/*import com.tiptech.tipqaservices.dto.SrQICRanksRequestDTO;
import com.tiptech.tipqaservices.dto.SrQICRanksResponseDTO;
import com.tiptech.tipqaservices.dto.SrQICRanksSaveRequestDTO;
import com.tiptech.tipqaservices.dto.SrQICRanksSaveResponseDTO;*/

/**
 *
 * @author rs
 */
@RestController( value = "SupplerMasterController" )
public class SupplierMasterController {

    static final Logger logger = LogManager.getLogger( SupplierMasterController.class );

    @Autowired
    private SupplierMasterService supplierMasterService;

    @Autowired
    private SupplierPartCertificationsService partCertificationsService;

    @Autowired
    private AttachmentsService attachmentsService;

    @Autowired
    private ValidationService validationService;

    @Autowired
    private HttpSession httpSession;

    public SupplierMasterController () {
    }
    
    @Autowired
    private SupplierSiteMigrationService supplierSiteMigrationService;


    @LoggableList
    @RequestMapping( value = "/supplierMaster/getSupplierList", method = RequestMethod.PUT )
    public @ResponseBody
    SupplierListResponseDTO getSupplierList ( @RequestBody QueryRequestDTO req ) {
        SupplierListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3", "SRtsStatusUpdates7", "SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.getSupplierList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Throwable e ) {
            logger.error( e.getMessage(), e );
            response = new SupplierListResponseDTO();
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping( value = "/supplierMaster/getDefaultVNumbers", method = RequestMethod.PUT )
    public @ResponseBody
    SupplierDefaultResponseDTO getDefaultVNumbers () {
        //this end-point is being called from tip-query-builder component
        SupplierDefaultResponseDTO response = null;
        try {
            response = supplierMasterService.getDefaultVNumbers();
        } catch ( Throwable e ) {
            response = new SupplierDefaultResponseDTO();
            logger.error( e.getMessage(), e );
            response.setMessage( e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "/supplierMaster/getSubtierSuppliers", method = RequestMethod.PUT )
    public @ResponseBody
    SubtierSupplierResponseDTO getSupplierSubtiers ( @RequestBody SupplierListRequestDTO req ) {
        SubtierSupplierResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.getSupplierSubtiers(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SubtierSupplierResponseDTO();
            response.setMessage( e.getMessage() );
        }
        return response;
    }

    @LoggableProcessScreen
    @RequestMapping( value = "/supplierMaster/getSubtierSuppliersList", method = RequestMethod.PUT )
    public @ResponseBody
    SubtierSupplierListResponseDTO getSupplierSubtiersList ( @RequestBody SupplierListRequestDTO req ) {
        SubtierSupplierListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRtsSubtierlist7", "RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.getSupplierSubtiersList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SubtierSupplierListResponseDTO();
            response.setMessage( e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "/supplierMaster/addSubtierSupplier", method = RequestMethod.PUT )
    public @ResponseBody
    SubtierSupplierListResponseDTO addSubtierSupplier ( @RequestBody SubtierSupplierAddDTO req ) {
        SubtierSupplierListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRtsSubtierlist7"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.addSubtierSupplier(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SubtierSupplierListResponseDTO();
            response.setMessage( e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "/supplierMaster/delSubtierSupplier", method = RequestMethod.PUT )
    public @ResponseBody
    SubtierSupplierListResponseDTO delSubtierSupplier ( @RequestBody SubtierSupplierDeleteDTO req ) {
        SubtierSupplierListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRtsSubtierlist7"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.delSubtierSupplier(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SubtierSupplierListResponseDTO();
            response.setMessage( e.getMessage() );
        }
        return response;
    }
    
    @RequestMapping( value = "/sm/createOrUpdate", method = RequestMethod.PUT )
    public @ResponseBody
    SmCreateOrUpdateResponseDTO createOrUpdate ( @RequestBody SmCreateOrUpdateRequestDTO req ) {
        SmCreateOrUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.createOrUpdate(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            response = new SmCreateOrUpdateResponseDTO();
            logger.error( e.getMessage(), e );
            response.setMessage( e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "/sm/reactivateSupplier", method = RequestMethod.PUT )
    public @ResponseBody
    SmCreateOrUpdateResponseDTO reactivateSupplier ( @RequestBody BaseSupplierRequestDTO req ) {
        SmCreateOrUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.toggleSupplier(req, "A");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            response = new SmCreateOrUpdateResponseDTO();
            logger.error( e.getMessage(), e );
            response.setMessage( e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "/sm/supplier/delete", method = RequestMethod.PUT )
    public @ResponseBody
    SmCreateOrUpdateResponseDTO deleteSupplier ( @RequestBody BaseSupplierRequestDTO req ) {
        SmCreateOrUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.toggleSupplier(req, "I");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            response = new SmCreateOrUpdateResponseDTO();
            logger.error( e.getMessage(), e );
            response.setMessage( e.getMessage() );
        }
        return response;
    }

    @LoggableProcessScreen
    @RequestMapping( value = "/supplierMaster/supplierRecoveryList", method = RequestMethod.PUT )
    public @ResponseBody
    SupplierRecoveryList supplierRecoveryList ( @RequestBody SupplierRecoveryRequestDTO req ) {
        SupplierRecoveryList response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {StringHelper.isNullorEmpty(req.getMenuAccessKey()) ? "SRfrmSrSupplierRecovery3" : req.getMenuAccessKey()};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.getSupplierRecoveryList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SupplierRecoveryList();
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping( value = "/supplierMaster/getSupplierRecoveryDocumentTypeList", method = RequestMethod.PUT )
    public @ResponseBody
    List<SupplierRecoveryDocTypeResponseDTO> getSupplierRecoveryDocumentTypeList ( @RequestBody BaseRequestDTO req ) {
        List<SupplierRecoveryDocTypeResponseDTO> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSrSupplierRecovery3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return supplierMasterService.getSupplierRecoveryDocumentTypeList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new ArrayList();
            response.add( new SupplierRecoveryDocTypeResponseDTO() );
            response.get( 0 ).setMessage( e.getMessage() );
        }
        return response;
    }
   
    @LoggableProcessScreen
    @RequestMapping( value = "/supplierMaster/supplierProcessCapability/list", method = RequestMethod.PUT )
    public @ResponseBody
    SupplierProcessCapabilityListResponseDTO supplierProcessCapabilityList ( @RequestBody BaseSupplierRequestDTO req ) {
        SupplierProcessCapabilityListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRtsProcessCapability7", "SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.getSupplierProcessCapabilityList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SupplierProcessCapabilityListResponseDTO();
            response.setMessage( e.getMessage() );
        }
        return response;
    }
    
    @RequestMapping( value = "/supplierMaster/supplierProcessCapability/update", method = RequestMethod.PUT )
    public @ResponseBody
    ProcessCapabilityUpdateResponseDTO supplierProcessCapabilityList ( @RequestBody ProcessCapabilityUpdateRequestDTO req ) {
        ProcessCapabilityUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRtsProcessCapability7", "SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.updateSupplierProcessCapabilities(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new ProcessCapabilityUpdateResponseDTO();
            response.setMessage( e.getMessage() );
        }
        return response;
    }
    
    @RequestMapping( value = "/supplierMaster/processCodes", method = RequestMethod.PUT )
    public @ResponseBody
    ProcessCodeListDTO getProcessCodesForSr () {
        ProcessCodeListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRtsProcessCapability7", "SRfrmSupplier3", "NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = supplierMasterService.getProcessCodes();
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new ProcessCodeListDTO();
            response.setMessage( e.getMessage() );
        }
        return response;
    }

    @LoggableProcessScreen
    @RequestMapping( value = "/supplierMaster/getSiteDetails", method = RequestMethod.PUT )
    public @ResponseBody
    SiteDetailsResultDTO getSiteDetails ( @RequestBody SiteDetailsRequestDTO req ) {
        SiteDetailsResultDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.getSiteDetails(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            //System.out.println(req.toString());
            logger.error( e.getMessage(), e );
            response = new SiteDetailsResultDTO();
            response.setMessage( e.getMessage() );
        }
        return response;
    }
    
    @RequestMapping( value = "sm/getSiteDetailsList", method = RequestMethod.PUT )
    public @ResponseBody SiteDetailsListResultDTO getSiteDetailsList ( @RequestBody BaseSupplierRequestDTO req ) {
        SiteDetailsListResultDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.getSiteDetailsList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Throwable e ) {
            response = new SiteDetailsListResultDTO();
            logger.error( e.getMessage(), e );
            response.setMessage( e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "/sm/reactivateSiteDetails", method = RequestMethod.PUT )
    public @ResponseBody SiteDetailsCreateOrUpdateResponseDTO reactivateSiteDetails ( @RequestBody SiteDetailsReactivateRequestDTO req ) {
        SiteDetailsCreateOrUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.reactivateSiteDetails(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            response = new SiteDetailsCreateOrUpdateResponseDTO();
            logger.error( e.getMessage(), e );
            response.setMessage( e.getMessage() );
        }
        return response;
    }
    
    @RequestMapping( value = "/sm/createOrUpdateSiteDetails", method = RequestMethod.PUT )
    public @ResponseBody
    SiteDetailsCreateOrUpdateResponseDTO createOrUpdateSiteDetails ( @RequestBody SiteDetailsCreateOrUpdateRequestDTO req ) {
        SiteDetailsCreateOrUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.createOrUpdateSiteDetails(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            response = new SiteDetailsCreateOrUpdateResponseDTO();
            logger.error( e.getMessage(), e );
            response.setMessage( e.getMessage() );
        }
        return response;
    }

    @LoggableProcessScreen
    @RequestMapping( value = "/sm/getReportSetupRecord", method = RequestMethod.PUT )
    public @ResponseBody
    VendorReportSetupResponseDTO getReportSetupRecord ( @RequestBody VendorReportSetupRequestDTO req ) {
        VendorReportSetupResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.getReportSetupRecord(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            response = new VendorReportSetupResponseDTO();
            logger.error( e.getMessage(), e );
            response.setMessage( e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "/sm/saveReportSetupRecord", method = RequestMethod.PUT )
    public @ResponseBody
    VendorReportSetupSaveResponseDTO saveReportSetupRecord ( @RequestBody VendorReportSetupSaveRequestDTO req ) {
        VendorReportSetupSaveResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.createOrUpdateVendorReportSetup(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            response = new VendorReportSetupSaveResponseDTO();
            logger.error( e.getMessage(), e );
            response.setMessage( e.getMessage() );
        }
        return response;
    }

    @LoggableProcessScreen
    @RequestMapping( value = "/sm/getSurveyRecord", method = RequestMethod.PUT )
    public @ResponseBody
    VendorSurveyResponseDTO getSurveyRecord ( @RequestBody VendorSurveyRequestDTO req ) {
        VendorSurveyResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.getSurveyRecord(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            response = new VendorSurveyResponseDTO();
            logger.error( e.getMessage(), e );
            response.setMessage( e.getMessage() );
        }
        return response;
    }
    
    @RequestMapping( value = "/sm/saveSurveyRecord", method = RequestMethod.PUT )
    public @ResponseBody
    VendorSurveyCreateOrUpdateResponseDTO saveSurveyRecord ( @RequestBody VendorSurveyCreateOrUpdateRequestDTO req ) {
        VendorSurveyCreateOrUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.createOrUpdateVendorSurvey(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            response = new VendorSurveyCreateOrUpdateResponseDTO();
            logger.error( e.getMessage(), e );
            response.setMessage( e.getMessage() );
        }
        return response;
    }

    //TODO remove supplier site retrieval code
    @RequestMapping( value = "/sm/getSupplierSites", method = RequestMethod.PUT )
    public @ResponseBody
    SupplierSiteCodeListDTO getSupplierSiteCodes ( @RequestBody SupplierSiteCodeRequestDTO req ) {
        SupplierSiteCodeListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.getSupplierSiteCodes(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            response = new SupplierSiteCodeListDTO();
            logger.error( e.getMessage(), e );
            response.setMessage( e.getMessage() );
        }
        return response;
    }
    
    @RequestMapping( value = "/sm/getDefaultInternalContacts", method = RequestMethod.PUT )
    public @ResponseBody
    SupplierDefaultContactResponseDTO getDefaultInternalContacts ( @RequestBody SupplierDefaultContactRequestDTO req ) {
        SupplierDefaultContactResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"APQfrmApqProcess1075","AMfrmAMAudit384", "CMfrmCmProcess1130", "CHfrmChProcess502","CHfrmChType506","CHtsClosure503", "CAtsApprovals336", "CAtsCauseCorrect336",
        "CAtsClosure336", "CAtsDiscrepancy336", "CAtsFollowup336", "CAfrmCaType416","CAfrmCaProcess1","DMfrmDmProcess646", "NCtsApprovals349",
        "NCtsCauseCorrect349", "NCtsClosure349", "NCtsCreatePreNew349","NCtsCreatePreSupRvw349", "NCtsCreatePrePredis349", "NCtsDisposition349", "NCfrmNcProcess65", "NCfrmNcType372",
        "RSKfrmRskProcess1114", "RIfrmRIInspect2", "RIfrmRiRecord70"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.getDefaultInternalContacts(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            response = new SupplierDefaultContactResponseDTO();
            logger.error( e.getMessage(), e );
            response.setMessage( e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "/sm/getDefaultContactsWithNames", method = RequestMethod.PUT )
    public @ResponseBody
    SupplierDefaultContactResponseDTO getDefaultContactsWithNames ( @RequestBody SupplierDefaultContactRequestDTO req ) {
        SupplierDefaultContactResponseDTO response = null;
        //this end-point is being called from tip-reassignee-find-form component
        try {
            if ( req != null && req.validate() ) {
                response = supplierMasterService.getDefaultContactsWithNames( req );
            }
        } catch ( Exception e ) {
            response = new SupplierDefaultContactResponseDTO();
            logger.error( e.getMessage(), e );
            response.setMessage( e.getMessage() );
        }
        return response;
    }

    @LoggableProcessScreen
    @RequestMapping( value = "/supplierMaster/supplierStatus/list", method = RequestMethod.PUT )
    public @ResponseBody
    SupplierStatusListResponseDTO getSupplierStatusList ( @RequestBody BaseSupplierRequestDTO req ) {
        SupplierStatusListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3", "SRtsStatusUpdates7","SRtsPartStatus7"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.getSupplierStatusList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SupplierStatusListResponseDTO();
            response.setMessage( e.getMessage() );
        }
        return response;
    }
    
    @RequestMapping( value = "/supplierMaster/supplierStatus/update", method = RequestMethod.PUT )
    public @ResponseBody
    SupplierStatusListResponseDTO updateSupplierStatus ( @RequestBody SupplierStatusUpdateRequestDTO req ) {
        SupplierStatusListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRtsStatusUpdates7", "SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.updateSupplierStatus(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SupplierStatusListResponseDTO();
            response.setMessage( e.getMessage() );
        }
        return response;
    }

    /*
    @RequestMapping(value = "/supplierMaster/supplierProcessCapability/updateRelation", method = RequestMethod.PUT)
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
    } */
    @LoggableProcessScreen
    @RequestMapping( value = "/sm/partStatusList", method = RequestMethod.PUT )
    public @ResponseBody PartStatusListResponseDTO getPartStatusList ( @RequestBody PartStatusRequestDTO req ) {
        PartStatusListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.getPartStatusList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new PartStatusListResponseDTO();
            response.setMessage( e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "/sm/savePartStatus", method = RequestMethod.PUT )
    public @ResponseBody
    PartStatusSaveResponseDTO savePartStatus ( @RequestBody PartStatusSaveRequestDTO req ) {
        PartStatusSaveResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if ( req != null ) { // && req.validate()) {
                response = supplierMasterService.createOrUpdatePartStatus( req );
            }
        } catch ( Exception e ) {
            response = new PartStatusSaveResponseDTO();
            logger.error( e.getMessage(), e );
            response.setMessage( e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "/sm/getPartStatusRecord", method = RequestMethod.PUT )
    public @ResponseBody
    PartStatusResponseDTO getPartStatusRecord ( @RequestBody PartStatusRequestDTO req ) {
        PartStatusResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.getPartStatusRecord(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new PartStatusResponseDTO();
            response.setMessage( e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "/sm/getHostOrganization", method = RequestMethod.PUT )
    public @ResponseBody
    GBusinessUnitResponseDTO getHostOrganization ( @RequestBody CodeRequestDTO req ) {
        GBusinessUnitResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.getHostOrganization(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new GBusinessUnitResponseDTO();
            response.setMessage( e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "sm/partStatusMassUpdate", method = RequestMethod.PUT )
    public @ResponseBody
    PartStatusMassUpdateResponseDTO processPartStatusMassUpdate ( @RequestBody PartStatusMassUpdateRequestDTO req ) {
        PartStatusMassUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return supplierMasterService.processPartStatusMassUpdate(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new PartStatusMassUpdateResponseDTO();
            response.setMessage( e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "sm/getEffectiveDateFlags", method = RequestMethod.PUT )
    public @ResponseBody
    EffectiveDateFlagsResponseDTO getEffectiveDateFlags ( @RequestBody VendorSurveyRequestDTO req ) {
        EffectiveDateFlagsResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if ( req != null && req.validate() ) {
                return supplierMasterService.getEffectiveDateFlags( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new EffectiveDateFlagsResponseDTO();
            response.setMessage( e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "sm/deletePartStatus", method = RequestMethod.PUT )
    public @ResponseBody
    Boolean deletePartStatus ( @RequestBody PartStatusSaveRequestDTO req ) {
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return supplierMasterService.deletePartStatus(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
        }
        return false;
    }

    @LoggableProcessScreen
    @RequestMapping( value = "sm/commodityStatusList", method = RequestMethod.PUT )
    public @ResponseBody
    SrCommodityStatusListResponseDTO getCommodityStatusList ( @RequestBody SrCommodityStatusRequestDTO req ) {
        SrCommodityStatusListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.getCommodityStatusList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SrCommodityStatusListResponseDTO();
            response.setMessage( e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "sm/saveCommodityStatus", method = RequestMethod.PUT )
    public @ResponseBody
    SrCommodityStatusSaveResponseDTO saveCommodityStatus ( @RequestBody SrCommodityStatusSaveRequestDTO req ) {
        SrCommodityStatusSaveResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.saveSrCommodityStatus(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            response = new SrCommodityStatusSaveResponseDTO();
            logger.error( e.getMessage(), e );
            response.setMessage( e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "sm/getCommodityStatus", method = RequestMethod.PUT )
    public @ResponseBody
    SrCommodityStatusResponseDTO getCommodityStatusRecord ( @RequestBody SrCommodityStatusRequestDTO req ) {
        SrCommodityStatusResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if ( req != null && req.validate() ) {
                response = supplierMasterService.getSrCommodityStatusRecord( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SrCommodityStatusResponseDTO();
            response.setMessage( e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "sm/commodityStatusMassUpdate", method = RequestMethod.PUT )
    public @ResponseBody
    SrCommodityStatusMassUpdateResponseDTO processCommodityStatusMassUpdate ( @RequestBody SrCommodityStatusMassUpdateRequestDTO req ) {
        SrCommodityStatusMassUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return supplierMasterService.processSrCommodityStatusMassUpdate(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SrCommodityStatusMassUpdateResponseDTO();
            response.setMessage( e.getMessage() );
        }
        return response;
    }

    @LoggableProcessScreen
    @RequestMapping( value = "/sm/getQualitativeAnalysisData", method = RequestMethod.PUT )
    public @ResponseBody
    SrQICRanksResponseDTO getQualitativeAnalysisData ( @RequestBody SrQICRanksRequestDTO req ) {
        SrQICRanksResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.getQualitativeAnalysisData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SrQICRanksResponseDTO();
            response.setMessage( e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "/sm/updateSrQICRanks", method = RequestMethod.PUT )
    public @ResponseBody
    SrQICRanksSaveResponseDTO updateSrQICRanks ( @RequestBody SrQICRanksSaveRequestDTO req ) {
        SrQICRanksSaveResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.updateSrQICRanksRecords(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SrQICRanksSaveResponseDTO();
            response.setMessage( e.getMessage() );
        }
        return response;
    }
    
    @RequestMapping( value = "/sm/getSrQICRanksAudit", method = RequestMethod.PUT )
    public @ResponseBody
    SrQICRanksAuditResponseDTO updateSrQICRanks ( @RequestBody SrQICRanksAuditRequestDTO req ) {
        SrQICRanksAuditResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = supplierMasterService.getSrQICRanksAudit(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SrQICRanksAuditResponseDTO();
            response.setMessage( e.getMessage() );
        }
        return response;
    }
    
    @RequestMapping( value = "/sm/previewSrQICRanks", method = RequestMethod.PUT )
    public @ResponseBody SrQICRanksPreviewResponseDTO previewSrQICRanks ( @RequestBody SrQICRanksPreviewRequestDTO req ) {
        SrQICRanksPreviewResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.previewSrQICRanks(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SrQICRanksPreviewResponseDTO();
            response.setMessage( e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "sm/deleteCommodityStatus", method = RequestMethod.PUT )
    public @ResponseBody
    Boolean deleteCommodityStatus ( @RequestBody SrCommodityStatusSaveRequestDTO req ) {
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return supplierMasterService.deleteCommodityStatus(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
        }
        return false;
    }

    @RequestMapping( value = "sm/getCommCodeList", method = RequestMethod.PUT )
    public @ResponseBody
    CommCodeListResponseDTO getCommCodeList ( @RequestBody CodeRequestDTO req ) {
        CommCodeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.getCommCodeList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new CommCodeListResponseDTO();
            response.setMessage( e.getMessage() );
        }
        return response;
    }
    
    @LoggableProcessScreen
    @RequestMapping( value = "/sm/supplierPartCertifications/list", method = RequestMethod.PUT )
    public @ResponseBody
    SrPnCertListDTO getSupplierPartCertificationList ( @RequestBody BaseSupplierRequestDTO req ) {
        SrPnCertListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return partCertificationsService.getSupplierPartCertifications(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SrPnCertListDTO();
            response.setMessage( e.getMessage() );
        }
        return response;
    }
    
    @RequestMapping( value = "/sm/supplierPartCertifications/update", method = RequestMethod.PUT )
    public @ResponseBody
    SrPnCertListDTO updateSupplierPartCertificationList ( @RequestBody SupplierPartCertificationListDTO req ) {
        SrPnCertListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = partCertificationsService.updateSupplierPartCertifications(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SrPnCertListDTO();
            response.setMessage( e.getMessage() );
        }
        return response;
    }
    
    @RequestMapping( value = "/sm/supplierPartCertifications/params", method = RequestMethod.PUT )
    public SrPnCertParamsResponseDTO getPnCertParams ( @RequestBody SrCategoryRequestDTO request ) {
        SrPnCertParamsResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = partCertificationsService.getPnCertParams(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new SrPnCertParamsResponseDTO();
            response.setMessage( e.getMessage() );
            response.setMessageType( EnumTypes.MESSAGE_TYPE.ERROR );
        }
        return response;
    }

    @LoggableProcessScreen
    @RequestMapping( value = "/sm/dmDocumentList", method = RequestMethod.PUT )
    public @ResponseBody
    DmDocumentListResultDTO getDmDocumentList ( @RequestBody DmDocumentRequestDTO req ) {
        DmDocumentListResultDTO response = null;
        List<DmDocumentResultDTO> resultList = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.validateRequest(req);
                    resultList = supplierMasterService.getDmDocumentList(req);
                    response.setResultList(resultList);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response = new DmDocumentListResultDTO();
            response.setMessage( e.getMessage() );
        }
        return response;
    }

    //Not in use. downloadDMDocument in Attachment Controller is being used.
    //@RequestMapping(value="/sm/downloadDMDocument", consumes=MediaType.APPLICATION_JSON_VALUE, method=RequestMethod.POST)
    @RequestMapping( value = "/sm/downloadDMDocument", method = RequestMethod.PUT )
    public ResponseEntity<byte[]> downloadDMDocument ( @RequestParam DMDocumentDownloadRequestDTO req ) {
        ResponseEntity<byte[]> response = null;
        //this end-point is not being called from front-end
        try {
            //if (req != null && req.validate()) {
            AttachmentResponseDTO attachment
                    = attachmentsService.getDMDocumentFile( req.getDmsn(), req.getDocRev(), req.getFileName(), req.getBusinessUnit(), false, "");

            byte[] contents = attachment.getAttachment();

            HttpHeaders headers = new HttpHeaders();
            //MediaType.
            //headers.setContentType(MediaType.APPLICATION_OCTET_STREAM); //lgh: need a good way to detect type based on file extension or stream
            headers.setContentType( MediaType.MULTIPART_FORM_DATA ); //lgh: need a good way to detect type based on file extension or stream
            String filename = attachment.getFilename();

            headers.setContentDispositionFormData( "attachment", filename );
            headers.setCacheControl( "must-revalidate, post-check=0, pre-check=0" );
            response = new ResponseEntity<>( contents, headers, HttpStatus.OK );
            //}
        } catch ( Exception e ) {
            System.out.println( " dmsm : " + req.getDmsn() + ", docRev : " + req.getDocRev() + ", fileName : "
                    + req.getFileName() + ", businessUnit : " + req.getBusinessUnit() );
            logger.error( e.getMessage(), e );
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData( "", "" );
            byte[] contents = new byte[0];
            response = new ResponseEntity<>( contents, headers, HttpStatus.INTERNAL_SERVER_ERROR );
            //response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }

    @RequestMapping( value = "/sm/getMaxDmRepository", method = RequestMethod.PUT )
    public @ResponseBody
    DMRepositoryResultDTO getMaxDmRepository ( @RequestBody DMRepositoryRequestDTO req ) {
        DMRepositoryResultDTO result = null;
        //this end-point is not being called from front-end
        try {
            if ( req != null && req.validate() ) {
                result = supplierMasterService.getMaxDmRepository( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            result = new DMRepositoryResultDTO();
            result.setMessage( e.getMessage() );
        }
        return result;
    }

    @RequestMapping( value = "/sm/getDmRepository", method = RequestMethod.PUT )
    public @ResponseBody
    DMRepositoryResultDTO getDmRepository ( @RequestBody DMRepositoryRequestDTO req ) {
        DMRepositoryResultDTO result = null;
        //this end-point is not being called from front-end
        try {
            if ( req != null && req.validate() ) {
                result = supplierMasterService.getDmRepository( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            result = new DMRepositoryResultDTO();
            result.setMessage( e.getMessage() );
        }
        return result;
    }

    @RequestMapping( value = "/sm/getMaxDmDocument", method = RequestMethod.PUT )
    public @ResponseBody
    DmDocumentResultDTO getMaxDmDocument ( @RequestBody DmDocumentRequestDTO req ) {
        DmDocumentResultDTO result = null;
        //this end-point is not being called from front-end
        try {
            if ( req != null && req.validate() ) {
                result = supplierMasterService.getMaxDmDocument( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            result = new DmDocumentResultDTO();
            result.setMessage( e.getMessage() );
        }
        return result;
    }

    @RequestMapping( value = "/sm/getDmDocument", method = RequestMethod.PUT )
    public @ResponseBody
    DmDocumentResultDTO getDmDocument ( @RequestBody DmDocumentRequestDTO req ) {
        DmDocumentResultDTO result = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMtsEvaluation659", "SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    result = supplierMasterService.getDmDocument(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            result = new DmDocumentResultDTO();
            result.setMessage( e.getMessage() );
            result.setSuccess( Boolean.FALSE );
        }
        return result;
    }

    @RequestMapping( value = "/smDmDocumentResultDTO/isDmsnUnique", method = RequestMethod.PUT )
    public @ResponseBody
    DmDocumentResultDTO isDmsnUnique ( @RequestBody DmDocumentRequestDTO req ) {
        DmDocumentResultDTO result = null;
        //this end-point is not being called from front-end
        try {
            if ( req != null && req.validate() ) {
                result = supplierMasterService.isDmsnUnique( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            result = new DmDocumentResultDTO();
            result.setMessage( e.getMessage() );
            result.setSuccess( Boolean.FALSE );
        }
        return result;
    }

    @RequestMapping( value = "/sm/addDmDocument", method = RequestMethod.PUT )
    public @ResponseBody
    DMRepositoryResultDTO addDmDocument ( @RequestBody DmDocumentSaveRequestDTO req ) {
        DMRepositoryResultDTO result = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    result = supplierMasterService.addDmDocument(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            result = new DMRepositoryResultDTO();
            result.setMessage( e.getMessage() );
        }
        return result;
    }

    @RequestMapping( value = "   ", method = RequestMethod.PUT )
    public @ResponseBody
    ZNextIdResultDTO getZNextId ( @RequestBody ZNextIdRequestDTO req ) {
        ZNextIdResultDTO result = null;
        try {
            if ( req != null && req.validate() ) {
                result = supplierMasterService.getZNextId( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            result = new ZNextIdResultDTO();
            result.setMessage( e.getMessage() );
        }
        return result;
    }

    @RequestMapping( value = "/sm/saveUserSavedQuery", method = RequestMethod.PUT )
    public @ResponseBody
    UserSavedQueryResponseDTO saveUserSavedQuery ( @RequestBody UserSavedQueryDTO req ) {
        UserSavedQueryResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if ( req != null && req.validate() ) {
                response = supplierMasterService.createOrUpdateUserSavedQuery( req );
            }
        } catch ( Exception e ) {
            response = new UserSavedQueryResponseDTO();
            logger.error( e.getMessage(), e );
            response.setMessage( e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "/sm/getUserSavedQueries", method = RequestMethod.PUT )
    public @ResponseBody
    UserSavedQueriesResponseDTO getUserSavedQueries ( @RequestBody UserSavedQueriesRequestDTO req ) {
        UserSavedQueriesResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if ( req != null && req.validate() ) {
                response = new UserSavedQueriesResponseDTO();
                List<UserSavedQueryDTO> savedQueries = supplierMasterService.getUserSavedQueries( req.getLoginId() );
                response.setSavedQueries( savedQueries );
            }
        } catch ( Exception e ) {
            response = new UserSavedQueriesResponseDTO();
            logger.error( e.getMessage(), e );
            response.setMessage( e.getMessage() );
        }
        return response;
    }

    @RequestMapping( value = "/sm/deleteUserSavedQuery", method = RequestMethod.PUT )
    public @ResponseBody
    BaseDTO deleteUserSavedQuery ( @RequestBody UserSavedQueryDTO req ) {
        BaseDTO result = null;
        //this end-point is not being called from front-end
        try {
            if ( req != null && req.validate() ) {
                supplierMasterService.deleteUserSavedQuery( req );
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            result = new BaseDTO();
            result.setMessage( e.getMessage() );
        }
        return result;
    }

    @RequestMapping( value = "/sm/addGDmVendorRel", method = RequestMethod.PUT )
    public @ResponseBody
    DMRepositoryResultDTO addGDmVendorRel ( @RequestBody DmDocumentSaveRequestDTO req ) {
        DMRepositoryResultDTO result = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    result = supplierMasterService.addGDmVendorRel(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            result = new DMRepositoryResultDTO();
            result.setMessage( e.getMessage() );
        }
        return result;
    }

    @RequestMapping( value = "/sm/deleteGDmVendorRel", method = RequestMethod.PUT )
    public @ResponseBody
    GDmVendorRelResultDTO deleteGDmVendorRel ( @RequestBody DmDocumentSaveRequestDTO req ) {
        GDmVendorRelResultDTO result = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    boolean success = supplierMasterService.deleteGDmVendorRel(req);
                    result = new GDmVendorRelResultDTO();
                    result.setSuccess(success);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            result = new GDmVendorRelResultDTO();
            result.setMessage( e.getMessage() );
            result.setSuccess( Boolean.FALSE );
        }
        return result;
    }

    @LoggableProcessScreen
    @RequestMapping( value = "/sm/getGVendor", method = RequestMethod.PUT )
    public @ResponseBody
    GVendorResultDTO getGVendor ( @RequestBody GVendorRequestDTO req ) {
        GVendorResultDTO result = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    result = supplierMasterService.getGVendor(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            result = new GVendorResultDTO();
            logger.error( e.getMessage(), e );
            result.setMessage( e.getMessage() );
        }
        return result;
    }
    
    @RequestMapping( value = "/sm/validatePart", method = RequestMethod.PUT )
    public @ResponseBody
    ResultAndMessage validatePartAndMfgPart ( @RequestBody PartValidateRequestDTO req ) {
        ResultAndMessage response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = validationService.validatePartAndMfgPart(req.getPartNumber(), req.getMfgPartNumber(), req.getBusinessUnit());
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            response = new ResultAndMessage();
            logger.error( e.getMessage(), e );
            response.setMessage( e.getMessage() );
        }
        return response;
    }
    
    @RequestMapping(value = "/supplierMasterReport", consumes = MediaType.APPLICATION_FORM_URLENCODED_VALUE, method = RequestMethod.POST)
    public ResponseEntity<byte[]> downloadSupplierMasterReportReport(@ModelAttribute GVendorRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        //this end-point is not being called from front-end
        try {
            ReportResponseDTO attachment = supplierMasterService.generateSupplierMasterReport(req);
            byte[] contents = attachment.getAttachment();
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
            String filename = attachment.getFilename();
            headers.setContentDispositionFormData("attachment", filename);
            headers.add("Access-Control-Expose-Headers", "Content-Disposition");
            headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
            response = new ResponseEntity<>(contents, headers, HttpStatus.OK);

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);

        }
        return response;
    }
    
    @RequestMapping( value = "/sm/validateGVendors", method = RequestMethod.PUT )
    public ValidateGVendorsResponseDTO validateGVendors (@RequestBody ValidateGVendorsRequestDTO req) {
        ValidateGVendorsResponseDTO result = null;
        //this end-point is being called from generic component ri-associated-subtier-suppliers-listing-modal
        try {
            if (req != null && req.validate()) {
                result = supplierMasterService.validateGVendors(req);
            }
        } catch ( Exception e ) {
            result = new ValidateGVendorsResponseDTO();
            logger.error( e.getMessage(), e );
            result.setMessage( e.getMessage() );
        }
        return result;
    }
    
    @RequestMapping( value = "/sm/testMigrateSupplierSiteData", method = RequestMethod.PUT )
    public BaseDTO testMigrateSupplierSiteData (@RequestBody BaseRequestDTO req) {
        BaseDTO response = new BaseDTO();
        //this end-point is not being called from front-end
        try {
            if ( supplierSiteMigrationService.testMigrateSupplierSiteData(req.getBusinessUnit()) ) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                response.setMessage("Voila!");
            }
        } catch ( Exception e ) {
            logger.error( e.getMessage(), e );
            response.setMessage( e.getMessage() );
        }
        return response;
    }

    @RequestMapping(value = "sm/pwAdmin", method = RequestMethod.PUT)
    public @ResponseBody
    SrPwAdminResponseDTO getPwAdmin(@RequestBody pwAdminRequestDTO req) {
        SrPwAdminResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmGMotd326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.getPwAdmin(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new SrPwAdminResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sm/supplierHistory", method = RequestMethod.PUT)
    public @ResponseBody
    BaseSupplierHistoryListResponseDTO getSupplierHistory(@RequestBody BaseSupplierHistoryRequestDTO req) {
        BaseSupplierHistoryListResponseDTO response = null;
        //this end-point is being called from tip-supplier-master-audit-trail component
        try {
            if (req != null && req.validate()) {
                response = supplierMasterService.getSupplierHistory(req);
            }
        } catch (Exception e) {
            response = new BaseSupplierHistoryListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    @RequestMapping(value = "sm/supplierProcessCapability/history", method = RequestMethod.PUT)
    public @ResponseBody
    BaseSupplierHistoryListResponseDTO getCapabilitiesBySupplierRevision(@RequestBody BaseSupplierChildHistoryRequestDTO req) {
        BaseSupplierHistoryListResponseDTO response = null;
        //this end-point is being called from tip-supplier-master-audit-trail component
        try {
            if (req != null && req.validate()) {
                response = supplierMasterService.getCapabilitiesBySupplierRevision(req);
            }
        } catch (Exception e) {
            response = new BaseSupplierHistoryListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    @RequestMapping(value = "sm/getPartStatusBySupplierRevision", method = RequestMethod.PUT)
    public @ResponseBody
    BaseSupplierHistoryListResponseDTO getPartStatusBySupplierRevision(@RequestBody BaseSupplierChildHistoryRequestDTO req) {
        BaseSupplierHistoryListResponseDTO response = null;
        //this end-point is being called from tip-supplier-master-audit-trail component
        try {
            if (req != null && req.validate()) {
                response = supplierMasterService.getPartStatusBySupplierRevision(req);
            }
        } catch (Exception e) {
            response = new BaseSupplierHistoryListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sm/supplierAddress/history", method = RequestMethod.PUT)
    public @ResponseBody
    BaseSupplierHistoryListResponseDTO getAddressesBySupplierRevision(@RequestBody BaseSupplierChildHistoryRequestDTO req) {
        BaseSupplierHistoryListResponseDTO response = null;
        //this end-point is being called from tip-supplier-master-audit-trail component
        try {
            if (req != null && req.validate()) {
                response = supplierMasterService.getAddressesBySupplierRevision(req);
            }
        } catch (Exception e) {
            response = new BaseSupplierHistoryListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sm/supplierReportSetup/history", method = RequestMethod.PUT)
    public @ResponseBody
    BaseSupplierHistoryListResponseDTO getSupplierReportSetupBySupplierRevision(@RequestBody BaseSupplierChildHistoryRequestDTO req) {
        BaseSupplierHistoryListResponseDTO response = null;
        //this end-point is being called from tip-supplier-master-audit-trail component
        try {
            if (req != null && req.validate()) {
                response = supplierMasterService.getSupplierReportSetupBySupplierRevision(req);
            }
        } catch (Exception e) {
            response = new BaseSupplierHistoryListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sm/getPartCertificationBySupplierRevision", method = RequestMethod.PUT)
    public @ResponseBody
    BaseSupplierHistoryListResponseDTO getPartCertificationBySupplierRevision(@RequestBody BaseSupplierChildHistoryRequestDTO req) {
        BaseSupplierHistoryListResponseDTO response = null;
        //this end-point is being called from tip-supplier-master-audit-trail component
        try {
            if (req != null && req.validate()) {
                response = supplierMasterService.getPartCertificationBySupplierRevision(req);
            }
        } catch (Exception e) {
            response = new BaseSupplierHistoryListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sm/supplierStatus/history", method = RequestMethod.PUT)
    public @ResponseBody
    BaseSupplierHistoryListResponseDTO getSupplierStatusBySupplierRevision(@RequestBody BaseSupplierChildHistoryRequestDTO req) {
        BaseSupplierHistoryListResponseDTO response = null;
        //this end-point is being called from tip-supplier-master-audit-trail component
        try {
            if (req != null && req.validate()) {
                response = supplierMasterService.getSupplierStatusBySupplierRevision(req);
            }
        } catch (Exception e) {
            response = new BaseSupplierHistoryListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sm/getCommodityStatusBySupplierRevision", method = RequestMethod.PUT)
    public @ResponseBody
    BaseSupplierHistoryListResponseDTO getCommodityStatusBySupplierRevision(@RequestBody BaseSupplierChildHistoryRequestDTO req) {
        BaseSupplierHistoryListResponseDTO response = null;
        //this end-point is being called from tip-supplier-master-audit-trail component
        try {
            if (req != null && req.validate()) {
                response = supplierMasterService.getCommodityStatusBySupplierRevision(req);
            }
        } catch (Exception e) {
            response = new BaseSupplierHistoryListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sm/currentRating/history", method = RequestMethod.PUT)
    public @ResponseBody
    BaseSupplierHistoryListResponseDTO getSupplierCurrentRatingBySupplierRevision(@RequestBody BaseSupplierChildHistoryRequestDTO req) {
        BaseSupplierHistoryListResponseDTO response = null;
        //this end-point is being called from tip-supplier-master-audit-trail component
        try {
            if (req != null && req.validate()) {
                response = supplierMasterService.getSupplierCurrentRatingBySupplierRevision(req);
            }
        } catch (Exception e) {
            response = new BaseSupplierHistoryListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sm/getDocumentsForSupplierRevision", method = RequestMethod.PUT)
    public @ResponseBody
    BaseSupplierHistoryListResponseDTO getDocumentsForSupplierRevision(@RequestBody BaseSupplierChildHistoryRequestDTO req) {
        BaseSupplierHistoryListResponseDTO response = null;
        //this end-point is being called from tip-supplier-master-audit-trail component
        try {
            if (req != null && req.validate()) {
                response = supplierMasterService.getDocumentsForSupplierRevision(req);
            }
        } catch (Exception e) {
            response = new BaseSupplierHistoryListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sm/surveyResults/history", method = RequestMethod.PUT)
    public @ResponseBody
    BaseSupplierHistoryListResponseDTO getSupplierSurveyResultsBySupplierRevision(@RequestBody BaseSupplierChildHistoryRequestDTO req) {
        BaseSupplierHistoryListResponseDTO response = null;
        //this end-point is being called from tip-supplier-master-audit-trail component
        try {
            if (req != null && req.validate()) {
                response = supplierMasterService.getSupplierSurveyResultsBySupplierRevision(req);
            }
        } catch (Exception e) {
            response = new BaseSupplierHistoryListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sm/getSubtiersForSupplierRevision", method = RequestMethod.PUT)
    public @ResponseBody
    BaseSupplierHistoryListResponseDTO getSubtiersForSupplierRevision(@RequestBody BaseSupplierChildHistoryRequestDTO req) {
        BaseSupplierHistoryListResponseDTO response = null;
        //this end-point is being called from tip-supplier-master-audit-trail component
        try {
            if (req != null && req.validate()) {
                response = supplierMasterService.getSubtiersForSupplierRevision(req);
            }
        } catch (Exception e) {
            response = new BaseSupplierHistoryListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sm/getVendorContactInfo", method = RequestMethod.PUT)
    public VendorContactDTO getVendorContactInfo(@RequestBody VendorContactInfoRequestDTO req) {
        VendorContactDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = supplierMasterService.getVendorContactInfo(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new VendorContactDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sm/validateRelationWithDmAndSmUsingPn", method = RequestMethod.PUT)
    public DmDocumentListResultDTO validateRelationWithDmAndSmUsingPn(@RequestBody DmVendorRelValidationRequestDTO req) {
        DmDocumentListResultDTO response = new DmDocumentListResultDTO();
        List<DmDocumentResultDTO> resultList;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSupplier3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                resultList = supplierMasterService.validateRelationWithDmAndSmUsingPn(req);
                response.setResultList(resultList);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
}
