// LINT_TAG 8F5BE327C48C7B8DB053BCC4A1D4B89E97A264A9E81C79146CD1000D43ADF063
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdMassUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdProgramCodeAccessHistoryResponseDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdRequestDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdResponseDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.dto.SaveLoginIdSecurityGroupListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SaveLoginIdSecurityGroupRequest;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.domain.AcIdAssociationAuditResponseDTO;
import com.tiptech.tipqaservices.dto.AcIdCountryCodeRelAuditResponseDTO;
import com.tiptech.tipqaservices.dto.AcIdsAuditResponseDTO;
import com.tiptech.tipqaservices.dto.AcIdsBumAuditResponseDTO;
import com.tiptech.tipqaservices.dto.AllBusinessUnitResponseDTO;
import com.tiptech.tipqaservices.dto.BaseLoginIdRequestDTO;
import com.tiptech.tipqaservices.dto.DeleteLoginIdProjectAccessRequestDTO;
import com.tiptech.tipqaservices.dto.DeleteLoginIdRequestDTO;
import com.tiptech.tipqaservices.dto.DeleteLoginIdSupplierAccessRequestDTO;
import com.tiptech.tipqaservices.dto.DeleteLoginIdSupplierAccessResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdExportLicenseResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdProgramCodeAccessAllBusinessUnitsResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdProgramCodeAccessResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdProgramCodeAccessSaveRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdProjectAccessAllBusinessUnitsResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdProjectAccessHistoryResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdProjectAccessResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdProjectAccessSaveRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdSecurityGroupListRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdSecurityGroupListResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessAllBusinessUnitsRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessAllBusinessUnitsResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessHistoryRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessHistoryResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessResponseDTO;
import com.tiptech.tipqaservices.dto.SaveLoginIdRequestDTO;
import com.tiptech.tipqaservices.dto.SaveLoginIdResponseDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateLoginIdSupplierAccessRequestDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateLoginIdSupplierAccessResponseDTO;
import com.tiptech.tipqaservices.dto.SecurityGroupAllBusinessUnitResponseDTO;
import com.tiptech.tipqaservices.dto.SecurityGroupAllBusinessUnitsRequestDTO;
import com.tiptech.tipqaservices.dto.SecurityGroupAuditTrailResponseDTO;
import com.tiptech.tipqaservices.dto.SetDefaultLoginIdSupplierAccessRequestDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.dto.SupervisedLoginIdRequestDTO;
import com.tiptech.tipqaservices.dto.SupervisedLoginIdResponseDTO;
import com.tiptech.tipqaservices.service.AccessControlService;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpSession;
import java.util.Map;

@RestController(value = "AccountController")
public class AccountController {

    final static Logger logger = LogManager.getLogger(AccountController.class);

    @Autowired
    private HttpSession httpSession;

    @Autowired
    AccessControlService accessControlService;

