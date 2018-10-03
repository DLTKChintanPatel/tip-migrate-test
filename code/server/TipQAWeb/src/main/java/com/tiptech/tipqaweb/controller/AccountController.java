// LINT_TAG 7500ECE603D7CF075AC5679DADA103F8033BD7D2539826F491AE441D70BEB27F
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.domain.CodeMaintenanceDepartmentListResponseDTO;
import com.tiptech.tipqadatamodel.domain.SaveCodeMaintenanceDepartmentListRequestDTO;
import com.tiptech.tipqadatamodel.domain.SaveCodeMaintenanceDepartmentListResponseDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CodeMaintenanceDepartmentListRequestDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdMassUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdRequestDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdResponseDTO;
import com.tiptech.tipqadatamodel.dto.SaveLoginIdSecurityGroupListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SaveLoginIdSecurityGroupRequest;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.BaseLoginIdRequestDTO;
import com.tiptech.tipqaservices.dto.DeleteLoginIdProjectAccessRequestDTO;
import com.tiptech.tipqaservices.dto.DeleteLoginIdSupplierAccessRequestDTO;
import com.tiptech.tipqaservices.dto.DeleteLoginIdSupplierAccessResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdExportLicenseResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdProjectAccessAllBusinessUnitsResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdProjectAccessHistoryResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdProjectAccessResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdProjectAccessSaveRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdProjectAllowOrDenyRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdSecurityGroupListRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdSecurityGroupListResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessAllBusinessUnitsRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessAllBusinessUnitsResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessHistoryRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessHistoryResponseDTO;
import com.tiptech.tipqaservices.dto.AcIdCountryCodeRelAuditResponseDTO;
import com.tiptech.tipqaservices.dto.AcIdsAuditResponseDTO;
import com.tiptech.tipqaservices.dto.AcIdsBumAuditResponseDTO;
import com.tiptech.tipqaservices.dto.DeleteLoginIdRequestDTO;
import com.tiptech.tipqaservices.dto.SaveLoginIdRequestDTO;
import com.tiptech.tipqaservices.dto.SaveLoginIdResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessResponseDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateLoginIdSupplierAccessRequestDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateLoginIdSupplierAccessResponseDTO;
import com.tiptech.tipqaservices.dto.SetDefaultLoginIdSupplierAccessRequestDTO;
import com.tiptech.tipqaservices.dto.SecurityGroupAllBusinessUnitResponseDTO;
import com.tiptech.tipqaservices.dto.SecurityGroupAllBusinessUnitsRequestDTO;
import com.tiptech.tipqaservices.dto.SecurityGroupAuditTrailResponseDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.service.AccessControlService;
import static com.tiptech.tipqaweb.controller.AccessController.logger;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "AccountController")
public class AccountController {

    final static Logger logger = LogManager.getLogger(AccountController.class);

    @Autowired
    AccessControlService accessControlService;

