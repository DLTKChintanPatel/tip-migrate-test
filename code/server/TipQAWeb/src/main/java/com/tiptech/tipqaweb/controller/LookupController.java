// LINT_TAG 30F1F1D9DCF83FF59F9FC6FB6F225F637285E4979D5ABE8FAB13EC8612654EC6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.AuditFindFormRequestDTO;
import com.tiptech.tipqadatamodel.dto.AuditFindFormResponseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.BinLocationDTO;
import com.tiptech.tipqadatamodel.dto.ClauseCodeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.ClauseCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.DefectCodeFindFormRequestDTO;
import com.tiptech.tipqadatamodel.dto.DefectCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.FindAssigneeRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormAltItemRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormAmCommonCriteriaResponseDTO;
import com.tiptech.tipqadatamodel.dto.FindFormAssetNumberRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormCauseCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormCommonCriteriaRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormCorrectiveActionListResponseDTO;
import com.tiptech.tipqadatamodel.dto.FindFormCorrectiveActionRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormCustomerListResponseDTO;
import com.tiptech.tipqadatamodel.dto.FindFormCustomerRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormDefectLocationRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormDepartmentListRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormDepartmentListResponseDTO;
import com.tiptech.tipqadatamodel.dto.FindFormDispositionCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormDmNumberRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormFactoryCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormIpCommonCriteriaRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormLocationCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormLoginIdRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormManufacturerRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormModelNumberRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormNCRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormPartCriticalityListResponseDTO;
import com.tiptech.tipqadatamodel.dto.FindFormPartCriticalityRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormChangeManagementListResponseDTO;
import com.tiptech.tipqadatamodel.dto.FindFormChangeManagementRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormPoListRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormPoListResponseDTO;
import com.tiptech.tipqadatamodel.dto.FindFormProductGroupRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormProgramListRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormProjectListRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormProjectListResponseDTO;
import com.tiptech.tipqadatamodel.dto.FindFormReceiverRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormRepairOrderRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormRepairOrderResponseDTO;
import com.tiptech.tipqadatamodel.dto.FindFormRouteCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormSerialAssignRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormSkillLevelRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormSkillPersonnelRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormSkillPersonnelResponseDTO;
import com.tiptech.tipqadatamodel.dto.FindFormSurveyApprovalListRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormSurveyApprovalListResponseDTO;
import com.tiptech.tipqadatamodel.dto.FindFormTaskCodeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormTaskCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.FindFormWarehouseRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormWorkCenterRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindPartNumberRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindStandardTextRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindSupplierRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetContractRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetReceiverTracebilityRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetReceiverTracebilityResponseDTO;
import com.tiptech.tipqadatamodel.dto.ListDMDocumentsRequestDTO;
import com.tiptech.tipqadatamodel.dto.ListDMDocumentsResponseDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdDetailListDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelIdFindFormResponseListDTO;
import com.tiptech.tipqadatamodel.dto.ProgramCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.QueryIpCommonCriteriaRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.FactoryCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.FindAssigneeResponseDTO;
import com.tiptech.tipqaservices.dto.FindCustomElementsRequestDTO;
import com.tiptech.tipqaservices.dto.FindCustomElementsResponseDTO;
import com.tiptech.tipqaservices.dto.FindFormInspectionSkillLevelRequestDTO;
import com.tiptech.tipqaservices.dto.FindFormAltItemResponseDTO;
import com.tiptech.tipqaservices.dto.FindFormBinLocationResponseDTO;
import com.tiptech.tipqaservices.dto.FindFormCauseCodeResponseDTO;
import com.tiptech.tipqaservices.dto.FindFormCountryCodeListRequestDTO;
import com.tiptech.tipqaservices.dto.FindFormCountryCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.FindFormDefectLocationResponseDTO;
import com.tiptech.tipqaservices.dto.FindFormDispositionResponseDTO;
import com.tiptech.tipqaservices.dto.FindFormIpCommonCriteriaResponseDTO;
import com.tiptech.tipqaservices.dto.FindFormIpTypeRequestDTO;
import com.tiptech.tipqaservices.dto.FindFormLoginIdResponseDTO;
import com.tiptech.tipqaservices.dto.FindFormModelNumberResponseDTO;
import com.tiptech.tipqaservices.dto.FindFormNCResponseDTO;
import com.tiptech.tipqaservices.dto.FindFormProductGroupResponseDTO;
import com.tiptech.tipqaservices.dto.FindFormProductSubGroupResponseDTO;
import com.tiptech.tipqaservices.dto.FindFormReceiverResponseDTO;
import com.tiptech.tipqaservices.dto.FindFormRouteCodeResponseDTO;
import com.tiptech.tipqaservices.dto.FindFormSerialAssignResponseDTO;
import com.tiptech.tipqaservices.dto.FindFormSkillLevelResponseDTO;
import com.tiptech.tipqaservices.dto.FindFormWarehouseResponseDTO;
import com.tiptech.tipqaservices.dto.FindFormWorkCenterResponseDTO;
import com.tiptech.tipqaservices.dto.FindManufacturerResponseDTO;
import com.tiptech.tipqaservices.dto.FindOperationRequestDTO;
import com.tiptech.tipqaservices.dto.FindOperationResponseDTO;
import com.tiptech.tipqaservices.dto.FindPartNumberResponseDTO;
import com.tiptech.tipqaservices.dto.FindStandardTextResponseDTO;
import com.tiptech.tipqaservices.dto.FindSupplierResponseDTO;
import com.tiptech.tipqaservices.dto.FracasIdentifierListResponseDTO;
import com.tiptech.tipqaservices.dto.GetContractListRequestDTO;
import com.tiptech.tipqaservices.dto.GetPartGroupForAMRequestDTO;
import com.tiptech.tipqaservices.dto.GetPartGroupResponseDTO;
import com.tiptech.tipqaservices.dto.GetProcessCodesRequestDTO;
import com.tiptech.tipqaservices.dto.GetProcessCodesResponseDTO;
import com.tiptech.tipqaservices.dto.InspectTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.InspectionSkillLevelResponseDTO;
import com.tiptech.tipqaservices.dto.LocationCodeRequestDTO;
import com.tiptech.tipqaservices.dto.LocationCodeResponseListDTO;
import com.tiptech.tipqaservices.dto.PersonnelTitleFindFormRequestDTO;
import com.tiptech.tipqaservices.dto.PersonnelTitleFindFormResponseDTO;
import com.tiptech.tipqaservices.dto.RecordLockFindFormRequestDTO;
import com.tiptech.tipqaservices.dto.RecordLockFindFormResponseDTO;
import com.tiptech.tipqadatamodel.dto.SecurityGroupFindFormRequestDTO;
import com.tiptech.tipqaservices.dto.ComplaintCodeFindFormRequestDTO;
import com.tiptech.tipqaservices.dto.ComplaintCodeFindFormResponseDTO;
import com.tiptech.tipqaservices.dto.ComplaintFindFormRequestDTO;
import com.tiptech.tipqaservices.dto.ComplaintFindFormResponseDTO;
import com.tiptech.tipqaservices.dto.CustomerTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.FindFormAssetNumberResponseDTO;
import com.tiptech.tipqaservices.dto.FindFormDmNumberResponseDTO;
import com.tiptech.tipqaservices.dto.FindFormDmTypeRequestDTO;
import com.tiptech.tipqaservices.dto.FindFormDmTypeResponseDTO;
import com.tiptech.tipqaservices.dto.GetGAutoLevelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelIdFindFormRequestDTO;
import com.tiptech.tipqaservices.dto.PersonnelIdRecordResponseDTO;
import com.tiptech.tipqaservices.dto.SecurityGroupFindFormResponseDTO;
import com.tiptech.tipqaservices.dto.SourceCodeFindFormRequestDTO;
import com.tiptech.tipqaservices.dto.SourceCodeFindFormResponseDTO;
import com.tiptech.tipqaservices.dto.SubscriptionIdentFindFormRequestDTO;
import com.tiptech.tipqaservices.dto.SubscriptionIdentFindFormResponseDTO;
import com.tiptech.tipqaservices.dto.TmCourseTemplateListRequestDTO;
import com.tiptech.tipqaservices.dto.TmCourseTemplateListResponseDTO;
import com.tiptech.tipqaservices.dto.WorkShiftFindFormRequestDTO;
import com.tiptech.tipqaservices.dto.WorkShiftFindFormResponseDTO;
import com.tiptech.tipqaservices.service.CommonCodeMaintService;
import com.tiptech.tipqaservices.service.CustomerTypeService;
import com.tiptech.tipqaservices.service.FactoryService;
import com.tiptech.tipqaservices.service.FracasIdentifierService;
import com.tiptech.tipqaservices.service.LocationService;
import com.tiptech.tipqaservices.service.LookupService;
import com.tiptech.tipqaservices.service.ValidationService;
import com.tiptech.tipqaservices.dto.GetGWorkOrderOperationStepsListRequestDTO;
import com.tiptech.tipqaservices.dto.GetGWorkOrderOperationStepsListResponseDTO;
import com.tiptech.tipqaservices.service.CustomDataCaptureService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;

