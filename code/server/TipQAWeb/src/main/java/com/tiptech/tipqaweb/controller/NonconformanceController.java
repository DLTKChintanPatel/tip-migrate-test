// LINT_TAG D6D7B9B472B132AC18D9EFD6CFEE4B39104C6DA92A2C3B2DA52D2AC52BCBAEEB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.aspect.LoggableProcessScreen;
import com.tiptech.tipqadatamodel.domain.NcCostPopup;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetNcMultipleReceiverResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetReceiverTracebilityRequestDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.dto.NCDailyActivityLogRequestDTO;
import com.tiptech.tipqadatamodel.dto.NCToCHRelationRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcAgingRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcCaCoLetterRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcCaCoLetterResponseDTO;
import com.tiptech.tipqadatamodel.dto.NcClsLetterRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcClsLetterResponseDTO;
import com.tiptech.tipqadatamodel.dto.NcCostPopupRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcCostPopupResponseDTO;
import com.tiptech.tipqadatamodel.dto.NcHistoryReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcListingReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcParetoRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcPopup75ResponseDTO;
import com.tiptech.tipqadatamodel.dto.NcProcessReportTypeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.NcProcessReportTypeRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcProcessReportTypeResponseDTO;
import com.tiptech.tipqadatamodel.dto.NcReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcReverseResponseDTO;
import com.tiptech.tipqadatamodel.dto.NcSerialCreateDTO;
import com.tiptech.tipqadatamodel.dto.NcSerialCreateListResponseDTO;
import com.tiptech.tipqadatamodel.dto.NcSerialListRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcSerialListResponseDTO;
import com.tiptech.tipqadatamodel.dto.NcToCaReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcTraceableHistoryRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcTraceableHistoryResponseDTO;
import com.tiptech.tipqadatamodel.dto.NcVoidDTO;
import com.tiptech.tipqadatamodel.dto.NcWorkflowHoldStatusRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcWorkflowHoldStatusResponseDTO;
import com.tiptech.tipqadatamodel.dto.NonconformListRequestDTO;
import com.tiptech.tipqadatamodel.dto.PortalNonconformanceResponseDTO;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveMultipleReceiverForNcRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveReceiverTracebilityForNcRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderSpecificRouterRequestDTO;
import com.tiptech.tipqadatamodel.dto.ncPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqadatamodel.dto.validationAssignToDataResponseDTO;
import com.tiptech.tipqadatamodel.dto.NonconformListByWorkorderRequestDTO;
import com.tiptech.tipqadatamodel.dto.NonconformListByWorkorderResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.ApprovalGroupRequestDTO;
import com.tiptech.tipqaservices.dto.ApprovalGroupResponseDTO;
import com.tiptech.tipqaservices.dto.BaseNonconformanceDTO;
import com.tiptech.tipqaservices.dto.CauseCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.CheckModifyDTO;
import com.tiptech.tipqaservices.dto.CreateMultiNcDTO;
import com.tiptech.tipqaservices.dto.DefectCodeResponseDTO;
import com.tiptech.tipqaservices.dto.DefectLocationResponseDTO;
import com.tiptech.tipqaservices.dto.DispositionCodeResponseDTO;
import com.tiptech.tipqaservices.dto.FindFormDispositionResponseDTO;
import com.tiptech.tipqaservices.dto.GDefectCodeFromProcessCodeAndDefLocRequestDTO;
import com.tiptech.tipqaservices.dto.GDefectCodesListDTO;
import com.tiptech.tipqaservices.dto.GDllFormsRequestDTO;
import com.tiptech.tipqaservices.dto.GDllFormsResponseDTO;
import com.tiptech.tipqaservices.dto.GetTotalNcQtyForLinkedNCRequestDTO;
import com.tiptech.tipqaservices.dto.GetTotalNcQtyForLinkedNCResponseDTO;
import com.tiptech.tipqaservices.dto.NCApprovalCommentsRequestDTO;
import com.tiptech.tipqaservices.dto.NCApprovalCommentsResponseDTO;
import com.tiptech.tipqaservices.dto.NcActionHistoryRequestDTO;
import com.tiptech.tipqaservices.dto.NcActionHistoryResponseDTO;
import com.tiptech.tipqaservices.dto.NcApprovalsListRequestDTO;
import com.tiptech.tipqaservices.dto.NcApprovalsListResponseDTO;
import com.tiptech.tipqaservices.dto.NcAssocWorkOrdersListRequestDTO;
import com.tiptech.tipqaservices.dto.NcAssocWorkOrdersListResponseDTO;
import com.tiptech.tipqaservices.dto.NcBaseDTO;
import com.tiptech.tipqaservices.dto.NcCreateAndUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.NcDfctCSVGenerateRequestDTO;
import com.tiptech.tipqaservices.dto.NcHoldOrReleaseRequestDTO;
import com.tiptech.tipqaservices.dto.NcKeyDataGetRequestDTO;
import com.tiptech.tipqaservices.dto.NcKeyDataGetResponseDTO;
import com.tiptech.tipqaservices.dto.NcKeyDataUpdateListRequestDTO;
import com.tiptech.tipqaservices.dto.NcLetterAndLineRequestDTO;
import com.tiptech.tipqaservices.dto.NcLetterRequestDTO;
import com.tiptech.tipqaservices.dto.NcMultipleNcsnRequestDTO;
import com.tiptech.tipqaservices.dto.NcPopup75DetailDataSaveRequestDTO;
import com.tiptech.tipqaservices.dto.NcPopup75DetailDataSaveResponseDTO;
import com.tiptech.tipqaservices.dto.NcProcessToNextStatusRequestDTO;
import com.tiptech.tipqaservices.dto.NcProcessToNextStatusResponseDTO;
import com.tiptech.tipqaservices.dto.NcReverseRequestDTO;
import com.tiptech.tipqaservices.dto.NcSerialClsListDTO;
import com.tiptech.tipqaservices.dto.NcSerialCreateListDTO;
import com.tiptech.tipqaservices.dto.NcSerialDispListDTO;
import com.tiptech.tipqaservices.dto.NcSerialMasterListResponseDTO;
import com.tiptech.tipqaservices.dto.NcSortApprovalRequestDTO;
import com.tiptech.tipqaservices.dto.NcTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.NcTypeObjectResponseDTO;
import com.tiptech.tipqaservices.dto.NcTypeRecResponseDTO;
import com.tiptech.tipqaservices.dto.NcTypeRequestDTO;
import com.tiptech.tipqaservices.dto.NcTypeResponseDTO;
import com.tiptech.tipqaservices.dto.NcTypeSaveRequestDTO;
import com.tiptech.tipqaservices.dto.NcTypesForReportResponseDTO;
import com.tiptech.tipqaservices.dto.NclineCListDTO;
import com.tiptech.tipqaservices.dto.NclineClsListDTO;
import com.tiptech.tipqaservices.dto.NclineDListDTO;
import com.tiptech.tipqaservices.dto.NclineListDTO;
import com.tiptech.tipqaservices.dto.NonconformListResponseDTO;
import com.tiptech.tipqaservices.dto.NonconformSplitLetterRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformSplitLetterResponseDTO;
import com.tiptech.tipqaservices.dto.NonconformSplitTraceRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformSplitTraceResponseDTO;
import com.tiptech.tipqaservices.dto.NonconformanceCleanupRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformanceDTO;
import com.tiptech.tipqaservices.dto.NonconformanceGetRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformanceLinkedCreateRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformanceLinkedMultipleCreateRequestDTO;
import com.tiptech.tipqaservices.dto.PartNumberValidationResponseDTO;
import com.tiptech.tipqaservices.dto.ReassignNcRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignNcResponseDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.dto.SimpleCodeRequestDTO;
import com.tiptech.tipqaservices.dto.StandardClosureRequestDTO;
import com.tiptech.tipqaservices.dto.StandardClosureResponseDTO;
import com.tiptech.tipqaservices.dto.UpdateTraceSplitRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateTraceableQtyRequestDTO;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.dto.ValidatePartNumberRequestDTO;
import com.tiptech.tipqaservices.dto.ValidatePartNumberResponseDTO;
import com.tiptech.tipqaservices.dto.ValidatePartRequestDTO;
import com.tiptech.tipqaservices.dto.ValidateSerialAllotmentResponseDTO;
import com.tiptech.tipqaservices.service.NcPopupService;
import com.tiptech.tipqaservices.service.NcTypeService;
import com.tiptech.tipqaservices.service.NonconformSplitService;
import com.tiptech.tipqaservices.service.NonconformanceReportService;
import com.tiptech.tipqaservices.service.NonconformanceService;
import com.tiptech.tipqaservices.service.RecordLockingService;
import com.tiptech.tipqaservices.service.StandardClosureService;
import com.tiptech.tipqaservices.service.UserService;
import com.tiptech.tipqaservices.service.ValidationService;
import com.tiptech.tipqaweb.service.PushNotificationService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import javax.servlet.ServletContext;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpSession;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController(value = "NonconformanceController")
public class NonconformanceController {

