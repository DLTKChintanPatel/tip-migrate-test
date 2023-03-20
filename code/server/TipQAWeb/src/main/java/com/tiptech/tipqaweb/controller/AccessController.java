// LINT_TAG AF3297744ABF8B906A92F14398CDC6030B98D6CEE03AC24CE44E1A97A0F42AB8
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.AcMenuItemListResponseDTO;
import com.tiptech.tipqadatamodel.dto.AccessControlModuleResponseDTO;
import com.tiptech.tipqadatamodel.dto.AmPwadminResponseDTO;
import com.tiptech.tipqadatamodel.dto.ApqPwAdminRequestDTO;
import com.tiptech.tipqadatamodel.dto.ApqPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ChPwadminResponseDTO;
import com.tiptech.tipqadatamodel.dto.CmPwAdminRequestDTO;
import com.tiptech.tipqadatamodel.dto.CmPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.FmePwAdminRequestDTO;
import com.tiptech.tipqadatamodel.dto.FmePwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.MassDocReassignQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.MenuGtAccessListResponseDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemAccessMapRequestDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemAccessMapResponseDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemAccessRequestDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemAccessSaveResponceDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.dto.ModuleSetupRequestDTO;
import com.tiptech.tipqadatamodel.dto.MotdLastReadRequestDTO;
import com.tiptech.tipqadatamodel.dto.MotdLastReadResponseDTO;
import com.tiptech.tipqadatamodel.dto.MotdQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.MotdQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiPwadminResponseDTO;
import com.tiptech.tipqadatamodel.dto.RskPwAdminRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.SaveAccessControlModuleDTO;
import com.tiptech.tipqadatamodel.dto.SaveAuditManagementModuleDTO;
import com.tiptech.tipqadatamodel.dto.SaveComplaintHandlingModuleDTO;
import com.tiptech.tipqadatamodel.dto.SaveCorrectiveActionModuleDTO;
import com.tiptech.tipqadatamodel.dto.SaveDocumentManagementModuleDTO;
import com.tiptech.tipqadatamodel.dto.SaveGageAndToolModuleDTO;
import com.tiptech.tipqadatamodel.dto.SaveInProcessInspectionModuleDTO;
import com.tiptech.tipqadatamodel.dto.SaveModuleAccessRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveNonConformanceModuleDTO;
import com.tiptech.tipqadatamodel.dto.SaveReceivingInspectionModuleDTO;
import com.tiptech.tipqadatamodel.dto.SaveShopFloorExecutionModuleDTO;
import com.tiptech.tipqadatamodel.dto.SaveStatisticalProcessControlModuleDTO;
import com.tiptech.tipqadatamodel.dto.SaveSupplierRatingModuleDTO;
import com.tiptech.tipqadatamodel.dto.SaveTrainingManagementModuleDTO;
import com.tiptech.tipqadatamodel.dto.SecurityGroupListRequestDTO;
import com.tiptech.tipqadatamodel.dto.SecurityGroupListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SrPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.TmPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.caPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.dmPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.ncPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.AcPwadminResponseDTO;
import com.tiptech.tipqaservices.dto.AllowedModulesRequestDTO;
import com.tiptech.tipqaservices.dto.AllowedModulesResponseDTO;
import com.tiptech.tipqaservices.dto.CopyMenuItemAccessRequestDTO;
import com.tiptech.tipqaservices.dto.GtAllPwadminReqDTO;
import com.tiptech.tipqaservices.dto.GtAllPwadminRespDTO;
import com.tiptech.tipqaservices.dto.GtMenuItemAccessRequestDTO;
import com.tiptech.tipqaservices.dto.GtPwadminResponseDTO;
import com.tiptech.tipqaservices.dto.IpPwAdminResponseDTO;
import com.tiptech.tipqaservices.dto.MassDocumentReassignRequestDTO;
import com.tiptech.tipqaservices.dto.MassDocumentReassignmentUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.MdPwadminResponseDTO;
import com.tiptech.tipqaservices.dto.MenuAccessItemReportRequestDTO;
import com.tiptech.tipqaservices.dto.MenuItemAccessMapRespDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.SaveMotdDTO;
import com.tiptech.tipqaservices.dto.SaveMotdLastReadDTO;
import com.tiptech.tipqaservices.dto.SaveSnPwAdminRequestDTO;
import com.tiptech.tipqaservices.dto.SfePwAdminResponseDTO;
import com.tiptech.tipqaservices.dto.SnPwAdminResponseDTO;
import com.tiptech.tipqaservices.dto.SpcPwAdminResponseDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.dto.TcmPwAdminResponseDTO;
import com.tiptech.tipqaservices.dto.ValidateFieldsResponseDTO;
import com.tiptech.tipqaservices.service.AccessControlService;
import com.tiptech.tipqaservices.service.AccessService;
import com.tiptech.tipqaservices.service.UserService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import javax.servlet.http.HttpSession;
import java.util.Map;

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
@RestController(value = "AccessController")
public class AccessController {