    @RequestMapping(value = "/getloginidqueryresult", method = RequestMethod.PUT)
    LoginIdQueryResponseDTO getLoginIdQueryResult(@RequestBody LoginIdQueryRequestDTO request) {
        LoginIdQueryResponseDTO response = null;
        try {
            response = accessControlService.getLoginIdQueryResult(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LoginIdQueryResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/getLoginIdSupplierAccess", method = RequestMethod.PUT)
    LoginIdSupplierAccessResponseDTO getLoginIdSupplierAccess(@RequestBody BaseLoginIdRequestDTO request) {
        LoginIdSupplierAccessResponseDTO response = null;
        try {
            response = accessControlService.getLoginIdSupplierAccess(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LoginIdSupplierAccessResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/saveOrUpdateLoginIdSupplierAccess", method = RequestMethod.PUT)
    SaveOrUpdateLoginIdSupplierAccessResponseDTO saveOrUpdateLoginIdSupplierAccess(@RequestBody SaveOrUpdateLoginIdSupplierAccessRequestDTO request) {
        SaveOrUpdateLoginIdSupplierAccessResponseDTO response = null;
        try {
            response = accessControlService.saveOrUpdateLoginIdSupplierAccess(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveOrUpdateLoginIdSupplierAccessResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/deleteLoginIdSupplierAccess", method = RequestMethod.PUT)
    DeleteLoginIdSupplierAccessResponseDTO deleteLoginIdSupplierAccess
            (@RequestBody DeleteLoginIdSupplierAccessRequestDTO request) {
        DeleteLoginIdSupplierAccessResponseDTO response = null;
        try {
            accessControlService.deleteLoginIdSupplierAccess(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DeleteLoginIdSupplierAccessResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/getLoginIdSupplierAccessAuditTrail", method = RequestMethod.PUT)
    LoginIdSupplierAccessHistoryResponseDTO getLoginIdSupplierAccessAuditTrail
            (@RequestBody LoginIdSupplierAccessHistoryRequestDTO request) {
        LoginIdSupplierAccessHistoryResponseDTO response = null;
        try {
            response = accessControlService.getLoginIdSupplierAccessHistory(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LoginIdSupplierAccessHistoryResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/getLoginIdSupplierAccessAllBusinessUnits", method = RequestMethod.PUT)
    LoginIdSupplierAccessAllBusinessUnitsResponseDTO getLoginIdSupplierAccessAllBusinessUnits
            (@RequestBody LoginIdSupplierAccessAllBusinessUnitsRequestDTO request) {
        LoginIdSupplierAccessAllBusinessUnitsResponseDTO response = null;
        try {
            response = accessControlService.getLoginIdSupplierAccessAllBusinessUnits(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LoginIdSupplierAccessAllBusinessUnitsResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/setDefaultLoginIdSupplierAccess", method = RequestMethod.PUT)
    BaseDTO setDefaultLoginIdSupplierAccess
            (@RequestBody SetDefaultLoginIdSupplierAccessRequestDTO request) {
        BaseDTO response = null;
        try {
            accessControlService.setDefaultLoginIdSupplierAccess(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }
            
    @RequestMapping(value = "/massUpdateAcIdBum", method = RequestMethod.PUT)
    BaseDTO massUpdateAcIdsBum(@RequestBody LoginIdMassUpdateRequestDTO request) {
        BaseDTO response = null;
        try {
            accessControlService.massUpdateAcIdsBum(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/getLoginIdSecurityGroupListAllBusinessUnitsData", method = RequestMethod.PUT)
    SecurityGroupAllBusinessUnitResponseDTO getLoginIdSecurityGroupListAllBusinessUnitsData(@RequestBody SecurityGroupAllBusinessUnitsRequestDTO request) {
        SecurityGroupAllBusinessUnitResponseDTO response = null;
        try {
            response = accessControlService.getLoginIdSecurityGroupListAllBusinessUnitsData(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SecurityGroupAllBusinessUnitResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/getLoginIdSecurityGroupListAuditTrailData", method = RequestMethod.PUT)
    SecurityGroupAuditTrailResponseDTO getLoginIdSecurityGroupListAuditTrailData(@RequestBody LoginIdSecurityGroupListRequestDTO request) {
        SecurityGroupAuditTrailResponseDTO response = null;
        try {
            response = accessControlService.getLoginIdSecurityGroupListAuditTrailData(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SecurityGroupAuditTrailResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/getLoginIdSecurityGroupListData", method = RequestMethod.PUT)
    LoginIdSecurityGroupListResponseDTO getLoginIdSecurityGroupListData(@RequestBody LoginIdSecurityGroupListRequestDTO request) {
        LoginIdSecurityGroupListResponseDTO response = null;
        try {
            response = accessControlService.getLoginIdSecurityGroupListData(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LoginIdSecurityGroupListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/saveLoginIdSecurityGroupListData", method = RequestMethod.PUT)
    SaveLoginIdSecurityGroupListResponseDTO saveLoginIdSecurityGroupListData(@RequestBody SaveLoginIdSecurityGroupRequest request) {
        SaveLoginIdSecurityGroupListResponseDTO response = null;
        try {
            response = accessControlService.saveLoginIdSecurityGroupListData(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveLoginIdSecurityGroupListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "getLoginIdExportLicenseList", method = RequestMethod.PUT)
    LoginIdExportLicenseResponseDTO getLoginIdExportLicenseList(@RequestBody BaseLoginIdRequestDTO request) {
        LoginIdExportLicenseResponseDTO response = null;
        try {
            response = accessControlService.getLoginIdExportLicenseList(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LoginIdExportLicenseResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/getloginiddata", method = RequestMethod.PUT)
    LoginIdResponseDTO getLoginIdData(@RequestBody LoginIdRequestDTO request) {
        LoginIdResponseDTO response = null;
        try {
            response = accessControlService.getLoginIdData(request);
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new LoginIdResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/saveorupdateloginid", method = RequestMethod.PUT)
    SaveLoginIdResponseDTO saveOrUpdateLoginId(@RequestBody SaveLoginIdRequestDTO request) {
        SaveLoginIdResponseDTO response = null;
        try {
            response = accessControlService.saveOrUpdateLoginId(request);
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveLoginIdResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/deleteloginid", method = RequestMethod.PUT)
    LoginIdResponseDTO deleteLoginId(@RequestBody DeleteLoginIdRequestDTO request) {
        LoginIdResponseDTO response = null;
        try {
            response = accessControlService.deleteLoginId(request);
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new LoginIdResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/clearfailedlogincount", method = RequestMethod.PUT)
    SuccessDTO clearFailedLoginCount(@RequestBody LoginIdRequestDTO request) {
        SuccessDTO response = null;
        try {
            response = accessControlService.clearFailedLoginCount(request);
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
    AcIdCountryCodeRelAuditResponseDTO getLoginIdCountryCodeAuditTrail(@RequestBody LoginIdRequestDTO request) {
        AcIdCountryCodeRelAuditResponseDTO response = null;
        try {
            response = accessControlService.getLoginIdCountryCodeAuditTrail(request);
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new AcIdCountryCodeRelAuditResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/getloginidaudittrail", method = RequestMethod.PUT)
    AcIdsAuditResponseDTO getLoginIdAuditTrail(@RequestBody LoginIdRequestDTO request) {
        AcIdsAuditResponseDTO response = null;
        try {
            response = accessControlService.getLoginIdAuditTrail(request);
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new AcIdsAuditResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/getcurrentbusinessunitaudittrail", method = RequestMethod.PUT)
    AcIdsBumAuditResponseDTO getCurrentBusinessUnitAuditTrail(@RequestBody LoginIdRequestDTO request) {
        AcIdsBumAuditResponseDTO response = null;
        try {
            response = accessControlService.getCurrentBusinessUnitAuditTrail(request);
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new AcIdsBumAuditResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/getLoginIdProjectAccess", method = RequestMethod.PUT)
    LoginIdProjectAccessResponseDTO getLoginIdProjectAccess(@RequestBody BaseLoginIdRequestDTO request) {
        LoginIdProjectAccessResponseDTO response = null;
        try {
            response = accessControlService.getLoginIdProjectAccess(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LoginIdProjectAccessResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/getLoginIdProjectAccessAuditTrail", method = RequestMethod.PUT)
    LoginIdProjectAccessHistoryResponseDTO getLoginIdProjectAccessAuditTrail
            (@RequestBody BaseLoginIdRequestDTO request) {
        LoginIdProjectAccessHistoryResponseDTO response = null;
        try {
            response = accessControlService.getLoginIdProjectAccessHistory(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LoginIdProjectAccessHistoryResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/getLoginIdProjectAccessAllBusinessUnits", method = RequestMethod.PUT)
    LoginIdProjectAccessAllBusinessUnitsResponseDTO getLoginIdProjectAccessAllBusinessUnits
            (@RequestBody BaseLoginIdRequestDTO request) {
        LoginIdProjectAccessAllBusinessUnitsResponseDTO response = null;
        try {
            response = accessControlService.getLoginIdProjectAccessAllBusinessUnits(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new LoginIdProjectAccessAllBusinessUnitsResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/deleteLoginIdProjectAccess", method = RequestMethod.PUT)
    BaseDTO deleteLoginIdProjectAccess
            (@RequestBody DeleteLoginIdProjectAccessRequestDTO request) {
        DeleteLoginIdSupplierAccessResponseDTO response = null;
        try {
            accessControlService.deleteLoginIdProjectAccess(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DeleteLoginIdSupplierAccessResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/saveOrUpdateLoginIdProjectAccess", method = RequestMethod.PUT)
    BaseDTO saveOrUpdateLoginIdProjectAccess(@RequestBody LoginIdProjectAccessSaveRequestDTO request) {
        SaveOrUpdateLoginIdSupplierAccessResponseDTO response = null;
        try {
            accessControlService.saveLoginIdProjectAccess(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveOrUpdateLoginIdSupplierAccessResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/allowOrDenyProjects", method = RequestMethod.PUT)
    BaseDTO allowOrDenyProjects(@RequestBody LoginIdProjectAllowOrDenyRequestDTO request) {
        SaveOrUpdateLoginIdSupplierAccessResponseDTO response = null;
        try {
            accessControlService.allowOrDenyProjects(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveOrUpdateLoginIdSupplierAccessResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }
    
    @RequestMapping(value = "/getDepartmentListForCodeMaintenance", method = RequestMethod.PUT)
    public CodeMaintenanceDepartmentListResponseDTO getDepartmentListForCodeMaintenance(@RequestBody CodeMaintenanceDepartmentListRequestDTO request) {
        CodeMaintenanceDepartmentListResponseDTO response = null;
        try {
            response = accessControlService.getDepartmentList(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CodeMaintenanceDepartmentListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/saveOrUpdateDepartmentListForCodeMaintenance", method = RequestMethod.PUT)
    public SaveCodeMaintenanceDepartmentListResponseDTO saveOrUpdateDepartmentListForCodeMaintenance(@RequestBody SaveCodeMaintenanceDepartmentListRequestDTO request) {
        SaveCodeMaintenanceDepartmentListResponseDTO response = null;
        try {
            response = accessControlService.saveOrUpdateDepartmentRecord(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SaveCodeMaintenanceDepartmentListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