/**
 *
 * @author Dhaivat
 */

@RestController(value = "LookupController")
public class LookupController {

    final static Logger logger = LogManager.getLogger(LookupController.class);

    @Autowired
    private LookupService lookupService;
    
    @Autowired
    private FactoryService factoryService;
        
    @Autowired
    private ValidationService validationService;
    
    @Autowired
    private LocationService locationCodeService;
    
    @Autowired
    private FracasIdentifierService fracasIdentifierService;
    
    @Autowired
    private CustomerTypeService customerTypeService;
    
    @Autowired
    private CommonCodeMaintService commonCodeMaintenanceService;

    @Autowired
    private HttpSession httpSession;

    @Autowired
    CustomDataCaptureService customDataCaptureService;
    
    @RequestMapping(value = "find/binLocationList", method = RequestMethod.PUT)
    public @ResponseBody FindFormBinLocationResponseDTO findBinLocations(@RequestBody BinLocationDTO req) {
        FindFormBinLocationResponseDTO response = null;
        //this end-point is being called from a find-form component tip-bin-location-find-form
        try {
            response = lookupService.getBinLocationList(req);
        } catch (Throwable e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new FindFormBinLocationResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/find/correctiveAction", method = RequestMethod.PUT)
    public @ResponseBody FindFormCorrectiveActionListResponseDTO findCorrectiveActions(@RequestBody FindFormCorrectiveActionRequestDTO req) throws Exception{
        FindFormCorrectiveActionListResponseDTO response = null;
        //this end-point is being called from tip-corrective-action-find-form
        try {
            if (req != null && req.validate()) {
                response = lookupService.getCorrectiveActionList(req);
            }
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new FindFormCorrectiveActionListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/find/partCriticality", method = RequestMethod.PUT)
    public @ResponseBody FindFormPartCriticalityListResponseDTO findPartCriticalities(@RequestBody FindFormPartCriticalityRequestDTO req) throws Exception{
        FindFormPartCriticalityListResponseDTO response = null;
        //this end-point is being called from tip-part-criticality-find-form
        try {
            if (req != null && req.validate()) {
                response = lookupService.getPartCriticalityList(req);
            }
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new FindFormPartCriticalityListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/find/partGroup", method = RequestMethod.PUT)
    public @ResponseBody
    GetPartGroupResponseDTO findPartGroup(@RequestBody GetPartGroupForAMRequestDTO req) throws Exception{
        GetPartGroupResponseDTO response = null;
        //this end-point is being called from tip-part-group-find-form
        try {
            if (req != null && req.validate()) {
                response = lookupService.getPartGroupList(req);
            }
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new GetPartGroupResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/find/changeManagement", method = RequestMethod.PUT)
    public @ResponseBody FindFormChangeManagementListResponseDTO findChangeManagement(@RequestBody FindFormChangeManagementRequestDTO req) throws Exception{
        FindFormChangeManagementListResponseDTO response = null;
        //this end-point is being called from tip-change-management-find-form
//        String[] menuAccessMapValues = {"CMfrmCmProcess1130"};
        try {
            if (req != null && req.validate()) {
                response = lookupService.getChangeManagementFindFormList(req);
            }
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new FindFormChangeManagementListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/find/partNumberList", method = RequestMethod.PUT)
    public @ResponseBody FindPartNumberResponseDTO findPartNumbers(@RequestBody FindPartNumberRequestDTO req) throws Exception{
        FindPartNumberResponseDTO response = null;
        //this end-point is being called from tip-part-number-find-form
        try {
            if (req != null && req.validate()) {
                response = lookupService.findPartNumberList(req);
            }
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new FindPartNumberResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/find/partNumberListWithPagination", method = RequestMethod.PUT)
    public @ResponseBody FindPartNumberResponseDTO findPartNumbersPagination(@RequestBody FindPartNumberRequestDTO req) throws Exception{
        FindPartNumberResponseDTO response = null;
        //this end-point is being called from tip-part-number-find-form
        try {
            if (req != null && req.validate()) {
                response = lookupService.findPartNumberListWithPagination(req);
            }
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new FindPartNumberResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/find/supplierList", method = RequestMethod.PUT)
    public @ResponseBody FindSupplierResponseDTO findSupplierList(@RequestBody FindSupplierRequestDTO req) throws Exception{
        FindSupplierResponseDTO response = null;
        //this end-point is being called from tip-supplier-find-form
        try {
            if (req != null && req.validate()) {
                response = lookupService.findSupplierList(req);
            }
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new FindSupplierResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/find/Assignee", method = RequestMethod.PUT)
    public @ResponseBody FindAssigneeResponseDTO findAssigneeList(@RequestBody FindAssigneeRequestDTO req) throws Exception {
        FindAssigneeResponseDTO response = null;
        //this end-point is being called from tip-reassignee-find-form
        try {
            if (req != null && req.validate()) {
                response = lookupService.findAssignee(req);
            }
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new FindAssigneeResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/find/contract", method = RequestMethod.PUT)
    public @ResponseBody GetContractListRequestDTO findContractList(@RequestBody GetContractRequestDTO req) throws Exception {
        GetContractListRequestDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmProject953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = lookupService.getContractList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetContractListRequestDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/find/CustomerList", method = RequestMethod.PUT)
    public FindFormCustomerListResponseDTO findCustomerList(@RequestBody FindFormCustomerRequestDTO req) {
        FindFormCustomerListResponseDTO response = null;
        //this end-point is being called from tip-customer-find-form
        try {
            if (req != null && req.validate()) {
                response = lookupService.getCustomerList(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormCustomerListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getLocationCodesBasedOnModule", method = RequestMethod.PUT)
    public LocationCodeResponseListDTO getLocationCodesListBasedOnModule(@RequestBody LocationCodeRequestDTO req) {
        LocationCodeResponseListDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"AMfrmAmType472", "AMfrmAMAudit384", "CAfrmCaProcess1", "TCMfrmInventoryMaster998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = locationCodeService.getLocationCodesBasedOnModule(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new LocationCodeResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getActiveorDeactiveFracasIdentifierList", method = RequestMethod.PUT)
    public FracasIdentifierListResponseDTO getActiveorDeactiveFracasIdentifiers(@RequestBody BaseRequestDTO req) {
        FracasIdentifierListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"AMfrmAmType472", "AMfrmAMAudit384", "MDfrmFracasIdentifier953", "CHfrmChType506", "CHfrmChProcess502", "CAfrmCaType416",
        "CAfrmCaProcess1", "DMtsEvaluation659", "NCfrmNcType372","NCfrmNcProcess65", "SFEfrmSfeWorkInstructions822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = fracasIdentifierService.getActiveorDeactiveFracasIdentifiersList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FracasIdentifierListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getActiveDeactiveCustomerType", method = RequestMethod.PUT)
    public CustomerTypeListResponseDTO getActiveDeactiveCustomerType(@RequestBody BaseRequestDTO req) {
        CustomerTypeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChType506", "CHfrmChProcess502", "CHfrmChCustomerTypeCode509"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = customerTypeService.getActiveorDeactiveCustomerTypeList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new CustomerTypeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getLocationCodesPerModule", method = RequestMethod.PUT)
    public LocationCodeResponseListDTO getLocationCodesListBasedOnModule(@RequestBody FindFormLocationCodeRequestDTO req) {
        LocationCodeResponseListDTO response = null;
        //this end-point is being called from tip-location-find-form
        try {
            if (req != null && req.validate()) {
                response = locationCodeService.getLocationCodesPerModule(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new LocationCodeResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getFactoryCodesPerModule", method = RequestMethod.PUT)
    public FactoryCodeListResponseDTO getFactoryCodesListPerModule(@RequestBody FindFormFactoryCodeRequestDTO req) {
        FactoryCodeListResponseDTO response = null;
        //this end-point is being called from find-form component tip-factory-find-form
        try {
            if (req != null && req.validate()) {
                response = factoryService.getFactoryCodesPerModule(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FactoryCodeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getProgramCodesPerModule", method = RequestMethod.PUT)
    public ProgramCodeListResponseDTO getProgramCodesPerModule(@RequestBody FindFormProgramListRequestDTO req) {
        ProgramCodeListResponseDTO response = null;
        //this end-point is being called from find-form component tip-program-find-form
        try {
            if (req != null && req.validate()) {
                response = lookupService.getProgramCodesPerModule(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new ProgramCodeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getProcessCodeListPerModule", method = RequestMethod.PUT)
    public @ResponseBody GetProcessCodesResponseDTO getProcessCodeListForProcessToCommonCritRelation(@RequestBody GetProcessCodesRequestDTO aRequest) {
        GetProcessCodesResponseDTO response = null;
        //this end-point is being called from tip-process-find-form
        try {
            if (aRequest != null && aRequest.validate()) {
                response = lookupService.getProcessCodesBasedOnModule(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetProcessCodesResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            
        }   
        return response;
    }
    
    @RequestMapping(value = "/find/getProjectCodesPerModule", method = RequestMethod.PUT)
    public FindFormProjectListResponseDTO getProjectCodesPerModule(@RequestBody FindFormProjectListRequestDTO req) {
        FindFormProjectListResponseDTO response = null;
        //this end-point is being called from tip-project-find-form, tip-contract-find-form
        try {
            if (req != null && req.validate()) {
                response = lookupService.getProjectCodesPerModule(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormProjectListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/find/getProjectCodesPerModuleWithPagination", method = RequestMethod.PUT)
    public FindFormProjectListResponseDTO getProjectCodesPerModuleWithPagination(@RequestBody FindFormProjectListRequestDTO req) {
        FindFormProjectListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = lookupService.getProjectCodesPerModuleWithPagination(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormProjectListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getPoNumberPerModule", method = RequestMethod.PUT)
    public FindFormPoListResponseDTO getPoNumberPerModule(@RequestBody FindFormPoListRequestDTO req) {
        FindFormPoListResponseDTO response = null;
        //this end-point is being called from tip-po-number-find-form
        try {
            if (req != null && req.validate()) {
                response = lookupService.getPoNumberPerModule(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormPoListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getPoNumberPerModuleWithPagination", method = RequestMethod.PUT)
    public FindFormPoListResponseDTO getPoNumberPerModuleWithPagination(@RequestBody FindFormPoListRequestDTO req) {
        FindFormPoListResponseDTO response = null;
        //this end-point is being called from tip-po-number-find-form with pagination
        try {
            if (req != null && req.validate()) {
                response = lookupService.getPoNumberPerModuleWithPagination(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormPoListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/find/getLoginIdListWithPagination", method = RequestMethod.PUT)
    public FindFormLoginIdResponseDTO getLoginIdListWithPagination(@RequestBody FindFormLoginIdRequestDTO req) {
        FindFormLoginIdResponseDTO response = null;
        //this end-point is being called from tip-process-subscription
        try {
            if (req != null && req.validate()) {
                response = lookupService.getLoginIdListWithPagination(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormLoginIdResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    @RequestMapping(value = "/find/getLoginIdList", method = RequestMethod.PUT)
    public FindFormLoginIdResponseDTO getLoginIdList(@RequestBody FindFormLoginIdRequestDTO req) {
        FindFormLoginIdResponseDTO response = null;
        //this end-point is being called from tip-process-subscription
        try {
            if (req != null && req.validate()) {
                response = lookupService.getLoginIdList(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormLoginIdResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/find/getLoginIdForValidation", method = RequestMethod.PUT)
    public FindFormLoginIdResponseDTO getLoginIdForValidation(@RequestBody FindFormLoginIdRequestDTO req) {
        FindFormLoginIdResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
         if (req != null && req.validate()) {
                response = lookupService.getLoginIdList(req);
            }
            if(response.getLoginIdList() == null || response.getLoginIdList().size() ==0) {
                response.setMessage("INVALID_OWNER");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormLoginIdResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getLoginIdDetailList", method = RequestMethod.PUT)
    public FindFormLoginIdResponseDTO getLoginIdDetailList(@RequestBody LoginIdDetailListDTO req) {
        FindFormLoginIdResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRiWarning36"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = lookupService.getLoginIdDetailList(req.getLoginids());
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormLoginIdResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getProductGroupList", method = RequestMethod.PUT)
    public FindFormProductGroupResponseDTO getProductGroupList(@RequestBody FindFormProductGroupRequestDTO req) {
        FindFormProductGroupResponseDTO response = null;
        //this end-point is being called from find-form tip-product-group-find-form
        try {
            if (req != null && req.validate()) {
                response = lookupService.getProductGroupList(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormProductGroupResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getProductSubGroupList", method = RequestMethod.PUT)
    public FindFormProductSubGroupResponseDTO getProductSubGroupList(@RequestBody FindFormProductGroupRequestDTO req) {
        FindFormProductSubGroupResponseDTO response = null;
        //this end-point is being called from tip-product-sub-group-find-form
        try {
            if (req != null && req.validate()) {
                response = lookupService.getProductSubGroupList(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormProductSubGroupResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getRouteCodes", method = RequestMethod.PUT)
    public FindFormRouteCodeResponseDTO getRouteCodeFindFormList(@RequestBody FindFormRouteCodeRequestDTO req) {
        FindFormRouteCodeResponseDTO response = null;
        //this end-point is being called from find-form tip-route-code-find-form
        try {
            if (req != null && req.validate()) {
                response = lookupService.getRouteCodeFindFormList(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormRouteCodeResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getClauseCodes", method = RequestMethod.PUT)
    public ClauseCodeListResponseDTO getClauseCodeList(@RequestBody ClauseCodeListRequestDTO req) {
        ClauseCodeListResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                response = lookupService.getClauseCodeList(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new ClauseCodeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getWorkCenter", method = RequestMethod.PUT)
    public FindFormWorkCenterResponseDTO getWorkCenterList(@RequestBody FindFormWorkCenterRequestDTO req) {
        FindFormWorkCenterResponseDTO response = null;
        //this end-point is being called from tip-work-center-find-form
        try {
            if (req != null && req.validate()) {
                response = lookupService.getWorkCenterList(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormWorkCenterResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getSerialAssign", method = RequestMethod.PUT)
    public FindFormSerialAssignResponseDTO getSerialAssignList(@RequestBody FindFormSerialAssignRequestDTO req) {
        FindFormSerialAssignResponseDTO response = null;
        //this end-point is being called from tip-serial-assign-find-form (keys to screens that are using this find-form are include)
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65", "SNfrmSnConfiguration5", "SNfrmSNInternal5", "SNfrmSnLogEvents5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = lookupService.getSerialAssignList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormSerialAssignResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    @RequestMapping(value = "/find/getRepairOrder", method = RequestMethod.PUT)
    public FindFormRepairOrderResponseDTO getRepairOrderList(@RequestBody FindFormRepairOrderRequestDTO req) {
        FindFormRepairOrderResponseDTO response = null;
        //this end-point is being called from find-form tip-repair-order-find-form
        try {
            if (req != null && req.validate()) {
                response = lookupService.getRepairOrderList(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormRepairOrderResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
 
    @RequestMapping(value = "/find/getNonconformanceList", method = RequestMethod.PUT)
    public FindFormNCResponseDTO getNonconformanceList(@RequestBody FindFormNCRequestDTO req) {
        FindFormNCResponseDTO response = null;
        //this end-point is being called from tip-nonconformance-find-form
        try {
            if (req != null && req.validate()) {
                response = lookupService.getNonconformanceList(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormNCResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getReceiverList", method = RequestMethod.PUT)
    public FindFormReceiverResponseDTO getReceiverList(@RequestBody FindFormReceiverRequestDTO req) {
        FindFormReceiverResponseDTO response = null;
        //this end-point is being called from tip-receiver-find-form
        try {
            if (req != null && req.validate()) {
                response = lookupService.getReceiverList(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormReceiverResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/find/getReceiverListWithPagination", method = RequestMethod.PUT)
    public FindFormReceiverResponseDTO getReceiverListWithPagination(@RequestBody FindFormReceiverRequestDTO req) {
        FindFormReceiverResponseDTO response = null;
        //this end-point is being called from tip-receiver-find-form
        try {
            if (req != null && req.validate()) {
                // Use optimized service method for 3-4x performance improvement
                // Selects only ~35 columns actually needed instead of 115+
                // (21 grid columns + 14 fields used by inventory component)
                // See Bug 2565697 - TCM Inventory Master Performance
                response = lookupService.getReceiverListWithPaginationOptimized(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormReceiverResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getInspectionSkillLevelList", method = RequestMethod.PUT)
    public InspectionSkillLevelResponseDTO getInspectionSkillLevelList(@RequestBody FindFormInspectionSkillLevelRequestDTO req) {
        InspectionSkillLevelResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmTMClassSchedule571", "SFEfrmGOperation828", "GTfrmGtCommCrit477"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = lookupService.getInspectionSkillLevelList(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new InspectionSkillLevelResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getDefectCodesList", method = RequestMethod.PUT)
    public DefectCodeListResponseDTO getDefectCodesList(@RequestBody DefectCodeFindFormRequestDTO req) {
        DefectCodeListResponseDTO response = null;
        //this end-point is being called from tip-defect-code-find-form
        try {
            response = lookupService.getDefectCodesList(req);
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new DefectCodeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getAlternatePart", method = RequestMethod.PUT)
    public FindFormAltItemResponseDTO getAltItem(@RequestBody FindFormAltItemRequestDTO req) {
        FindFormAltItemResponseDTO response = null;
        //this end-point is being called from find-form tip-alternate-part-find-form
        try {
            if (req != null && req.validate()) {
                response = lookupService.getAltItemList(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormAltItemResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getCauseCode", method = RequestMethod.PUT)
    public FindFormCauseCodeResponseDTO getCauseCode(@RequestBody FindFormCauseCodeRequestDTO req) {
        FindFormCauseCodeResponseDTO response = null;
        //this end-point is being called from tip-cause-code-find-form
        try {
            if (req != null && req.validate()) {
                response = lookupService.getCauseCodeList(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormCauseCodeResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    //@RequestMapping(value = "/find/getDefectCode", method = RequestMethod.PUT)
    //public FindFormDefectCodeResponseDTO getDefectCode(@RequestBody FindFormDefectCodeRequestDTO req) {
     //   FindFormDefectCodeResponseDTO response = null;
     //   try {
     //       if (req != null && req.validate()) {
     //           response = lookupService.getDefectCodeList(req);
     //       }
     //   } catch (Exception e) {
     //       logger.error("Exception Occured : " + e.getMessage(), e);
     //       response = new FindFormDefectCodeResponseDTO();
      //      response.setMessage(e.getMessage());
     //       response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
      //  }
      //  return response;
    //}
    
    @RequestMapping(value = "/find/getDefectLocation", method = RequestMethod.PUT)
    public FindFormDefectLocationResponseDTO getDefectLocation(@RequestBody FindFormDefectLocationRequestDTO req) {
        FindFormDefectLocationResponseDTO response = null;
        //this end-point is being called from find-form tip-defect-location-find-form
        try {
            if (req != null && req.validate()) {
                response = lookupService.getDefectLocationList(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormDefectLocationResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getDispositionCode", method = RequestMethod.PUT)
    public FindFormDispositionResponseDTO getDispositionCode(@RequestBody FindFormDispositionCodeRequestDTO req) {
        FindFormDispositionResponseDTO response = null;
        //this end-point is being called from tip-disposition-code-find-form
        try {
            if (req != null && req.validate()) {
                response = lookupService.getDispositionCodeList(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormDispositionResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getModelNumber", method = RequestMethod.PUT)
    public FindFormModelNumberResponseDTO getModelNumber(@RequestBody FindFormModelNumberRequestDTO req) {
        FindFormModelNumberResponseDTO response = null;
        //this end-point is being called from find-form tip-model-number-find-form
        try {
            if (req != null && req.validate()) {
                response = lookupService.getModelNumberList(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormModelNumberResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getSkillLevel", method = RequestMethod.PUT)
    public FindFormSkillLevelResponseDTO getSkillLevel(@RequestBody FindFormSkillLevelRequestDTO req) {
        FindFormSkillLevelResponseDTO response = null;
        //this end-point is being called from tip-skill-level-find-form
        try {
            if (req != null && req.validate()) {
                response = lookupService.getSkillLevelList(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormSkillLevelResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/find/getSkillPersonnel", method = RequestMethod.PUT)
    public FindFormSkillPersonnelResponseDTO getSkillPersonnel(@RequestBody FindFormSkillPersonnelRequestDTO req) {
        FindFormSkillPersonnelResponseDTO response = null;
        //this end-point is being called from find-form tip-skill-personnel-find-form
        try {
            if (req != null && req.validate()) {
                response = lookupService.getSkillPersonnelList(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormSkillPersonnelResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getWarehouse", method = RequestMethod.PUT)
    public FindFormWarehouseResponseDTO getWarehouse(@RequestBody FindFormWarehouseRequestDTO req) {
        FindFormWarehouseResponseDTO response = null;
        //this end-point is being called from find-form tip-warehouse-find-form
        try {
            if (req != null && req.validate()) {
                response = lookupService.getWarehouseList(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormWarehouseResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getIpCommonCriteriaList", method = RequestMethod.PUT)
    public FindFormIpCommonCriteriaResponseDTO getIpCommonCriteriaList(@RequestBody FindFormIpCommonCriteriaRequestDTO req) {
        FindFormIpCommonCriteriaResponseDTO response = null;
        //this end-point is being called from tip-common-criteria-find-form
        try {
            if (req != null && req.validate()) {
                response = lookupService.getIpCommonCriteriaList(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormIpCommonCriteriaResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/find/getAmCommonCriteriaList", method = RequestMethod.PUT)
    public FindFormAmCommonCriteriaResponseDTO getAmCommonCriteriaList(@RequestBody FindFormCommonCriteriaRequestDTO req) {
        FindFormAmCommonCriteriaResponseDTO response = null;
        //this end-point is being called from tip-common-criteria-find-form
        try {
            if (req != null && req.validate()) {
                response = lookupService.getAmCommonCriteriaList(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormAmCommonCriteriaResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/find/queryIpCommonCriteriaList", method = RequestMethod.PUT)
    public FindFormIpCommonCriteriaResponseDTO getIpCommonCriteriaList(@RequestBody QueryIpCommonCriteriaRequestDTO req) {
        FindFormIpCommonCriteriaResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpCommCrit121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = lookupService.queryIpCommonCriteriaList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormIpCommonCriteriaResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/find/dmDocuments", method = RequestMethod.PUT)
    public ListDMDocumentsResponseDTO findDMDocuments(@RequestBody ListDMDocumentsRequestDTO req) {
        ListDMDocumentsResponseDTO response = null;
        //this end-point is being called from find-form tip-dm-document-find-form
        try {
            if (req != null && req.validate()) {
                response = lookupService.findDMDocuments(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new ListDMDocumentsResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping( value = "/find/findOperationList", method = RequestMethod.PUT )
    public FindOperationResponseDTO findOperationList( @RequestBody FindOperationRequestDTO req ) {
        FindOperationResponseDTO response;
        //this end-point is being called from find-form tip-operation-find-form
         try {
            response = lookupService.findOperationList( req );
        } catch ( Exception e ) {
            System.out.println( req.toString() );
            logger.error( e.getMessage(), e );
            response = new FindOperationResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }

        return response;
    }
    
    
    @RequestMapping( value = "/getReceiverTracebility", method = RequestMethod.PUT )
    public GetReceiverTracebilityResponseDTO getReceiverTracebility( @RequestBody GetReceiverTracebilityRequestDTO req ) {
        GetReceiverTracebilityResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChType506", "CHfrmChProcess502", "NCfrmNcType372", "NCfrmNcProcess65"};
         try {
             if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                 response = lookupService.getReceiverTracebility(req);
             }else{
                 throw new IllegalStateException("Unauthorized Access");
             }
        } catch ( Exception e ) {
            System.out.println( req.toString() );
            logger.error( e.getMessage(), e );
            response = new GetReceiverTracebilityResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }

        return response;
    }
    @RequestMapping( value = "/find/findStandardText", method = RequestMethod.PUT )
    public FindStandardTextResponseDTO findStandardText( @RequestBody FindStandardTextRequestDTO req ) {
        FindStandardTextResponseDTO response;
        //this end-point is being called from find-form tip-memo-text-find-form
         try {
            response = lookupService.findStandardText( req );
        } catch ( Exception e ) {
            System.out.println( req.toString() );
            logger.error( e.getMessage(), e );
            response = new FindStandardTextResponseDTO();
            response.setMessage( "Service failed due to unexpected exception." + e.getMessage() );
        }

        return response;
    }
    
    @RequestMapping(value = "/find/getDepartmentNumber", method = RequestMethod.PUT)
    public FindFormDepartmentListResponseDTO getProjectCodesPerModule(@RequestBody FindFormDepartmentListRequestDTO req) {
        FindFormDepartmentListResponseDTO response = null;
        //this end-point is being called from tip-department-find-form
        try {
            if (req != null && req.validate()) {
                response = lookupService.getDepartmentNumber(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormDepartmentListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/find/manufacturer", method = RequestMethod.PUT)
    public @ResponseBody FindManufacturerResponseDTO findManufacturers(@RequestBody FindFormManufacturerRequestDTO req) throws Exception{
        FindManufacturerResponseDTO response = null;
        //this end-point is being called from tip-manufacturer-find-form
        try {
            if (req != null && req.validate()) {
                response = lookupService.findManufacturer(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new FindManufacturerResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/find/countryCode", method = RequestMethod.PUT)
    public @ResponseBody FindFormCountryCodeListResponseDTO fineCountryCodes(@RequestBody FindFormCountryCodeListRequestDTO req) throws Exception{
        FindFormCountryCodeListResponseDTO response = null;
        //this end-point is being called from find-form tip-country-code-find-form
        try {
            response = lookupService.getCountryCodeList(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new FindFormCountryCodeListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getTaskCodeList", method = RequestMethod.PUT)
    public FindFormTaskCodeListResponseDTO getTaskCodeList(@RequestBody FindFormTaskCodeListRequestDTO req) {
        FindFormTaskCodeListResponseDTO response = null;
        //this end-point is being called from find-form tip-nc-task-code-find-form
        try {
            if (req != null && req.validate()) {
                response = lookupService.getTaskCodeList(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new FindFormTaskCodeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/find/securityGroup", method = RequestMethod.PUT)
    public SecurityGroupFindFormResponseDTO fineSecurityGropus(@RequestBody SecurityGroupFindFormRequestDTO request) {
        SecurityGroupFindFormResponseDTO response = null;
        //this end-point is being called from find-form tip-security-group-find-form
        try {
            response = lookupService.getSecurityGroups(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SecurityGroupFindFormResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/find/personnelTitle", method = RequestMethod.PUT)
    public PersonnelTitleFindFormResponseDTO findPersonnelTitles(@RequestBody PersonnelTitleFindFormRequestDTO request) {
        PersonnelTitleFindFormResponseDTO response = null;
        //this end-point is being called from find-form tip-personnel-title-find-form
        try{
            response = lookupService.getPersonnelTitles(request);
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new PersonnelTitleFindFormResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/find/workShift", method = RequestMethod.PUT)
    public WorkShiftFindFormResponseDTO fineSecurityGropus(@RequestBody WorkShiftFindFormRequestDTO request) {
        WorkShiftFindFormResponseDTO response = null;
        //this end-point is being called from find-form tip-work-shift-find-form
        try {
            response = lookupService.getWorkShifts(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new WorkShiftFindFormResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/find/recordLock", method = RequestMethod.PUT)
    public RecordLockFindFormResponseDTO findRecordLocks(@RequestBody RecordLockFindFormRequestDTO request) {
        RecordLockFindFormResponseDTO response = null;
        //this end-point is being called from find-form tip-record-lock-find-form
        try {
            response = lookupService.getRecordLocks(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RecordLockFindFormResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/find/subscriptionIdent", method = RequestMethod.PUT)
    public SubscriptionIdentFindFormResponseDTO findSubscriptionIdents(@RequestBody SubscriptionIdentFindFormRequestDTO request) {
        SubscriptionIdentFindFormResponseDTO response = null;
        //this end-point is being called from find-form tip-subscription-identifier-find-form
        try {
            response = lookupService.getSubscriptionIdents(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SubscriptionIdentFindFormResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }   
    
    @RequestMapping(value = "/getAutoLevelsList", method = RequestMethod.PUT)
    public GetGAutoLevelListResponseDTO getGAutoLevelsList() {
        GetGAutoLevelListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIPCurrAutoLevel121", "RIfrmRiMaster70"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = commonCodeMaintenanceService.getGAutoLevelsList();
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetGAutoLevelListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/find/sourceCode", method = RequestMethod.PUT)
    public SourceCodeFindFormResponseDTO findSourceCode(@RequestBody SourceCodeFindFormRequestDTO request) {
        SourceCodeFindFormResponseDTO response = null;
        //this end-point is being called from find-form tip-source-code-find-form
        try {
            if (request != null && request.validate()) {
                response = lookupService.getSourceCodes(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SourceCodeFindFormResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/find/complaintCodeList", method = RequestMethod.PUT)
    public ComplaintCodeFindFormResponseDTO findSubscriptionIdents(@RequestBody ComplaintCodeFindFormRequestDTO request) {
        ComplaintCodeFindFormResponseDTO response = null;
        //this end-point is being called form find-form tip-complaint-code-find-form
        try {
            if (request != null && request.validate()) {
                response = lookupService.getComplaintCodeList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ComplaintCodeFindFormResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/find/getComplaintList", method = RequestMethod.PUT)
    public ComplaintFindFormResponseDTO getComplaintList(@RequestBody ComplaintFindFormRequestDTO request) {
        ComplaintFindFormResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        //this end-point is being called from tip-complaint-find-form
        String[] menuAccessMapValues = {"CAfrmCaProcess1","CMfrmCmProcess1130", "CHfrmChEscalation508", "CHfrmChVoid508", "CAfrmCaType416"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = lookupService.getComplaintList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ComplaintFindFormResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getTmCourseTemplateList", method = RequestMethod.PUT)
    public TmCourseTemplateListResponseDTO getTmCourseTemplateListForFindForm(@RequestBody TmCourseTemplateListRequestDTO request) {
        TmCourseTemplateListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TMfrmTMClassSchedule571", "TMfrmGInspSkillLevel571"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = lookupService.getTmCourseTemplateListForFindForm(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TmCourseTemplateListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getDmNumberList", method = RequestMethod.PUT)
    public FindFormDmNumberResponseDTO getDmNumberList(@RequestBody FindFormDmNumberRequestDTO request) {
        FindFormDmNumberResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        //this end-point is being called from tip-dm-number-find-form
        try {
            if (request != null && request.validate()) {
                response = lookupService.getDmNumberList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new FindFormDmNumberResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getDmTypeList", method = RequestMethod.PUT)
    public FindFormDmTypeResponseDTO getDmTypeList(@RequestBody FindFormDmTypeRequestDTO request) {
        FindFormDmTypeResponseDTO response = null;
        //this end-point is being called form find-form tip-dm-type-find-form
        try {
            if (request != null && request.validate()) {
                response = lookupService.getDmTypeList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new FindFormDmTypeResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getPersonnelIdList", method = RequestMethod.PUT)
    public PersonnelIdFindFormResponseListDTO getPersonnelIdListData(@RequestBody PersonnelIdFindFormRequestDTO request) {
        PersonnelIdFindFormResponseListDTO response = null;
        //this end-point is being called from tip-personnel-id-find-form
        try {
//            if (request != null && request.validate()) {
                response = lookupService.getPersonnelIdListData(request);
//            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new PersonnelIdFindFormResponseListDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/validate/personnelId", method = RequestMethod.PUT)
    public PersonnelIdRecordResponseDTO validatePersonnelId(@RequestBody PersonnelIdFindFormRequestDTO request) {
        PersonnelIdRecordResponseDTO response = null;
        //this end-point is being called from loginId component
        try {
//            if (request != null && request.validate()) {
                response = validationService.validatePersonnelId(request);
//            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new PersonnelIdRecordResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getAuditListForFindForm", method = RequestMethod.PUT)
    public AuditFindFormResponseDTO getAuditListForFindForm(@RequestBody AuditFindFormRequestDTO request) {
        AuditFindFormResponseDTO response = null;
        //this end-point is being called from tip-audit-find-form
        try {
            if (request != null && request.validate()) {
                response = lookupService.getAuditListForFindForm(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new AuditFindFormResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getAssetNumberList", method = RequestMethod.PUT)
    public FindFormAssetNumberResponseDTO getAssetNumberListForFindForm(@RequestBody FindFormAssetNumberRequestDTO request) {
        FindFormAssetNumberResponseDTO response = null;
        //this end-point is being called from tip-asset-number-find-form
        try {
            if (request != null && request.validate()) {
                response = lookupService.findAssetNumberList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new FindFormAssetNumberResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/find/getWorkOrderOperationStepsListFindForm", method = RequestMethod.PUT)
    public GetGWorkOrderOperationStepsListResponseDTO getWorkOrderOperationStepsListFindForm(@RequestBody GetGWorkOrderOperationStepsListRequestDTO request) {
        GetGWorkOrderOperationStepsListResponseDTO response = null;
        //this end-point is being called from tip-work-order-operation-steps-find-form
        try {
            if (request != null && request.validate()) {
                response = lookupService.getWorkOrderOperationStepsListFindForm(request);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new GetGWorkOrderOperationStepsListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/find/findSurveyApprovalList", method = RequestMethod.PUT)
    public FindFormSurveyApprovalListResponseDTO findSurveyApprovalList(@RequestBody FindFormSurveyApprovalListRequestDTO request) {
        FindFormSurveyApprovalListResponseDTO response = null;
        //this end-point is bieng called from tip-survey-approval-find-form'
        try {
            if (request != null && request.validate()) {
                response = lookupService.findSurveyApprovalList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new FindFormSurveyApprovalListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/find/dataSegment", method = RequestMethod.PUT)
    public @ResponseBody FindCustomElementsResponseDTO findDataSegment(@RequestBody FindCustomElementsRequestDTO request){
        FindCustomElementsResponseDTO response = new FindCustomElementsResponseDTO();

        try {
            if (request != null && request.validate()) {
                response = customDataCaptureService.findCutomElements(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new FindCustomElementsResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/find/getIpTypeList", method = RequestMethod.PUT)
    public InspectTypeListResponseDTO getIpTypeList(@RequestBody FindFormIpTypeRequestDTO request) {
        InspectTypeListResponseDTO response = new InspectTypeListResponseDTO();
        try {
            if (request != null && request.validate()) {
                response = lookupService.getIpTypeList(request);
            }
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
            response.setMessage(ex.getMessage());
        }
        return response;
    }
}