    final static Logger logger = LogManager.getLogger(AccessController.class);

    @Autowired
    private AccessService accessService;
    
    @Autowired
    private AccessControlService accessControlService;

    @Autowired
    private UserService userService;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "/getsecuritygrouplist", method = RequestMethod.PUT)
    public SecurityGroupListResponseDTO getSecurityGroupList(@RequestBody SecurityGroupListRequestDTO request) {
        SecurityGroupListResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACfrmAcAccessSetup318")) ? menuAccessMap.get("ACfrmAcAccessSetup318").getAccessType() : null)) {
                response = accessService.getSecurityGroupList(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SecurityGroupListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/getmenuitemaccesslist", method = RequestMethod.PUT)
    public AcMenuItemListResponseDTO getSecurityGroupList(@RequestBody MenuItemAccessRequestDTO request) {
        AcMenuItemListResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACfrmAcAccessSetup318")) ? menuAccessMap.get("ACfrmAcAccessSetup318").getAccessType() : null)) {
                response = accessService.getMenuItemAccessList(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AcMenuItemListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/saveaccesscontrolmoduledata", method = RequestMethod.PUT)
    public AccessControlModuleResponseDTO saveOrUpdateAccessControlModule(@RequestBody SaveAccessControlModuleDTO request) {
        AccessControlModuleResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACfrmAcAccessSetup318")) ? menuAccessMap.get("ACfrmAcAccessSetup318").getAccessType() : null)) {
                response = accessService.saveOrUpdateAccessControlModule(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AccessControlModuleResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/savemenuitemaccesslist", method = RequestMethod.PUT)
    public MenuItemAccessSaveResponceDTO saveOrUpdateModuleAccess(@RequestBody SaveModuleAccessRequestDTO request) {
        MenuItemAccessSaveResponceDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACfrmAcAccessSetup318")) ? menuAccessMap.get("ACfrmAcAccessSetup318").getAccessType() : null)) {
                response = accessService.saveOrUpdateModuleAccess(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new MenuItemAccessSaveResponceDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/getmodulesetupdata", method = RequestMethod.PUT)
    public BaseDTO getModuleSetupData(@RequestBody ModuleSetupRequestDTO request) {
        BaseDTO response = null;

//        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            /**
             * TODO TWJ-9437 - Identified following Access Control Strings
             * ACfrmAcAccessSetup318
             * SFEfrmSfeProcess822
             * TCMfrmInventoryMaster998
             * TCMfrmViewAllocations998
             *
             * usage in components.controller.js has no access control string
             * usage in masterDataModule.controller.js has no access control string
             */
//            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
//                    (menuAccessMap != null && menuAccessMap.containsKey("")) ? menuAccessMap.get("").getAccessType() : null)) {
                switch (request.getModuleType()) {
                    case "AC":
                        response = accessService.getAccessControlModuleData(request);
                        break;
                    case "NC":
                        response = accessService.getNonConformanceModuleData(request);
                        break;
                    case "RI":
                        response = accessService.getReceivingInspectionModuleData(request);
                        break;
                    case "CA":
                        response = accessService.getCorrectiveActionData(request);
                        break;
                    case "CH":
                        response = accessService.getComplaintHandlingModuleData(request);
                        break;
                    case "AM":
                        response = accessService.getAuditManagementModuleData(request);
                        break;
                    case "DM":
                        response = accessService.getDocumentManagementModuleData(request);
                        break;
                    case "SR":
                        response = accessService.getSupplierRatingModuleData(request);
                        break;
                    case "TM":
                        response = accessService.getTrainingManagementModuleData(request);
                        break;
                    case "IP":
                        response = accessService.getInProcessInspectionModuleData(request);
                        break;
                    case "SN":
                        response = accessService.getSerialNumberModuleSetup(request);
                        break;
                    case "SPC":
                        response = accessService.getStatisticalProcessControlModuleData(request);
                        break;
                    case "GT":
                        response = accessService.getGageAndToolModuleData(request);
                        break;
                    case "SFE":
                        response = accessService.getShopFloorExecutionModuleData(request);
                        break;
                    case "TCM":
                        response = accessService.getTemperatureControlledInventoryModuleData(request);
                        break;
                    case "MD":
                        response = accessService.getMasterDataModuleData(request);
                        break;
                    case "APQ":
                        response = accessService.getAdvProductQualityModuleData(request);
                        break;
                    case "FME":
                        response = accessService.getFailureModeEffectsModuleData(request);
                        break;
                    case "RSK":
                        response = accessService.getRiskManagementModuleData(request);
                        break;
                    case "CM":
                        response = accessService.getChangeManagementModuleData(request);
                        break;
                    default:
                        break;
                }
//            } else {
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/savenonconformancemoduledata", method = RequestMethod.PUT)
    public ncPwAdminResponseDTO saveOrUpdateNonConformanceModule(@RequestBody SaveNonConformanceModuleDTO request) {
        ncPwAdminResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACfrmAcAccessSetup318")) ? menuAccessMap.get("ACfrmAcAccessSetup318").getAccessType() : null)) {
                response = accessService.saveOrUpdateNonConformanceModule(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ncPwAdminResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/savereceivinginspectionmoduledata", method = RequestMethod.PUT)
    public RiPwadminResponseDTO saveOrUpdateReceivingInspectionModule(
            @RequestBody SaveReceivingInspectionModuleDTO request) {
        RiPwadminResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACfrmAcAccessSetup318")) ? menuAccessMap.get("ACfrmAcAccessSetup318").getAccessType() : null)) {
                response = accessService.saveOrUpdateReceivingInspectionModule(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RiPwadminResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/savecorrectiveactionmoduledata", method = RequestMethod.PUT)
    public caPwAdminResponseDTO saveOrUpdateCorrectiveActionModule(
            @RequestBody SaveCorrectiveActionModuleDTO request) {
        caPwAdminResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACfrmAcAccessSetup318")) ? menuAccessMap.get("ACfrmAcAccessSetup318").getAccessType() : null)) {
                response = accessService.saveOrUpdateCorrectiveActionModule(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new caPwAdminResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/savecomplainthandlingmoduledata", method = RequestMethod.PUT)
    public ChPwadminResponseDTO saveOrUpdateComplaintHandlingmoduleModule(
            @RequestBody SaveComplaintHandlingModuleDTO request) {
        ChPwadminResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACfrmAcAccessSetup318")) ? menuAccessMap.get("ACfrmAcAccessSetup318").getAccessType() : null)) {
                response = accessService.saveOrUpdateComplaintHandlingModule(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ChPwadminResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/savetrainingmanagementmoduledata", method = RequestMethod.PUT)
    public TmPwAdminResponseDTO saveOrUpdateTrainingManagementModule(@RequestBody SaveTrainingManagementModuleDTO request) {
        TmPwAdminResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACfrmAcAccessSetup318")) ? menuAccessMap.get("ACfrmAcAccessSetup318").getAccessType() : null)) {
                response = accessService.saveOrUpdateTrainingManagementModule(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TmPwAdminResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/saveauditmanagementmoduledata", method = RequestMethod.PUT)
    public AmPwadminResponseDTO saveOrUpdateAuditManagementModule(
            @RequestBody SaveAuditManagementModuleDTO request) {
        AmPwadminResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACfrmAcAccessSetup318")) ? menuAccessMap.get("ACfrmAcAccessSetup318").getAccessType() : null)) {
                response = accessService.saveOrUpdateAuditManagementModule(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AmPwadminResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/savesupplierratingmoduledata", method = RequestMethod.PUT)
    public SrPwAdminResponseDTO saveOrUpdateSupplierRatingModule(@RequestBody SaveSupplierRatingModuleDTO request) {
        SrPwAdminResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACfrmAcAccessSetup318")) ? menuAccessMap.get("ACfrmAcAccessSetup318").getAccessType() : null)) {
                response = accessService.saveOrUpdateSupplierRatingModule(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SrPwAdminResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/savedocumentmanagementmoduledata", method = RequestMethod.PUT)
    public dmPwAdminResponseDTO saveOrUpdateDocumentManagementModule(
            @RequestBody SaveDocumentManagementModuleDTO request) {
        dmPwAdminResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACfrmAcAccessSetup318")) ? menuAccessMap.get("ACfrmAcAccessSetup318").getAccessType() : null)) {
                response = accessService.saveOrUpdateDocumentManagementModule(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new dmPwAdminResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/saveinprocessinspectionmoduledata", method = RequestMethod.PUT)
    public IpPwAdminResponseDTO saveOrUpdateInProcessInspectionModule(
            @RequestBody SaveInProcessInspectionModuleDTO request) {
        IpPwAdminResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACfrmAcAccessSetup318")) ? menuAccessMap.get("ACfrmAcAccessSetup318").getAccessType() : null)) {
                response = accessService.saveOrUpdateInProcessInspectionModule(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new IpPwAdminResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/saveserialnumbermoduledata", method = RequestMethod.PUT)
    public SnPwAdminResponseDTO saveOrUpdateInProcessInspectionModule(
            @RequestBody SaveSnPwAdminRequestDTO request) {
        SnPwAdminResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACfrmAcAccessSetup318")) ? menuAccessMap.get("ACfrmAcAccessSetup318").getAccessType() : null)) {
                if(request.validate()){
                    response = accessService.saveOrUpdateSerialNumberModuleSetup(request);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SnPwAdminResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/savestatisticalprocesscontrolmoduledata", method = RequestMethod.PUT)
    public SpcPwAdminResponseDTO saveOrUpdateStatisticalProcessControlModule(
            @RequestBody SaveStatisticalProcessControlModuleDTO request) {
        SpcPwAdminResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACfrmAcAccessSetup318")) ? menuAccessMap.get("ACfrmAcAccessSetup318").getAccessType() : null)) {
                response = accessService.saveOrUpdateStatisticalProcessControlModule(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SpcPwAdminResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }


    @RequestMapping(value = "/getmenugtaccesslist", method = RequestMethod.PUT)
    public MenuGtAccessListResponseDTO getMenuGtAccesslist(@RequestBody MenuItemAccessRequestDTO request) {
        MenuGtAccessListResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACfrmAcAccessSetup318")) ? menuAccessMap.get("ACfrmAcAccessSetup318").getAccessType() : null)) {
                response = accessService.getMenuGtAccessList(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new MenuGtAccessListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/savegageandtoolmoduledata", method = RequestMethod.PUT)
    public GtPwadminResponseDTO saveOrUpdateGageAndToolModule(
            @RequestBody SaveGageAndToolModuleDTO request) {
        GtPwadminResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACfrmAcAccessSetup318")) ? menuAccessMap.get("ACfrmAcAccessSetup318").getAccessType() : null)) {
                response = accessService.saveOrUpdateGageAndToolModule(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtPwadminResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/saveshopfloorexecutionmoduledata", method = RequestMethod.PUT)
    public SfePwAdminResponseDTO saveOrUpdateShopFloorExecutionModule(@RequestBody SaveShopFloorExecutionModuleDTO request){
        SfePwAdminResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACfrmAcAccessSetup318")) ? menuAccessMap.get("ACfrmAcAccessSetup318").getAccessType() : null)) {
                response = accessService.saveOrUpdateShopFloorExecutionModule(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e){
            logger.error(e.getMessage(), e);
            response = new SfePwAdminResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/savetemperaturecontrolledinventorymoduledata", method = RequestMethod.PUT)
    public BaseDTO saveOrUpdateTemperatureControlledInventoryModule(@RequestBody TcmPwAdminResponseDTO request){
        BaseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACfrmAcAccessSetup318")) ? menuAccessMap.get("ACfrmAcAccessSetup318").getAccessType() : null)) {
                response = accessService.saveOrUpdateTemperatureControlledInventoryModule(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e){
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/savemasterdatamoduledata", method = RequestMethod.PUT)
    public MdPwadminResponseDTO saveOrUpdateMasterDataModule(@RequestBody MdPwadminResponseDTO request) throws Exception {
        MdPwadminResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            /**
             * TODO TWJ-9437
             *
             * usage in masterDataModule.controller.js has no access control string
             */
//            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
//                    (menuAccessMap != null && menuAccessMap.containsKey("")) ? menuAccessMap.get("").getAccessType() : null)) {
//            } else {
//                throw new IllegalStateException("Unauthorized Access");
//            }
            response = accessService.saveOrUpdateMasterDataModule(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new MdPwadminResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/getAllowedModules", method = RequestMethod.PUT)
    public AllowedModulesResponseDTO getAllowedModules(@RequestBody AllowedModulesRequestDTO request) {
        AllowedModulesResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACfrmAcAccessSetup318")) ? menuAccessMap.get("ACfrmAcAccessSetup318").getAccessType() : null)) {
                response = accessService.getAllowedModules(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AllowedModulesResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }
    
    @RequestMapping(value = "/ac/pwAdmin", method = RequestMethod.PUT)
    public @ResponseBody
    AcPwadminResponseDTO getAcPwadmin(@RequestBody pwAdminRequestDTO request) {
        AcPwadminResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            /**
             * TWJ-9437 USE CASE
             */
            String[] menuAccessMapValues = { "ACtsAcBumInterface487", "ACfrmLoginIdSetup318" };
            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = accessService.getPwadmin(request);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new AcPwadminResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/getGtMenuItemAccess", method = RequestMethod.PUT)
    public @ResponseBody
    MenuItemAccessMapRespDTO getGtMenuItemAccess(@RequestBody GtMenuItemAccessRequestDTO request) {
        MenuItemAccessMapRespDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            /**
             * TODO TWJ-9437 - exists in app controller w/o access control string. Using GTfrmGtMaintBase231 for now.
             * GTfrmGtMaintBase231
             *
             * usage in app.controller.js has no access control string.
             */
            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("GTfrmGtMaintBase231")) ? menuAccessMap.get("GTfrmGtMaintBase231").getAccessType() : null)) {
                if (request != null && request.validate()) {
                    response = userService.getMenuItemAccessForGT(request);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new MenuItemAccessMapRespDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/getMassDocsReassignmentQueryResult", method = RequestMethod.PUT)
    public @ResponseBody
    MassDocReassignQueryResponseDTO getMassDocsReassignmentQueryResultList(@RequestBody MassDocumentReassignRequestDTO request) {
        MassDocReassignQueryResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            /**
             * TODO TWJ-9437 - access control string hidden by $$stateParams
             */
//            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
//                    (menuAccessMap != null && menuAccessMap.containsKey("")) ? menuAccessMap.get("").getAccessType() : null)) {
//            } else {
//                throw new IllegalStateException("Unauthorized Access");
//            }
            if (request != null && request.validate()) {
                response = accessControlService.getMassDocsReassignmentQueryResult(request);
            }
        } catch (Exception e) {
            response = new MassDocReassignQueryResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/updateMassDocReassignment", method = RequestMethod.PUT)
    public @ResponseBody
    MassDocumentReassignmentUpdateRequestDTO updateMassDocReassignment(@RequestBody MassDocumentReassignmentUpdateRequestDTO request) {
        MassDocumentReassignmentUpdateRequestDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            /**
             * TODO TWJ-9437 - no access control string present
             *
             * usage in components.controller.js has no access control string
             */
//            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
//                    (menuAccessMap != null && menuAccessMap.containsKey("")) ? menuAccessMap.get("").getAccessType() : null)) {
//            } else {
//                throw new IllegalStateException("Unauthorized Access");
//            }
            if (request != null && request.validate()) {
                response = accessControlService.updateMassDocsReassignment(request);
            }
        } catch (Exception e) {
            response = new MassDocumentReassignmentUpdateRequestDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/getMotdQueryResult", method = RequestMethod.PUT)
    public @ResponseBody
    MotdQueryResponseDTO getMotdList(@RequestBody MotdQueryRequestDTO request) {
        MotdQueryResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACfrmGMotd326")) ? menuAccessMap.get("ACfrmGMotd326").getAccessType() : null)) {
                if (request != null && request.validate()) {
                    response = accessControlService.getMotdQueryResult(request);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new MotdQueryResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/saveOrUpdateMotd", method = RequestMethod.PUT)
    public SaveMotdDTO saveOrUpdateMotd(@RequestBody SaveMotdDTO request) {
        SaveMotdDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACfrmGMotd326")) ? menuAccessMap.get("ACfrmGMotd326").getAccessType() : null)) {
                response = accessControlService.saveOrUpdateMotd(request, false);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveMotdDTO();
            response.setSuccess(false);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/deleteMotd", method = RequestMethod.PUT)
    public SaveMotdDTO deleteMotd(@RequestBody SaveMotdDTO request) {
        SaveMotdDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACfrmGMotd326")) ? menuAccessMap.get("ACfrmGMotd326").getAccessType() : null)) {
                response = accessControlService.saveOrUpdateMotd(request, true);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveMotdDTO();
            response.setSuccess(false);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/getMotdLastRead", method = RequestMethod.PUT)
    public @ResponseBody
    MotdLastReadResponseDTO getMotdLastRead(@RequestBody MotdLastReadRequestDTO request) {
        MotdLastReadResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            /**
             * TODO TWJ-9437 - Handle not currently being called from iframe, no access control string.
             */
            if (request != null && request.validate()) {
                response = accessControlService.getMotdLastRead(request);
            }
        } catch (Exception e) {
            response = new MotdLastReadResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/saveOrUpdateMotdLastRead", method = RequestMethod.PUT)
    public SaveMotdLastReadDTO saveOrUpdateMotdLastRead(@RequestBody SaveMotdLastReadDTO request) {
        SaveMotdLastReadDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            /**
             * TODO TWJ-9437 - Handle not currently being called from iframe, no access control string.
             */
            response = accessControlService.saveOrUpdateMotdLastRead(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveMotdLastReadDTO();
            response.setSuccess(false);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "ac/copyMenuItemAccess", method = RequestMethod.PUT)
    public SuccessDTO copyMenuItemAccess(@RequestBody CopyMenuItemAccessRequestDTO request) {
        SuccessDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACfrmAcAccessSetup318")) ? menuAccessMap.get("ACfrmAcAccessSetup318").getAccessType() : null)) {
                if ( request != null && request.validate() ) {
                    response = accessControlService.copyMenuItemAccess(request);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SuccessDTO();
            response.setSuccess(false);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/getAllGtPwadminList", method = RequestMethod.PUT)
    public GtAllPwadminRespDTO saveOrUpdateNonConformanceModule(@RequestBody GtAllPwadminReqDTO request) {
        GtAllPwadminRespDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACfrmGMotd326")) ? menuAccessMap.get("ACfrmGMotd326").getAccessType() : null)) {
                response = accessService.getGageAndToolModuleData(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GtAllPwadminRespDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/saveOrUpdateAdvProductQualityModule", method = RequestMethod.PUT)
    public ApqPwAdminResponseDTO saveOrUpdateAdvProductQualityModule(@RequestBody ApqPwAdminRequestDTO request) {
        ApqPwAdminResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACfrmAcAccessSetup318")) ? menuAccessMap.get("ACfrmAcAccessSetup318").getAccessType() : null)) {
                response = accessService.saveOrUpdateAdvProductQualityModule(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ApqPwAdminResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/saveOrUpdateChangeManagementModule", method = RequestMethod.PUT)
    public CmPwAdminResponseDTO saveOrUpdateChangeManagementModule(@RequestBody CmPwAdminRequestDTO request) {
        CmPwAdminResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACfrmAcAccessSetup318")) ? menuAccessMap.get("ACfrmAcAccessSetup318").getAccessType() : null)) {
                if(request != null && request.validate()) {
                    response = accessService.saveOrUpdateChangeManagementModule(request);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CmPwAdminResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/saveOrUpdateFailureModeEffectsModule", method = RequestMethod.PUT)
    public FmePwAdminResponseDTO saveOrUpdateFailureModeEffectsModule(@RequestBody FmePwAdminRequestDTO request) {
        FmePwAdminResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACfrmAcAccessSetup318")) ? menuAccessMap.get("ACfrmAcAccessSetup318").getAccessType() : null)) {
                response = accessService.saveOrUpdateFailureModeEffectsModule(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new FmePwAdminResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/saveOrUpdateRiskManagementModule", method = RequestMethod.PUT)
    public RskPwAdminResponseDTO saveOrUpdateAdvProductQualityModule(@RequestBody RskPwAdminRequestDTO request) {
        RskPwAdminResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACfrmAcAccessSetup318")) ? menuAccessMap.get("ACfrmAcAccessSetup318").getAccessType() : null)) {
                response = accessService.saveOrUpdateRiskManagementModule(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RskPwAdminResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/ac/getMenuItemAccessReport", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> getMenuItemAccessReport(@RequestBody MenuAccessItemReportRequestDTO request) {
        ResponseEntity<byte[]> response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACfrmAcAccessSetup318")) ? menuAccessMap.get("ACfrmAcAccessSetup318").getAccessType() : null)) {
                ReportResponseDTO attachment = accessService.generateMenuItemAccessReport(request);
                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_PDF);
                String filename = attachment.getFilename();
                ContentDisposition contentDisposition = ContentDisposition.builder("inline").filename(filename).build();
                headers.setContentDisposition(contentDisposition);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/getMenuItemAccessMap", method = RequestMethod.PUT)
    public MenuItemAccessMapResponseDTO getMenuItemAccessMap(@RequestBody MenuItemAccessMapRequestDTO request) {
        MenuItemAccessMapResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("RIfrmRiPoLineItem2")) ? menuAccessMap.get("RIfrmRiPoLineItem2").getAccessType() : null)) {
                if (request != null && request.validate()) {
                    response = userService.getMenuItemAccessMap(request);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new MenuItemAccessMapResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/validateDocumentReassignmentUser", method = RequestMethod.PUT)
    public ValidateFieldsResponseDTO validateDocumentReassignmentUser(@RequestBody PortalRequestDTO request) {
        ValidateFieldsResponseDTO response = new ValidateFieldsResponseDTO();

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            /** TODO TWJ-9437 -
             * APQfrmApqProcess1075
             * AMfrmAMAudit384
             * CMfrmCmProcess1130
             * CAfrmCaType416
             * FMEfrmFmeProcess
             * NCfrmNcProcess65
             * RSKfrmRskProcess1114
             *
             * ReassigneeFindFormController - more than likely need to add Access Control String for each controller that uses this find form.
             */
            response.setValid(accessControlService.validateDocumentReassignmentUser(request));
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setValid(false);
        }
        return response;
    }

    @RequestMapping(value = "/validateDmDocumentReassignmentUser", method = RequestMethod.PUT)
    public ValidateFieldsResponseDTO validateDmDocumentReassignmentUser(@RequestBody PortalRequestDTO request) {
        ValidateFieldsResponseDTO response = new ValidateFieldsResponseDTO();

        /**
         * TODO TWJ-9437
         * DMfrmDmType651
         *
         * ReassigneeFindFormController - more than likely need to add Access Control String for Each controller that uses this find form.
         */
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            response.setValid(accessControlService.validateDmDocumentReassignmentUser(request));
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setValid(false);
        }
        return response;
    }
}