    @RequestMapping(value = "/getloginidqueryresult", method = RequestMethod.PUT)
    public LoginIdQueryResponseDTO getLoginIdQueryResult(@RequestBody LoginIdQueryRequestDTO request) {
        LoginIdQueryResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            String[] menuAccessMapValues = {"ACfrmLoginIdSetup318", "IPfrmIpInspect4", "RIfrmRIInspect2", "SFEfrmSfeProcess822"};
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = accessControlService.getLoginIdQueryResult(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LoginIdQueryResponseDTO();
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/getloginiListdqueryresult", method = RequestMethod.PUT)
    public LoginIdQueryResponseDTO getLoginIdListQueryResult(@RequestBody LoginIdQueryRequestDTO request) {
        LoginIdQueryResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            String[] menuAccessMapValues = {"ACfrmLoginIdSetup318", "IPfrmIpInspect4", "RIfrmRIInspect2", "SFEfrmSfeProcess822"};
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = accessControlService.getLoginIdListQueryResult(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LoginIdQueryResponseDTO();
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/getLoginIdSupplierAccess", method = RequestMethod.PUT)
    public LoginIdSupplierAccessResponseDTO getLoginIdSupplierAccess(@RequestBody BaseLoginIdRequestDTO request) {
        LoginIdSupplierAccessResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACtsSupplierAccess319")) ? menuAccessMap.get("ACtsSupplierAccess319").getAccessType() : null)) {
                response = accessControlService.getLoginIdSupplierAccess(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LoginIdSupplierAccessResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/saveOrUpdateLoginIdSupplierAccess", method = RequestMethod.PUT)
    public SaveOrUpdateLoginIdSupplierAccessResponseDTO saveOrUpdateLoginIdSupplierAccess(@RequestBody SaveOrUpdateLoginIdSupplierAccessRequestDTO request) {
        SaveOrUpdateLoginIdSupplierAccessResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACtsSupplierAccess319")) ? menuAccessMap.get("ACtsSupplierAccess319").getAccessType() : null)) {
                response = accessControlService.saveOrUpdateLoginIdSupplierAccess(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveOrUpdateLoginIdSupplierAccessResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/deleteLoginIdSupplierAccess", method = RequestMethod.PUT)
    public DeleteLoginIdSupplierAccessResponseDTO deleteLoginIdSupplierAccess
            (@RequestBody DeleteLoginIdSupplierAccessRequestDTO request) {
        DeleteLoginIdSupplierAccessResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACtsSupplierAccess319")) ? menuAccessMap.get("ACtsSupplierAccess319").getAccessType() : null)) {
                accessControlService.deleteLoginIdSupplierAccess(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DeleteLoginIdSupplierAccessResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/getLoginIdSupplierAccessAuditTrail", method = RequestMethod.PUT)
    public LoginIdSupplierAccessHistoryResponseDTO getLoginIdSupplierAccessAuditTrail
            (@RequestBody LoginIdSupplierAccessHistoryRequestDTO request) {
        LoginIdSupplierAccessHistoryResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACtsSupplierAccess319")) ? menuAccessMap.get("ACtsSupplierAccess319").getAccessType() : null)) {
                response = accessControlService.getLoginIdSupplierAccessHistory(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LoginIdSupplierAccessHistoryResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/getLoginIdSupplierAccessAllBusinessUnits", method = RequestMethod.PUT)
    public LoginIdSupplierAccessAllBusinessUnitsResponseDTO getLoginIdSupplierAccessAllBusinessUnits
            (@RequestBody LoginIdSupplierAccessAllBusinessUnitsRequestDTO request) {
        LoginIdSupplierAccessAllBusinessUnitsResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACtsSupplierAccess319")) ? menuAccessMap.get("ACtsSupplierAccess319").getAccessType() : null)) {
                response = accessControlService.getLoginIdSupplierAccessAllBusinessUnits(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LoginIdSupplierAccessAllBusinessUnitsResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/setDefaultLoginIdSupplierAccess", method = RequestMethod.PUT)
    public BaseDTO setDefaultLoginIdSupplierAccess
            (@RequestBody SetDefaultLoginIdSupplierAccessRequestDTO request) {
        BaseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACtsSupplierAccess319")) ? menuAccessMap.get("ACtsSupplierAccess319").getAccessType() : null)) {
                accessControlService.setDefaultLoginIdSupplierAccess(request);
            } else {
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
            
    @RequestMapping(value = "/massUpdateAcIdBum", method = RequestMethod.PUT)
    public BaseDTO massUpdateAcIdsBum(@RequestBody LoginIdMassUpdateRequestDTO request) {
        BaseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACfrmLoginIdSetup318")) ? menuAccessMap.get("ACfrmLoginIdSetup318").getAccessType() : null)) {
                accessControlService.massUpdateAcIdsBum(request);
            } else {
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

    @RequestMapping(value = "/getLoginIdSecurityGroupListAllBusinessUnitsData", method = RequestMethod.PUT)
    public SecurityGroupAllBusinessUnitResponseDTO getLoginIdSecurityGroupListAllBusinessUnitsData(@RequestBody SecurityGroupAllBusinessUnitsRequestDTO request) {
        SecurityGroupAllBusinessUnitResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACtsSecurityGroups319")) ? menuAccessMap.get("ACtsSecurityGroups319").getAccessType() : null)) {
                response = accessControlService.getLoginIdSecurityGroupListAllBusinessUnitsData(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SecurityGroupAllBusinessUnitResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/getLoginIdSecurityGroupListAuditTrailData", method = RequestMethod.PUT)
    public SecurityGroupAuditTrailResponseDTO getLoginIdSecurityGroupListAuditTrailData(@RequestBody LoginIdSecurityGroupListRequestDTO request) {
        SecurityGroupAuditTrailResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            // DMfrmDmProcess646 Access Control String not currently in use but coded in iframe, including in case developer uses function in future.
            String[] menuAccessMapValues = { "ACtsSecurityGroups319", "DMfrmDmProcess646" };
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = accessControlService.getLoginIdSecurityGroupListAuditTrailData(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SecurityGroupAuditTrailResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/getLoginIdSecurityGroupListData", method = RequestMethod.PUT)
    public LoginIdSecurityGroupListResponseDTO getLoginIdSecurityGroupListData(@RequestBody LoginIdSecurityGroupListRequestDTO request) {
        LoginIdSecurityGroupListResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            // TWJ-9437 - ACfrmLoginIdSetup318 -> loginId.controller.js - more than likely the Access Control String check userCanEditPage(...)
            String[] menuAccessMapValues = { "ACfrmLoginIdSetup318", "ACtsSecurityGroups319" };
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = accessControlService.getLoginIdSecurityGroupListData(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LoginIdSecurityGroupListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/saveLoginIdSecurityGroupListData", method = RequestMethod.PUT)
    public SaveLoginIdSecurityGroupListResponseDTO saveLoginIdSecurityGroupListData(@RequestBody SaveLoginIdSecurityGroupRequest request) {
        SaveLoginIdSecurityGroupListResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACtsSecurityGroups319")) ? menuAccessMap.get("ACtsSecurityGroups319").getAccessType() : null)) {
                response = accessControlService.saveLoginIdSecurityGroupListData(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveLoginIdSecurityGroupListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "getLoginIdExportLicenseList", method = RequestMethod.PUT)
    public LoginIdExportLicenseResponseDTO getLoginIdExportLicenseList(@RequestBody BaseLoginIdRequestDTO request) {
        LoginIdExportLicenseResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACtsExportLicense319")) ? menuAccessMap.get("ACtsExportLicense319").getAccessType() : null)) {
                response = accessControlService.getLoginIdExportLicenseList(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LoginIdExportLicenseResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/getloginiddata", method = RequestMethod.PUT)
    public LoginIdResponseDTO getLoginIdData(@RequestBody LoginIdRequestDTO request) {
        LoginIdResponseDTO response = null;
        String[] menuAccessMapValues = {"ACtsAccessControlPrivileges319", "ACtsFormView319", "ACfrmLoginIdSetup318"};
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = accessControlService.getLoginIdData(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new LoginIdResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/saveorupdateloginid", method = RequestMethod.PUT)
    public SaveLoginIdResponseDTO saveOrUpdateLoginId(@RequestBody SaveLoginIdRequestDTO request) {
        SaveLoginIdResponseDTO response = null;
        String[] menuAccessMapValues = {"ACtsAccessControlPrivileges319", "ACfrmLoginIdSetup318"};
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = accessControlService.saveOrUpdateLoginId(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveLoginIdResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/activateOrDeleteLoginId", method = RequestMethod.PUT)
    public LoginIdResponseDTO activateOrDeleteLoginId(@RequestBody DeleteLoginIdRequestDTO request) {
        LoginIdResponseDTO response = null;
        String[] menuAccessMapValues = {"ACfrmLoginIdSetup318"};
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = accessControlService.activateOrDeleteLoginId(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new LoginIdResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/clearfailedlogincount", method = RequestMethod.PUT)
    public SuccessDTO clearFailedLoginCount(@RequestBody LoginIdRequestDTO request) {
        SuccessDTO response = null;
        String[] menuAccessMapValues = {"ACtsFormView319","ACtsAccessControlPrivileges319"};
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = accessControlService.clearFailedLoginCount(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new SuccessDTO();
            response.setSuccess(false);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/getloginidcountrycodeaudittrail", method = RequestMethod.PUT)
    public AcIdCountryCodeRelAuditResponseDTO getLoginIdCountryCodeAuditTrail(@RequestBody LoginIdRequestDTO request) {
        AcIdCountryCodeRelAuditResponseDTO response = null;
        String[] menuAccessMapValues = {"ACtsFormView319","ACtsAccessControlPrivileges319"};
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = accessControlService.getLoginIdCountryCodeAuditTrail(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new AcIdCountryCodeRelAuditResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/getloginidaudittrail", method = RequestMethod.PUT)
    public AcIdsAuditResponseDTO getLoginIdAuditTrail(@RequestBody LoginIdRequestDTO request) {
        AcIdsAuditResponseDTO response = null;
        String[] menuAccessMapValues = {"ACtsFormView319","ACtsAccessControlPrivileges319"};
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = accessControlService.getLoginIdAuditTrail(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new AcIdsAuditResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/getcurrentbusinessunitaudittrail", method = RequestMethod.PUT)
    public AcIdsBumAuditResponseDTO getCurrentBusinessUnitAuditTrail(@RequestBody LoginIdRequestDTO request) {
        AcIdsBumAuditResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACtsAccessControlPrivileges319")) ? menuAccessMap.get("ACtsAccessControlPrivileges319").getAccessType() : null)) {
                response = accessControlService.getCurrentBusinessUnitAuditTrail(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new AcIdsBumAuditResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/getLoginIdProjectAccess", method = RequestMethod.PUT)
    public LoginIdProjectAccessResponseDTO getLoginIdProjectAccess(@RequestBody BaseLoginIdRequestDTO request) {
        LoginIdProjectAccessResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACtsProjAccess319")) ? menuAccessMap.get("ACtsProjAccess319").getAccessType() : null)) {
                response = accessControlService.getLoginIdProjectAccess(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LoginIdProjectAccessResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }



    @RequestMapping(value = "/getLoginIdProjectAccessAuditTrail", method = RequestMethod.PUT)
    public LoginIdProjectAccessHistoryResponseDTO getLoginIdProjectAccessAuditTrail
            (@RequestBody BaseLoginIdRequestDTO request) {
        LoginIdProjectAccessHistoryResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACtsProjAccess319")) ? menuAccessMap.get("ACtsProjAccess319").getAccessType() : null)) {
                response = accessControlService.getLoginIdProjectAccessHistory(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LoginIdProjectAccessHistoryResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/getLoginIdProjectAccessAllBusinessUnits", method = RequestMethod.PUT)
    public LoginIdProjectAccessAllBusinessUnitsResponseDTO getLoginIdProjectAccessAllBusinessUnits
            (@RequestBody BaseLoginIdRequestDTO request) {
        LoginIdProjectAccessAllBusinessUnitsResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACtsProjAccess319")) ? menuAccessMap.get("ACtsProjAccess319").getAccessType() : null)) {
                response = accessControlService.getLoginIdProjectAccessAllBusinessUnits(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LoginIdProjectAccessAllBusinessUnitsResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/deleteLoginIdProjectAccess", method = RequestMethod.PUT)
    public BaseDTO deleteLoginIdProjectAccess
            (@RequestBody DeleteLoginIdProjectAccessRequestDTO request) {
        DeleteLoginIdSupplierAccessResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACtsProjAccess319")) ? menuAccessMap.get("ACtsProjAccess319").getAccessType() : null)) {
                accessControlService.deleteLoginIdProjectAccess(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DeleteLoginIdSupplierAccessResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/saveOrUpdateLoginIdProjectAccess", method = RequestMethod.PUT)
    public BaseDTO saveOrUpdateLoginIdProjectAccess(@RequestBody LoginIdProjectAccessSaveRequestDTO request) {
        SaveOrUpdateLoginIdSupplierAccessResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACtsProjAccess319")) ? menuAccessMap.get("ACtsProjAccess319").getAccessType() : null)) {
                accessControlService.saveLoginIdProjectAccess(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveOrUpdateLoginIdSupplierAccessResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }
    @RequestMapping(value = "/getAllBusinessUnits", method = RequestMethod.PUT)
    public AllBusinessUnitResponseDTO getAllBusinessUnits(@RequestBody LoginIdRequestDTO request) {
        AllBusinessUnitResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACtsAccessControlPrivileges319")) ? menuAccessMap.get("ACtsAccessControlPrivileges319").getAccessType() : null)) {
                response = accessControlService.getAllBusinessUnits(request);
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AllBusinessUnitResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }
    
    @RequestMapping(value = "/getloginidassociationaudittrail", method = RequestMethod.PUT)
    public AcIdAssociationAuditResponseDTO getLoginIdAssociationAuditTrail(@RequestBody LoginIdRequestDTO request) {
        AcIdAssociationAuditResponseDTO response = null;
        String[] menuAccessMapValues = {"ACtsFormView319", "ACtsAccessControlPrivileges319"};
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = accessControlService.getLoginIdAssociationAuditTrail(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new AcIdAssociationAuditResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    @RequestMapping(value = "/saveOrUpdateLoginIdProgramCodeAccess", method = RequestMethod.PUT)
    public BaseDTO saveOrUpdateLoginIdProgramCodeAccess(@RequestBody LoginIdProgramCodeAccessSaveRequestDTO request) {
        BaseDTO response = new BaseDTO();

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACtsProgAccess319")) ? menuAccessMap.get("ACtsProgAccess319").getAccessType() : null)) {
                if (request != null && request.validate()) {
                    accessControlService.saveLoginIdProgramCodeAccess(request);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/getLoginIdProgramCodeAccessAllBusinessUnits", method = RequestMethod.PUT)
    public LoginIdProgramCodeAccessAllBusinessUnitsResponseDTO getLoginIdProgramCodeAccessAllBusinessUnits
            (@RequestBody BaseLoginIdRequestDTO request) {
        LoginIdProgramCodeAccessAllBusinessUnitsResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACtsProgAccess319")) ? menuAccessMap.get("ACtsProgAccess319").getAccessType() : null)) {
                if (request != null && request.validate()) {
                    response = accessControlService.getLoginIdProgramCodeAccessAllBusinessUnits(request);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LoginIdProgramCodeAccessAllBusinessUnitsResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }
    @RequestMapping(value = "/getLoginIdProgramCodeAccessAuditTrail", method = RequestMethod.PUT)
    public LoginIdProgramCodeAccessHistoryResponseDTO getLoginIdProgramCodeAccessAuditTrail
            (@RequestBody BaseLoginIdRequestDTO request) {
        LoginIdProgramCodeAccessHistoryResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACtsProgAccess319")) ? menuAccessMap.get("ACtsProgAccess319").getAccessType() : null)) {
                if (request != null && request.validate()) {
                    response = accessControlService.getLoginIdProgramCodeAccessHistory(request);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LoginIdProgramCodeAccessHistoryResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }
    @RequestMapping(value = "/getLoginIdProgramCodeAccess", method = RequestMethod.PUT)
    public LoginIdProgramCodeAccessResponseDTO getLoginIdProgramCodeAccess(@RequestBody BaseLoginIdRequestDTO request) {
        LoginIdProgramCodeAccessResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS,
                    (menuAccessMap != null && menuAccessMap.containsKey("ACtsProgAccess319")) ? menuAccessMap.get("ACtsProgAccess319").getAccessType() : null)) {
                if (request != null && request.validate()) {
                    response = accessControlService.getLoginIdProgramCodeAccess(request);
                }
            } else {
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LoginIdProgramCodeAccessResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/getSupervisedLoginIdList", method = RequestMethod.PUT)
    public SupervisedLoginIdResponseDTO getSupervisedLoginIdList(@RequestBody SupervisedLoginIdRequestDTO request) {
        SupervisedLoginIdResponseDTO response = null;

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            //TWJ-9437 - No Access Control String.
            if (request != null && request.validate()) {
                response = accessControlService.getSupervisedLoginIdList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SupervisedLoginIdResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