    final static Logger logger = LogManager.getLogger(NonconformanceController.class);

    @Autowired
    private NcTypeService ncTypeService;
    
    @Autowired
    private NonconformanceService nonconformanceService;

    @Autowired
    private NonconformanceReportService nonconformanceReportService;

    @Autowired
    private NonconformSplitService nonconformSplitService;

    @Autowired
    private RecordLockingService recordLockingService;

    @Autowired
    private UserService userService;

    @Autowired
    private StandardClosureService standardClosureService;

    @Autowired
    private ServletContext context;

    @Autowired
    private ValidationService validationService;
    
    @Autowired
    private NcPopupService ncPopupService;

    @Autowired
    private PushNotificationService pushNotificationService;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "/Nonconformances/CreateFromLinked", method = RequestMethod.PUT)
    public @ResponseBody
    NonconformanceDTO createNonconformanceFromLinked(@RequestBody NonconformanceLinkedCreateRequestDTO aRequest) {
        NonconformanceDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = nonconformanceService.createNcFromOtherModule(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NonconformanceDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/Nonconformances/Create", method = RequestMethod.PUT)
    public @ResponseBody NonconformanceDTO createNonconformance(@RequestBody NonconformanceDTO aRequest) {
        NonconformanceDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = nonconformanceService.createNonconformance(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NonconformanceDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "nc/multicreate", method = RequestMethod.PUT)
    public @ResponseBody CreateMultiNcDTO createMultiNonconform(@RequestBody CreateMultiNcDTO aRequest) {
        CreateMultiNcDTO response = null;
        try {
            if (aRequest != null) {
                response = nonconformanceService.createMultiNonconform(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CreateMultiNcDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/Nonconformances/Update", method = RequestMethod.PUT)
    public @ResponseBody
    NonconformanceDTO updateNonconformance(@RequestBody NonconformanceDTO aRequest) {
        NonconformanceDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = nonconformanceService.updateNonconformance(aRequest, null);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NonconformanceDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/nc/getKeyData", method = RequestMethod.PUT)
    public @ResponseBody
    NcKeyDataGetResponseDTO getNcKeyData(@RequestBody NcKeyDataGetRequestDTO req) {
        NcKeyDataGetResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.getNcKeyData(req);
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new NcKeyDataGetResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/nc/getNcSerialList", method = RequestMethod.PUT)
    public @ResponseBody
    NcSerialListResponseDTO getNcSerialList(@RequestBody NcSerialListRequestDTO req) {
        NcSerialListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.getNcSerialList(req);
            }
        } catch(Exception ex) {
            logger.error(ex.getMessage(), ex);
            response = new NcSerialListResponseDTO();
            response.setMessage(ex.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/nc/updateKeyData", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO updateNcKeyData(@RequestBody NcKeyDataUpdateListRequestDTO req) {
        BaseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.updateNcKeyData(req);
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/Nonconformances/cleanup", method = RequestMethod.PUT)
    public @ResponseBody
    NonconformanceDTO cleanup(@RequestBody NonconformanceDTO aRequest, HttpServletRequest request) {
        NonconformanceDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
                userLoginRequestDTO.setLoginId(aRequest.getLoginId());
                userLoginRequestDTO.setBusinessUnit(aRequest.getBusinessUnit());
                userService.logout(userLoginRequestDTO, request.getRemoteHost(), context.getRealPath(""), EnumTypes.APPLICATION_ID.SFS.toString(), false, request.getSession().getId());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NonconformanceDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        try {
            if (aRequest != null && aRequest.validate()) {
                response = nonconformanceService.updateNonconformance(aRequest, null);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NonconformanceDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        try {
            if (aRequest != null && aRequest.validate()) {
                recordLockingService.unLockRecord(aRequest.getNcsn(), "NC", aRequest.getLoginId(), aRequest.getBusinessUnit());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NonconformanceDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/Nonconformances/unlockLogout", method = RequestMethod.PUT)
    public @ResponseBody
    NonconformanceDTO unlockLogout(@RequestBody NonconformanceDTO aRequest, HttpServletRequest request) {
        NonconformanceDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
                userLoginRequestDTO.setLoginId(aRequest.getLoginId());
                userLoginRequestDTO.setBusinessUnit(aRequest.getBusinessUnit());

                userService.logout(userLoginRequestDTO, request.getRemoteHost(), context.getRealPath(""), EnumTypes.APPLICATION_ID.SFS.toString(), false, request.getSession().getId());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NonconformanceDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        try {
            if (aRequest != null && aRequest.validate()) {
                recordLockingService.unLockRecord(aRequest.getNcsn(), "NC", aRequest.getLoginId(), aRequest.getBusinessUnit());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NonconformanceDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/Nonconformances/Get", method = RequestMethod.PUT)
    public @ResponseBody
    NonconformanceDTO getNonconformance(@RequestBody NonconformanceGetRequestDTO aRequest) {
        NonconformanceDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = nonconformanceService.getNonconformance(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NonconformanceDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/Nonconformances/Lock", method = RequestMethod.PUT)
    public @ResponseBody
    RecordLockingResponseDTO lockNonconformance(@RequestBody NonconformanceGetRequestDTO aRequest) {
        RecordLockingResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = recordLockingService.lockRecord(aRequest.getNcsn(), "NC", aRequest.getLoginId(), aRequest.getBusinessUnit(), false);
                if(response.isSuccess()) {        
                    pushNotificationService.publish("NC"+aRequest.getNcsn()+aRequest.getBusinessUnit(), response.getLockStatus());
            }
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RecordLockingResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/Nonconformances/Unlock", method = RequestMethod.PUT)
    public @ResponseBody
    RecordLockingResponseDTO unlockNonconformance(@RequestBody NonconformanceGetRequestDTO aRequest) {
        RecordLockingResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = recordLockingService.unLockRecord(aRequest.getNcsn(), "NC", aRequest.getLoginId(), aRequest.getBusinessUnit());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RecordLockingResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    // rjw 4/30/18 - Unused? NC is using the processToNextNcState method
    @RequestMapping(value = "/Nonconformances/ProcessToNextStatus", method = RequestMethod.PUT)
    public @ResponseBody
    NonconformanceDTO processToNextStatus(@RequestBody NonconformanceDTO aRequest) {
        NonconformanceDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = nonconformanceService.processToNextStatus(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NonconformanceDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/Nonconformances/getNcType", method = RequestMethod.PUT)
    public @ResponseBody
    NcTypeRecResponseDTO getNcType(@RequestBody NcTypeRequestDTO aRequest) {
        NcTypeRecResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = nonconformanceService.getNcType(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NcTypeRecResponseDTO();
            response.setMessage("Service failed due to unexpected exception: " + e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/maint/getNcTypeListForBU", method = RequestMethod.PUT)
    public @ResponseBody NcTypeListResponseDTO getNcTypeList(@RequestBody NcTypeRequestDTO request) {
        NcTypeListResponseDTO response = new NcTypeListResponseDTO();
        try {
                response = nonconformanceService.getNcTypeListForBU(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NcTypeListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/maint/getNcTypeLastHist", method = RequestMethod.PUT)
    public @ResponseBody NcTypeObjectResponseDTO getNcTypeLastHist(@RequestBody NcTypeRequestDTO request) {
        NcTypeObjectResponseDTO response = new NcTypeObjectResponseDTO();
        try {
            response = nonconformanceService.getLastNcTypeHist(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NcTypeObjectResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/saveOrUpdateNcType", method= RequestMethod.PUT)
    public @ResponseBody NcTypeObjectResponseDTO saveOrUpdateNcType(@RequestBody NcTypeSaveRequestDTO request){
        NcTypeObjectResponseDTO response = new NcTypeObjectResponseDTO();
        try{
            response = nonconformanceService.saveOrUpdateNcType(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NcTypeObjectResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/deleteNcType", method= RequestMethod.PUT)
    public @ResponseBody BaseDTO deleteNcType(@RequestBody NcTypeRequestDTO request){
        BaseDTO response = new BaseDTO();
        try{
            response = ncTypeService.deleteNcTypeRecord(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/Nonconformances/DefectCodes", method = RequestMethod.PUT)
    public @ResponseBody
    List<DefectCodeResponseDTO> getDefectCodes(@RequestBody SimpleCodeRequestDTO aRequest) {
        List<DefectCodeResponseDTO> response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = nonconformanceService.getNcDefectCodes(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.add(new DefectCodeResponseDTO());
            response.get(0).setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/Nonconformances/DispositionCodes", method = RequestMethod.PUT)
    public @ResponseBody
    List<DispositionCodeResponseDTO> getDispositionCodes(@RequestBody SimpleCodeRequestDTO aRequest) {
        List<DispositionCodeResponseDTO> response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = nonconformanceService.getNcDispositionCodes(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.add(new DispositionCodeResponseDTO());
            response.get(0).setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/Nonconformances/DefectLocations", method = RequestMethod.PUT)
    public @ResponseBody
    List<DefectLocationResponseDTO> getDefectLocations(@RequestBody SimpleCodeRequestDTO aRequest) {
        List<DefectLocationResponseDTO> response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = nonconformanceService.getNcDefectLocations(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ArrayList();
            response.add(new DefectLocationResponseDTO());
            response.get(0).setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/PortalNonconformances", method = RequestMethod.PUT)
    public @ResponseBody
    List<PortalNonconformanceResponseDTO> getPortalNonconformances(@RequestBody PortalRequestDTO req) {
        List<PortalNonconformanceResponseDTO> response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.getPortalNonconformances(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ArrayList();
            response.add(new PortalNonconformanceResponseDTO());
            response.get(0).setMessage(e.getMessage());
            //response.get(0).setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    //mwi 6/6/2016 #31965
    @RequestMapping(value = "/reverseNonconformance", method = RequestMethod.PUT)
    public @ResponseBody
    boolean reverseNonconformance(@RequestBody NonconformanceGetRequestDTO params) {
        boolean response = false;
        try {
            if (params != null && params.validate()) {
                response = nonconformanceService.reverseNonconformance(params);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
        }
        return response;
    }

    //mwi 6/6/2016 #31965
    @RequestMapping(value = "/appendToNonconformance", method = RequestMethod.PUT)
    public @ResponseBody
    boolean appendToNonconformance(@RequestBody NonconformanceLinkedCreateRequestDTO params) {
        boolean response = false;
        try {
            if (params != null && params.validate()) {
                response = nonconformanceService.appendToNonconformance(params);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
        }
        return response;
    }

    @RequestMapping(value = "/Nonconformances/getAvailableNcTypes", method = RequestMethod.PUT)
    public @ResponseBody
    List<NcTypeResponseDTO> getAvailableNcTypes(@RequestBody NcTypeRequestDTO request) {
        List<NcTypeResponseDTO> response = null;
        try {
            if (request != null && request.validate()) {
                response = nonconformanceService.getAvailableNcTypes(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ArrayList();
            response.add(new NcTypeResponseDTO());
            response.get(0).setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/createOrUpdate", method = RequestMethod.PUT)
    public @ResponseBody
    NcCreateAndUpdateRequestDTO createOrUpdateNc(@RequestBody NcCreateAndUpdateRequestDTO req) {
        NcCreateAndUpdateRequestDTO response = null;

        // Implementation is in exploded view, unsure if this can/should be condensed or not before further implementation.
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        try {
            if (req != null && req.validate() && menuAccessMap != null) {
                // Unsure if this is the correct Menu Access Item key to use, am unable to view request and response objects for some reason in Chrome in TipWeb branch.
                /**
                 * TODO : Noah - Please review the comment above and address. We have to be sure of the menu access item key.
                 */
                if (StringHelper.doesUserHaveAccess(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS,
                        menuAccessMap.containsKey("NCfrmNcProcess65") ? menuAccessMap.get("NCfrmNcProcess65").getAccessType() : null)) {
                    response = nonconformanceService.createOrUpdateNc(req, false);
                }

            }
        } catch (Exception e) {
            response = new NcCreateAndUpdateRequestDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/nc/holdOrRelease", method = RequestMethod.PUT)
    public @ResponseBody
    NcHoldOrReleaseRequestDTO holdOrReleaseNc(@RequestBody NcHoldOrReleaseRequestDTO req) {
        NcHoldOrReleaseRequestDTO response = null;
        try {
            if (req.getNcHoldRel() != null) {
                response = nonconformanceService.holdOrReleaseNc(req);
            }
        } catch (Exception e) {
            response = new NcHoldOrReleaseRequestDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/reverse", method = RequestMethod.PUT)
    public @ResponseBody
    NcReverseResponseDTO reverseNc(@RequestBody NcReverseRequestDTO req) {
        NcReverseResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                RecordLockingResponseDTO lockRes = recordLockingService.lockRecord(req.getNcsn(), "NC", req.getLoginId(), req.getBusinessUnit(), false);
                if (lockRes.isSuccess() ) {
                    pushNotificationService.publish("NC"+req.getNcsn()+req.getBusinessUnit(), lockRes.getLockStatus());
                } else {
                    response = new NcReverseResponseDTO();
                    response.setMessage("UNABLE_TO_GET_LOCK");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return response;
                }

                response = nonconformanceService.reverseNc(req);

                lockRes = recordLockingService.unLockRecord(req.getNcsn(), "NC", req.getLoginId(), req.getBusinessUnit());
            }
        } catch (Exception e) {
            response = new NcReverseResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/nc/validateNcRcvrWoPn", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO validateNcRcvrWoPn(@RequestBody NcCreateAndUpdateRequestDTO req) {
        BaseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.validateNcRcvrWoPn(req);
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }   

    @RequestMapping(value = "/nc/validateNcWorkFlow", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO validateNcWorkFlow(@RequestBody BaseNonconformanceDTO req) {
        BaseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.validateNcWorkFlow(req);
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;        
    }
    
    @RequestMapping(value = "/nc/checkModifyNcline", method = RequestMethod.PUT)
    public @ResponseBody
    CheckModifyDTO checkModifyNcline(@RequestBody NcLetterRequestDTO aRequest) {
        CheckModifyDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = nonconformanceService.checkModifyNcline(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CheckModifyDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    
    @RequestMapping(value = "/nc/checkModifyNclineC", method = RequestMethod.PUT)
    public @ResponseBody
    CheckModifyDTO checkModifyNclineC(@RequestBody NcLetterRequestDTO aRequest) {
        CheckModifyDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = nonconformanceService.checkModifyNclineC(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CheckModifyDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/checkModifyNclineD", method = RequestMethod.PUT)
    public @ResponseBody
    CheckModifyDTO checkModifyNclineD(@RequestBody NcLetterAndLineRequestDTO aRequest) {
        CheckModifyDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = nonconformanceService.checkModifyNclineD(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CheckModifyDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @LoggableProcessScreen
    @RequestMapping(value = "/nc/get", method = RequestMethod.PUT)
    public @ResponseBody
    NonconformanceDTO getNcRecord(@RequestBody NonconformanceGetRequestDTO aRequest) {
        NonconformanceDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = nonconformanceService.getNcRecord(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NonconformanceDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/getNcTypes", method = RequestMethod.PUT)
    public @ResponseBody
    NcTypeListResponseDTO getNcsTypes(@RequestBody NcTypeRequestDTO req) {
        NcTypeListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.getNcTypesToCreate(req);
            }
        } catch (Exception e) {
            response = new NcTypeListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/nc/getNcTypeListForChildrenAndParentBU", method = RequestMethod.PUT)
    public @ResponseBody
    NcTypeListResponseDTO getNcTypeListForChildrenAndParentBU(@RequestBody NcTypeRequestDTO req) {
        NcTypeListResponseDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = nonconformanceService.getNcTypeListForChildrenAndParentBU(req);
            }
        } catch (Exception e) {
            response = new NcTypeListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/nc/getNcSerialMasterList", method = RequestMethod.PUT)
    public @ResponseBody
    NcSerialMasterListResponseDTO getNcSerialMasterList(@RequestBody NcBaseDTO req) {
        NcSerialMasterListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.getNcSerialMasterList(req);
            }
        } catch (Exception e) {
            response = new NcSerialMasterListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/nc/saveDiscrepancy", method = RequestMethod.PUT)
    public @ResponseBody
    NclineListDTO saveDescripancyForNc(@RequestBody NclineListDTO req) {
        NclineListDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.saveDiscrepancyForNc(req);
            }
        } catch (Exception e) {
            response = new NclineListDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/getCauseCodesForNcType", method = RequestMethod.PUT)
    public @ResponseBody CauseCodeListResponseDTO getCauseCodesForNcType(@RequestBody SimpleCodeRequestDTO aRequest) {
        CauseCodeListResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = nonconformanceService.getCauseCodeByNcType(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CauseCodeListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/nc/getDispositionCodesForNcType", method = RequestMethod.PUT)
    public @ResponseBody FindFormDispositionResponseDTO getDispositionCodesForNcType(@RequestBody SimpleCodeRequestDTO aRequest) {
        FindFormDispositionResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = nonconformanceService.getDispositionCodeByNcType(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/getDefectCodes", method = RequestMethod.PUT)
    public @ResponseBody
    GDefectCodesListDTO getDefectCodesNc(@RequestBody SimpleCodeRequestDTO req) {
        GDefectCodesListDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.getDefectCodesNc(req);
            }
        } catch (Exception e) {
            response = new GDefectCodesListDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/getDefectCodesFromProcessCode", method = RequestMethod.PUT)
    public @ResponseBody
    GDefectCodesListDTO getDefectCodesFromProcessCode(@RequestBody GDefectCodeFromProcessCodeAndDefLocRequestDTO req) {
        GDefectCodesListDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.getDefectCodesBasedOnProcCodeForNc(req);
            }
        } catch (Exception e) {
            response = new GDefectCodesListDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/getDefectCodeBasedOnFactoryForNc", method = RequestMethod.PUT)
    public @ResponseBody
    GDefectCodesListDTO getDefectCodeBasedOnFactoryForNc(@RequestBody GDefectCodeFromProcessCodeAndDefLocRequestDTO req) {
        GDefectCodesListDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = nonconformanceService.getDefectCodeBasedOnFactoryForNc(req);
            }
        } catch (Exception e) {
            response = new GDefectCodesListDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/nc/getDefectCodeBasedOnDefLocationForNc", method = RequestMethod.PUT)
    public @ResponseBody
    GDefectCodesListDTO getDefectCodeBasedOnDefLocationForNc(@RequestBody GDefectCodeFromProcessCodeAndDefLocRequestDTO req) {
        GDefectCodesListDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.getDefectCodeBasedOnDefLocationForNc(req);
            }
        } catch (Exception e) {
            response = new GDefectCodesListDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/validatePn", method = RequestMethod.PUT)
    public @ResponseBody
    ValidatePartNumberResponseDTO validatePn(@RequestBody ValidatePartNumberRequestDTO req) {
        ValidatePartNumberResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.validatePartNumber(req);
            }
        } catch (Exception e) {
            response = new ValidatePartNumberResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/nc/saveNcSerialCreate", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO saveNcSerialCreate(@RequestBody NcSerialCreateListDTO req) {
        BaseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.saveNcSerialCreatePerLetterPerTracebility(req);
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/nc/saveNcSerialDisp", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO saveNcSerialDisp(@RequestBody NcSerialDispListDTO req) {
        BaseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.saveNcSerialDispPerLetterPerTracebility(req);
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/nc/saveNcSerialCls", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO saveNcSerialCls(@RequestBody NcSerialClsListDTO req) {
        BaseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.saveNcSerialClsPerLetterPerTracebility(req);
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/nc/deleteNcSerialCreate", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO deleteNcSerialCreate(@RequestBody NcSerialCreateListDTO req) {
        BaseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.deleteNcSerialCreatePerLetterPerTracebility(req);
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/nc/deleteNcSerialDisp", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO deleteNcSerialDisp(@RequestBody NcSerialDispListDTO req) {
        BaseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.deleteNcSerialDispPerLetterPerTracebility(req);
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/nc/deleteNcSerialCls", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO deleteNcSerialDisp(@RequestBody NcSerialClsListDTO req) {
        BaseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.deleteNcSerialClsPerLetterPerTracebility(req);
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/nc/getNcSerialMasterFromNcSerialCreate", method = RequestMethod.PUT)
    public @ResponseBody
    NcSerialMasterListResponseDTO getNcSerialMasterFromNcSerialCreate(@RequestBody NcSerialCreateDTO req) {
        NcSerialMasterListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.getNcSerialMasterFromNcSerialCreate(req);
            }
        } catch (Exception e) {
            response = new NcSerialMasterListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/getNcSerialMasterFromNcSerialDisp", method = RequestMethod.PUT)
    public @ResponseBody
    NcSerialMasterListResponseDTO getNcSerialMasterFromNcSerialDisp(@RequestBody NcSerialCreateDTO req) {
        NcSerialMasterListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.getNcSerialMasterFromNcSerialDisp(req);
            }
        } catch (Exception e) {
            response = new NcSerialMasterListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/nc/getNcSerialMasterFromNcSerialCls", method = RequestMethod.PUT)
    public @ResponseBody
    NcSerialMasterListResponseDTO getNcSerialMasterFromNcSerialCls(@RequestBody NcSerialCreateDTO req) {
        NcSerialMasterListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.getNcSerialMasterFromNcSerialCls(req);
            }
        } catch (Exception e) {
            response = new NcSerialMasterListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/nc/validateSerialAllotment", method = RequestMethod.PUT)
    public @ResponseBody
    ValidateSerialAllotmentResponseDTO validateSerialAllotment(@RequestBody NcBaseDTO req) {
        ValidateSerialAllotmentResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.validateSerialAllotment(req);
            }
        } catch (Exception e) {
            response = new ValidateSerialAllotmentResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/processToNextNcState", method = RequestMethod.PUT)
    public @ResponseBody
    NcProcessToNextStatusResponseDTO processToNextNcState(@RequestBody NcProcessToNextStatusRequestDTO req) {
        NcProcessToNextStatusResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                recordLockingService.lockRecord(req.getNcsn(), "NC", req.getLoginId(), req.getBusinessUnit(), false);

                response = nonconformanceService.processToNextNcState(req, false);

                recordLockingService.unLockRecord(req.getNcsn(), "NC", req.getLoginId(), req.getBusinessUnit());
            }
        } catch (Throwable e) {
            response = new NcProcessToNextStatusResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(((e.getMessage() == null) ? e.getClass().getName() : e.getMessage()));
        }
        return response;
    }

    @RequestMapping(value = "/nc/saveCaCoForNc", method = RequestMethod.PUT)
    public @ResponseBody
    NclineCListDTO saveCaCoForNc(@RequestBody NclineCListDTO req) {
        NclineCListDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.saveCaCoForNc(req);
            }
        } catch (Exception e) {
            response = new NclineCListDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/nc/confirmChildNcSave", method = RequestMethod.PUT)
    public @ResponseBody
    NclineDListDTO confirmationOfChildNcSave(@RequestBody NclineDListDTO req) {
        NclineDListDTO res = null;
        try{
            res = nonconformanceService.creationOfChildNcNeeded(req);
        } catch(Exception ex) {
            res = new NclineDListDTO();
            logger.error(ex.getMessage(), ex);
            res.setMessage(ex.getMessage());
        }
        return res;
    }

    @RequestMapping(value = "/nc/confirmChildNcSaveforDiscrepancy", method = RequestMethod.PUT)
    public @ResponseBody
    NclineListDTO confirmChildNcSaveforDiscrepancy(@RequestBody NclineListDTO req) {
        NclineListDTO res = null;
        try{
            res = nonconformanceService.creationOfChildNcNeededForDiscrepancy(req);
        } catch(Exception ex) {
            res = new NclineListDTO();
            logger.error(ex.getMessage(), ex);
            res.setMessage(ex.getMessage());
        }
        return res;
    }
    
    @RequestMapping(value = "/nc/saveDisposition", method = RequestMethod.PUT)
    public @ResponseBody
    NclineDListDTO saveNclineDForNc(@RequestBody NclineDListDTO req) {
        NclineDListDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.saveNclineDForNc(req);
            }
        } catch (Exception e) {
            response = new NclineDListDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/nc/saveClosure", method = RequestMethod.PUT)
    public @ResponseBody
    NclineClsListDTO saveNclineClsForNc(@RequestBody NclineClsListDTO req) {
        NclineClsListDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.saveNclinesClsForNc(req);
            }
        } catch (Exception e) {
            response = new NclineClsListDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/getStandardClosure", method = RequestMethod.PUT)
    public @ResponseBody
    StandardClosureResponseDTO getStandardClosuresForNc(@RequestBody StandardClosureRequestDTO request) {
        StandardClosureResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = standardClosureService.getStandardClosures(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new StandardClosureResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/reassigNonconformance", method = RequestMethod.PUT)
    public @ResponseBody
    ReassignNcResponseDTO reassignNc(@RequestBody ReassignNcRequestDTO request) {
        ReassignNcResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = nonconformanceService.reassignNonconformance(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ReassignNcResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/nc/validateLoginId", method = RequestMethod.PUT)
    public @ResponseBody
    validationAssignToDataResponseDTO validateLoginId(@RequestBody NcBaseDTO request) {
        validationAssignToDataResponseDTO response = null;
        try {
            //njp: removed validation since it was not valid for this service
            if (request != null) {
                response = nonconformanceService.validateLoginId(request.getLoginId());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new validationAssignToDataResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/validateAssignTo", method = RequestMethod.PUT)
    public @ResponseBody
    validationAssignToDataResponseDTO validateAssignToDataForNc(@RequestBody NcBaseDTO request) {
        validationAssignToDataResponseDTO response = null;
        try {
              //njp: removed validation since it was not valid for this service
            if (request != null) {
                response = nonconformanceService.validateAssignToData(request.getLoginId());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new validationAssignToDataResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/getLoginidListForApprovalGroup", method = RequestMethod.PUT)
    public @ResponseBody
    ApprovalGroupResponseDTO getLoginidListForApprovalGroup(@RequestBody ApprovalGroupRequestDTO request) {
        ApprovalGroupResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = nonconformanceService.getApprovalGroupData(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ApprovalGroupResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/nc/cleanup", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO ncCleanup(@RequestBody NonconformanceCleanupRequestDTO aRequest, HttpServletRequest request) {
        BaseDTO response = null;

        //Save Identification action
        try {
            if (aRequest != null && aRequest.validate() && aRequest.getNonconformance() != null) {
                NcCreateAndUpdateRequestDTO ncSaveRequest = new NcCreateAndUpdateRequestDTO();
                BeanUtils.copyProperties(aRequest, ncSaveRequest);
                nonconformanceService.createOrUpdateNc(ncSaveRequest, false);
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }

        //Save discrepancy data
        try {
            if (aRequest != null && aRequest.validate() && aRequest.getNcLineList() != null && aRequest.getNcLineList().size() > 0) {
                NclineListDTO saveDiscripanyRequest = new NclineListDTO();
                BeanUtils.copyProperties(aRequest, saveDiscripanyRequest);
                nonconformanceService.saveDiscrepancyForNc(saveDiscripanyRequest);
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }

        //Save cause/corrective action data
        try {
            if (aRequest != null && aRequest.validate() && aRequest.getNcLineCList() != null && aRequest.getNcLineCList().size() > 0) {
                NclineCListDTO saveCauseCaRequest = new NclineCListDTO();
                BeanUtils.copyProperties(aRequest, saveCauseCaRequest);
                nonconformanceService.saveCaCoForNc(saveCauseCaRequest);
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }

        //Save Disposition action data
        try {
            if (aRequest != null && aRequest.validate() && aRequest.getNcLineDList() != null && aRequest.getNcLineDList().size() > 0) {
                NclineDListDTO saveDispositionRequest = new NclineDListDTO();
                BeanUtils.copyProperties(aRequest, saveDispositionRequest);
                nonconformanceService.saveNclineDForNc(saveDispositionRequest);
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }

        //Save Closure data
        try {
            if (aRequest != null && aRequest.validate() && aRequest.getNcLineClsList() != null && aRequest.getNcLineClsList().size() > 0) {
                NclineClsListDTO saveClosureRequest = new NclineClsListDTO();
                BeanUtils.copyProperties(aRequest, saveClosureRequest);
                nonconformanceService.saveNclinesClsForNc(saveClosureRequest);
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }

        //Unlock the CA record
        try {
            if (aRequest != null && aRequest.validate()) {
                recordLockingService.unLockRecord(aRequest.getNcsn(), "NC", aRequest.getLoginId(), aRequest.getBusinessUnit());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        //Do logout
        try {
            if (aRequest != null && aRequest.validate()) {
                UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
                userLoginRequestDTO.setLoginId(aRequest.getLoginId());
                userLoginRequestDTO.setBusinessUnit(aRequest.getBusinessUnit());
                userService.logout(userLoginRequestDTO, request.getRemoteHost(), context.getRealPath(""), EnumTypes.APPLICATION_ID.SQM.toString(), false, request.getSession().getId());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/nc/createNcForViaCreateForm", method = RequestMethod.PUT)
    public @ResponseBody
    NcCreateAndUpdateRequestDTO createNcForViaCreateForm(@RequestBody NcCreateAndUpdateRequestDTO req) {
        NcCreateAndUpdateRequestDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.createNcForViaCreateForm(req);
            }
        } catch (Exception e) {
            response = new NcCreateAndUpdateRequestDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/ApprovalsList", method = RequestMethod.PUT)
    public @ResponseBody
    NcApprovalsListResponseDTO getNcApprovalsList(@RequestBody NcApprovalsListRequestDTO req) {
        NcApprovalsListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.getNcApprovalsList(req);
            }
        } catch (Exception e) {
            response = new NcApprovalsListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/createOrUpdateApproval", method = RequestMethod.PUT)
    public @ResponseBody
    NcProcessToNextStatusResponseDTO createNewNcApproval(@RequestBody NcProcessToNextStatusRequestDTO req) {
        NcProcessToNextStatusResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.createNewNcApproval(req);
            }
        } catch (Exception e) {
            response = new NcProcessToNextStatusResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "nc/saveUpdateApprovalComments", method = RequestMethod.PUT)
    public @ResponseBody
    NCApprovalCommentsResponseDTO saveUpdateApprovalComments(@RequestBody NCApprovalCommentsRequestDTO req) {
        NCApprovalCommentsResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.saveUpdateApprovalComments(req);
            }
        } catch (Exception e) {
            response = new NCApprovalCommentsResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "nc/sortApprovals", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO sortApprovals(@RequestBody NcSortApprovalRequestDTO req) {
        BaseDTO response = null;
        try {
            if (req != null && req.getNcApprList() != null) {
                response = nonconformanceService.sortApprovals(req);
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "nc/getNextStatusAssignTo", method = RequestMethod.PUT)
    public @ResponseBody
    ApprovalGroupResponseDTO getNextStatusAssignTo(@RequestBody NcProcessToNextStatusRequestDTO req) {
        ApprovalGroupResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.getNextStatusAssignTo(req);
            }
        } catch (Exception e) {
            response = new ApprovalGroupResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/nc/getReport", consumes = MediaType.APPLICATION_FORM_URLENCODED_VALUE, method = RequestMethod.POST)
    public ResponseEntity<byte[]> downloadReport(@ModelAttribute NcReportRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        try {
            if (req != null && req.validate()) {

                ReportResponseDTO attachment = nonconformanceReportService.generateNcReportFromUI(req);

                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                String filename = attachment.getFilename();
                headers.setContentDispositionFormData("attachment", filename);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            }

        } catch (Exception e) {
            e.printStackTrace();
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            //response.setMessage("Service failed due to unexpected exception.");

        }
        return response;
    }
    
    @RequestMapping(value = "/nc/dailyActivityLog", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadDailyActivityReport(@RequestBody NCDailyActivityLogRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        try {
            if (req.getDateFrom() != null && req.getDateTo() != null) {

                ReportResponseDTO attachment = nonconformanceReportService.generateDailyActivityReport(req);

                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                String filename = attachment.getFilename();
                headers.setContentDispositionFormData("attachment", filename);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            }

        } catch (Exception e) {
            e.printStackTrace();
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            //response.setMessage("Service failed due to unexpected exception.");

        }
        return response;
    }
    
    @RequestMapping(value = "/nc/ncToChRelation", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadNcToChRelationReport(@RequestBody NCToCHRelationRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        try {
                ReportResponseDTO attachment = nonconformanceReportService.generateNcToChRelationReport(req);
                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                String filename = attachment.getFilename();
                ContentDisposition contentDisposition = ContentDisposition.builder("inline")
                .filename(filename)
                .build();
                headers.setContentDisposition(contentDisposition);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            
        } catch (Exception e) {
            e.printStackTrace();
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/aging", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadNcAgingReport(@RequestBody NcAgingRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        try {
                ReportResponseDTO attachment = nonconformanceReportService.generateAgingReport(req);
                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                String filename = attachment.getFilename();
                ContentDisposition contentDisposition = ContentDisposition.builder("inline")
                .filename(filename)
                .build();
                headers.setContentDisposition(contentDisposition);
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
    
    @RequestMapping(value = "/nc/ncWorkOrderSpecificRouter", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadNcWorkOrderSpecificRouter(@RequestBody WorkOrderSpecificRouterRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        try {
                ReportResponseDTO attachment = nonconformanceReportService.generateWorkOrderSpecificRouterReport(req);
                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                String filename = attachment.getFilename();
                ContentDisposition contentDisposition = ContentDisposition.builder("inline")
                .filename(filename)
                .build();
                headers.setContentDisposition(contentDisposition);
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
    
    @RequestMapping(value = "/nc/pareto", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadParetoReport(@RequestBody NcParetoRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        try {
            if (req != null && req.validate()) {

                ReportResponseDTO attachment = nonconformanceReportService.generateParetoReport(req);

                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                String filename = attachment.getFilename();
                headers.setContentDispositionFormData("attachment", filename);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            }

        } catch (Exception e) {
            e.printStackTrace();
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            //response.setMessage("Service failed due to unexpected exception.");

        }
        return response;
    }

    @RequestMapping(value = "nc/pwAdmin", method = RequestMethod.PUT)
    public @ResponseBody
    ncPwAdminResponseDTO getPwAdmin(@RequestBody pwAdminRequestDTO req) {
        ncPwAdminResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.getPwAdmin(req);
            }
        } catch (Exception e) {
            response = new ncPwAdminResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "getPartDetail", method = RequestMethod.PUT)
    public @ResponseBody PartNumberValidationResponseDTO getPartDetails(@RequestBody ValidatePartRequestDTO req) {
        PartNumberValidationResponseDTO response = null;
        try {
            response = validationService.validatePartNumber(req.getPartNumber(), req.getBusinessUnit());
        } catch (Exception e) {
            response = new PartNumberValidationResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/getNcMutipleReceivers", method = RequestMethod.PUT)
    public @ResponseBody GetNcMultipleReceiverResponseDTO getNcMutipleReceivers(@RequestBody SaveMultipleReceiverForNcRequestDTO req) {
        GetNcMultipleReceiverResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.getNcMultipleReceivers(req);
            }
        } catch (Exception e) {
            response = new GetNcMultipleReceiverResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/saveNcMutipleReceivers", method = RequestMethod.PUT)
    public @ResponseBody GetNcMultipleReceiverResponseDTO saveMutipleReceivers(@RequestBody SaveMultipleReceiverForNcRequestDTO req) {
        GetNcMultipleReceiverResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.saveNcMultipleReceivers(req);
            }
        } catch (Exception e) {
            response = new GetNcMultipleReceiverResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/saveReceiverTracebilityToNcSerialMasterAndNcSerialCreate", method = RequestMethod.PUT)
    public @ResponseBody GetNcMultipleReceiverResponseDTO saveReceiverTracebilityToNcSerialMasterAndNcSerialCreate(@RequestBody SaveReceiverTracebilityForNcRequestDTO req) {
        GetNcMultipleReceiverResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.saveReceiverTracebilityToNcSerialMasterAndNcSerialCreate(req);
            }
        } catch (Exception e) {
            response = new GetNcMultipleReceiverResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/autoAllocateReceiverTracebility", method = RequestMethod.PUT)
    public @ResponseBody GetNcMultipleReceiverResponseDTO autoAllocateReceiverTracebility(@RequestBody GetReceiverTracebilityRequestDTO req) {
        GetNcMultipleReceiverResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.autoAllocateReceiverTracebility(req);
            }
        } catch (Exception e) {
            response = new GetNcMultipleReceiverResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "nc/actionHistory", method = RequestMethod.PUT)
    public @ResponseBody
    NcActionHistoryResponseDTO getNcActionHistoryList(@RequestBody NcBaseDTO req) {
        NcActionHistoryResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.getNcActionHistoryList(req);
            }
        } catch (Exception e) {
            response = new NcActionHistoryResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "nc/updatePhysicalAccountability", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO updatePhysicalAccountability(@RequestBody NcMultipleNcsnRequestDTO req) {
        BaseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.updatePhysicalAccountability(req);
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/nc/getAssociatedWorkOrders", method = RequestMethod.PUT)
    public @ResponseBody
    NcAssocWorkOrdersListResponseDTO getAssociatedWorkOrders(@RequestBody NcBaseDTO req) {
        NcAssocWorkOrdersListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.getAssociatedWorkOrders(req);
            }
        } catch (Exception e) {
            response = new NcAssocWorkOrdersListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;        
    }

    @RequestMapping(value = "/nc/updateAssociatedWorkOrders", method = RequestMethod.PUT)
    public @ResponseBody
    NcAssocWorkOrdersListResponseDTO updateAssociatedWorkOrders(@RequestBody NcAssocWorkOrdersListRequestDTO req) {
        NcAssocWorkOrdersListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.updateAssociatedWorkOrders(req);
            }
        } catch (Exception e) {
            response = new NcAssocWorkOrdersListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;        
    }
    
    @RequestMapping(value = "/nc/getTotalNcQtyForLinkedNC", method = RequestMethod.PUT)
    public @ResponseBody
    GetTotalNcQtyForLinkedNCResponseDTO getTotalNcQtyForLinkedNC(@RequestBody GetTotalNcQtyForLinkedNCRequestDTO req) {
        GetTotalNcQtyForLinkedNCResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.getNonconformanceQtyTotalForLinkedNC(req);
            }
        } catch (Exception e) {
            response = new GetTotalNcQtyForLinkedNCResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;        
    }
    @RequestMapping(value="/nc/getNonconformListByWorkorder", method = RequestMethod.PUT)
    public @ResponseBody NonconformListByWorkorderResponseDTO getNonconformListByWorkorder(@RequestBody NonconformListByWorkorderRequestDTO req) {
        NonconformListByWorkorderResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.getNonconformListByWorkorder(req);
            }
        } catch (Exception e) {
            response = new NonconformListByWorkorderResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/nc/getNonconformList", method = RequestMethod.PUT)
    public @ResponseBody NonconformListResponseDTO getNonconformList(@RequestBody NonconformListRequestDTO req) {
        NonconformListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.getNonconformList(req);
            }
        } catch (Exception e) {
            response = new NonconformListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;        
    }
    
    @RequestMapping(value = "/nc/getNcProcessReportTypeList", method = RequestMethod.PUT)
    public @ResponseBody NcProcessReportTypeListResponseDTO getNcProcessReportTypeList(@RequestBody BaseRequestDTO req) {
        NcProcessReportTypeListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.getNcProcessReportTypeList(req);
}
        } catch (Exception e) {
            response = new NcProcessReportTypeListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;        
    }
    
    @RequestMapping(value = "/nc/saveUpdateNcProcessReportType", method = RequestMethod.PUT)
    public @ResponseBody NcProcessReportTypeResponseDTO saveUpdateNcProcessReportType(@RequestBody NcProcessReportTypeRequestDTO req) {
        NcProcessReportTypeResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.saveUpdateNcProcessReportType(req);
            }
        } catch (Exception e) {
            response = new NcProcessReportTypeResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;        
    }
    
    @RequestMapping(value = "nc/voidNonconformance", method = RequestMethod.PUT)
    public @ResponseBody ResultDTO voidNonconformance(@RequestBody NcVoidDTO req) {
        ResultDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.voidNonconformance(req);
            } else {
                response = new ResultDTO();
                response.setSuccess(false);
                response.setMessage("REQUEST_PARAMS_INVALID");
            }
        } catch (Exception e) {
            response = new ResultDTO();
            response.setSuccess(false);
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;        
    }
    
    @RequestMapping(value = "/nc/getLabel", consumes = MediaType.APPLICATION_FORM_URLENCODED_VALUE, method = RequestMethod.POST)
    public ResponseEntity<byte[]> downloadLabel(@ModelAttribute NcBaseDTO req) {
        ResponseEntity<byte[]> response = null;
        try {
            if (req != null && req.validate()) {

                ReportResponseDTO attachment = nonconformanceReportService.generateNcLabel(req);

                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                String filename = attachment.getFilename();
                headers.setContentDispositionFormData("attachment", filename);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            //response.setMessage("Service failed due to unexpected exception.");

        }
        return response;
    }
    
    @RequestMapping(value = "/nc/getSerialCreate", method = RequestMethod.PUT)
    public @ResponseBody NcSerialCreateListResponseDTO getSerialCreate(@RequestBody NonconformanceGetRequestDTO req) {
        NcSerialCreateListResponseDTO response = null;
        try {
            response = nonconformanceService.getNcSerialCreate(req);
        } catch (Exception e) {
            response = new NcSerialCreateListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;        
    }  
            
    @RequestMapping(value = "nc/getNcValidateDispositionCodes", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO getNcValidateDispositionCodes(@RequestBody NonconformanceGetRequestDTO req) {
        BaseDTO response = null;
        try {
            response = nonconformanceService.getNcValidateDispositionCodes(req.getNcsn(),req.getBusinessUnit(), false, null);
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;        
    }
    
    @RequestMapping(value = "nc/splitTraceable", method = RequestMethod.PUT)
    public @ResponseBody
    NonconformSplitTraceResponseDTO splitTraceable(@RequestBody NonconformSplitTraceRequestDTO req) {
        NonconformSplitTraceResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                 response =  nonconformSplitService.splitTraceable(req);
            }
        } catch (Throwable e) {
            response = new NonconformSplitTraceResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;        
    }
    
    @RequestMapping(value = "nc/splitLetter", method = RequestMethod.PUT)
    public @ResponseBody NonconformSplitLetterResponseDTO splitLetter(@RequestBody NonconformSplitLetterRequestDTO req) {
        NonconformSplitLetterResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformSplitService.splitLetter(req);
            }

        } catch (Throwable e) {
            response = new NonconformSplitLetterResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;        
    }

    @RequestMapping(value = "nc/getNcPopup67Data", method = RequestMethod.PUT)
    public @ResponseBody
    NcCostPopupResponseDTO getNcPopup67Data(@RequestBody NcCostPopupRequestDTO req) {
        NcCostPopupResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = ncPopupService.getNcPopup67Data(req);
            }
        } catch (Throwable e) {
            response = new NcCostPopupResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "nc/updateNcCostPopupData", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO updateNcCostPopupData(@RequestBody NcCostPopup req) {
        BaseDTO response;
        try {
            response = ncPopupService.updateNcCostPopupData(req);
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "nc/getNcPopup75Data", method = RequestMethod.PUT)
    public @ResponseBody NcPopup75ResponseDTO getNcPopup75Data(@RequestBody NcBaseDTO req) {
        NcPopup75ResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = ncPopupService.getNcPopup75Data(req);
            }
        } catch (Throwable e) {
            response = new NcPopup75ResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;        
    }
    
    @RequestMapping(value = "nc/saveUpdateNcPopup75DetailData", method = RequestMethod.PUT)
    public @ResponseBody NcPopup75DetailDataSaveResponseDTO saveUpdateNcPopup75DetailData(@RequestBody NcPopup75DetailDataSaveRequestDTO req) {
        NcPopup75DetailDataSaveResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = ncPopupService.saveUpdateNcPopup75DetailData(req);
            }
        } catch (Exception e) {
            response = new NcPopup75DetailDataSaveResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;        
    }
    
    @RequestMapping(value = "nc/getPopupListData", method = RequestMethod.PUT)
    public @ResponseBody GDllFormsResponseDTO getPopupListData(@RequestBody GDllFormsRequestDTO req) {
        GDllFormsResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = ncPopupService.getGDllFormsRecords(req);
            }
        } catch (Exception e) {
            response = new GDllFormsResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;        
    }
    
    @RequestMapping(value = "/nc/performSplitTraceability", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO performSplitTraceability(@RequestBody UpdateTraceSplitRequestDTO req) {
        BaseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.updateNcSerialMasterForSplitTrace(req);
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
        @RequestMapping(value = "/nc/updateNcTraceQty", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO updateNcTraceQty(@RequestBody UpdateTraceableQtyRequestDTO req) {
        BaseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.updateNcTraceQty(req);
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
        @RequestMapping(value = "/nc/getClsLetter", method = RequestMethod.PUT)
    public @ResponseBody NcClsLetterResponseDTO getNcClsLetter(@RequestBody NcClsLetterRequestDTO req) {
        NcClsLetterResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.getNcClsLetter(req);
            }
        } catch (Exception e) {
            response = new NcClsLetterResponseDTO();
            //System.out.println(req.toString());
            logger.error(e.getMessage(), e);
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/getCaCoLetter", method = RequestMethod.PUT)
    public @ResponseBody NcCaCoLetterResponseDTO getNcCaCoLetter(@RequestBody NcCaCoLetterRequestDTO req) {
        NcCaCoLetterResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.getNcCaCoLetter(req);
            }
        } catch (Exception e) {
            response = new NcCaCoLetterResponseDTO();
            //System.out.println(req.toString());
            logger.error(e.getMessage(), e);
        }
        return response;
    }
    
    @RequestMapping( value = "nc/ncToCaRelation", method = RequestMethod.PUT)
    public @ResponseBody ResponseEntity<byte[]> getNcToCaReport(@RequestBody NcToCaReportRequestDTO request){
        ResponseEntity<byte[]> response = null;
        try{
            if ( request!= null && request.validate()) {

                ReportResponseDTO attachment = nonconformanceReportService.generateNcToCaRelReport(request);

                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                String filename = attachment.getFilename();
                ContentDisposition contentDisposition = ContentDisposition.builder("inline")
                .filename(filename)
                .build();
                headers.setContentDisposition(contentDisposition);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            }
        }catch(Exception e){
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "nc/report/listing", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> getNcListingReport(@RequestBody NcListingReportRequestDTO request) {
        ResponseEntity<byte[]> response = null;
        try {
            ReportResponseDTO attachment = nonconformanceReportService.generateNcListingReport(request);
            byte[] contents = attachment.getAttachment();

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_PDF);
            String filename = attachment.getFilename();
            ContentDisposition contentDisposition = ContentDisposition.builder("inline")
                    .filename(filename)
                    .build();
            headers.setContentDisposition(contentDisposition);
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
    
    @RequestMapping(value = "nc/report/history", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadNcHistory(@RequestBody NcHistoryReportRequestDTO request) {
        ResponseEntity<byte[]> response = null;
        try {
            ReportResponseDTO attachment = nonconformanceReportService.generateNcHistoryReport(request);
            byte[] contents = attachment.getAttachment();

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_PDF);
            String filename = attachment.getFilename();
            ContentDisposition contentDisposition = ContentDisposition.builder("inline")
                    .filename(filename)
                    .build();
            headers.setContentDisposition(contentDisposition);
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

    @RequestMapping(value = "/nc/getNcTypesForReport", method = RequestMethod.PUT)
    public @ResponseBody NcTypesForReportResponseDTO getNcTypesForReport(@RequestBody BaseRequestDTO req) {
        NcTypesForReportResponseDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = nonconformanceReportService.getNcTypesForReport(req);
            }
        } catch (Exception e) {
            response = new NcTypesForReportResponseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }
    
    @RequestMapping(value = "/Nonconformances/CreateMultipleFromLinked", method = RequestMethod.PUT)
    public @ResponseBody
    CreateMultiNcDTO createMultipleNonconformanceFromLinked(@RequestBody NonconformanceLinkedMultipleCreateRequestDTO aRequest) {
        CreateMultiNcDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = nonconformanceService.createMultipleNcFromOtherModule(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CreateMultiNcDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/nc/getTraceableHistory", method = RequestMethod.PUT)
    public @ResponseBody
    NcTraceableHistoryResponseDTO getTraceableHistory(@RequestBody NcTraceableHistoryRequestDTO aRequest) {
        NcTraceableHistoryResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = nonconformanceService.getTraceableHistory(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NcTraceableHistoryResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/nc/downloadCSV", method = RequestMethod.POST)
    public ResponseEntity<byte[]> downloadNcDfctCSV(@ModelAttribute("data") byte[] data) {
        ResponseEntity<byte[]> response = null;
        try {
            NcDfctCSVGenerateRequestDTO request = new ObjectMapper().readValue(data, NcDfctCSVGenerateRequestDTO.class);
            String fileName = System.getProperty("user.home") + "/nc_dfct.csv";
            ReportResponseDTO attachment = nonconformanceReportService.generateNcDfctCsv(fileName, request);
            byte[] contents = attachment.getAttachment();

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
            String filename = attachment.getFilename();
            headers.setContentDispositionFormData("attachment", filename);
            headers.add("Access-Control-Expose-Headers", "Content-Disposition");
            headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
            response = new ResponseEntity<>(contents, headers, HttpStatus.OK);

        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }

   @RequestMapping(value = "/nc/checkSerialsForNcHoldStatusWorkflow", method = RequestMethod.PUT)
   public @ResponseBody NcWorkflowHoldStatusResponseDTO checkSerialsForNcHoldStatusWorkflow(@RequestBody NcWorkflowHoldStatusRequestDTO request) {
       NcWorkflowHoldStatusResponseDTO response = null;
       try {
           response = nonconformanceService.checkSerialsForNcHoldStatusWorkflow(request);
       } catch (Exception e) {
           logger.error(e.getMessage(), e);
           response = new NcWorkflowHoldStatusResponseDTO();
           response.setMessage(e.getMessage());
           response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
       }
       return response;
   }

    @RequestMapping(value = "nc/checkSerialsForNcHoldStatus", method = RequestMethod.PUT)
    public @ResponseBody NcWorkflowHoldStatusResponseDTO checkSerialsForNcHoldStatus(@RequestBody NcWorkflowHoldStatusRequestDTO request) {
        NcWorkflowHoldStatusResponseDTO response = null;
        try {
            response = nonconformanceService.checkSerialsForNcHoldStatus(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NcWorkflowHoldStatusResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "nc/updateActionHistory", method = RequestMethod.PUT)
    public @ResponseBody NcActionHistoryResponseDTO updateActionHistory(@RequestBody NcActionHistoryRequestDTO request) {
        NcActionHistoryResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = nonconformanceService.updateActionHistory(request);
            }
        } catch (Exception e) {
            response = new NcActionHistoryResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
}
