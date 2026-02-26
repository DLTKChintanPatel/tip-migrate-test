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
import com.tiptech.tipqadatamodel.dto.ResponseDTO;
import com.tiptech.tipqadatamodel.dto.SaveMultipleReceiverForNcRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveReceiverTracebilityForNcRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderSpecificRouterRequestDTO;
import com.tiptech.tipqadatamodel.dto.ncPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqadatamodel.dto.validationAssignToDataResponseDTO;
import com.tiptech.tipqadatamodel.dto.NonconformListByWorkorderRequestDTO;
import com.tiptech.tipqadatamodel.dto.NonconformListByWorkorderResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.*;
import com.tiptech.tipqadatamodel.util.StringHelper;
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

import jakarta.servlet.ServletContext;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

// Issue 2407204: Optimistic Locking Import
import com.tiptech.tipqaservices.error.OptimisticLockException;
import org.hibernate.StaleObjectStateException;

import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import jakarta.servlet.http.HttpSession;
import com.tiptech.tipqadatamodel.util.StringHelper;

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
        //This end-point is not being called from front end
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
        //Being called from a find-form component -> tip-copy-multi-nc-form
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
        //being called from a find-form component -> tip-copy-multi-nc-form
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsDisposition349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = nonconformanceService.updateNonconformance(aRequest, null);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.getNcKeyData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.getNcSerialList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.updateNcKeyData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsDisposition349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
                    userLoginRequestDTO.setLoginId(aRequest.getLoginId());
                    userLoginRequestDTO.setBusinessUnit(aRequest.getBusinessUnit());
                    userService.logout(userLoginRequestDTO, request.getRemoteHost(), context.getRealPath(""), EnumTypes.APPLICATION_ID.SFS.toString(), false, request.getSession().getId());
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NonconformanceDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = nonconformanceService.updateNonconformance(aRequest, null);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NonconformanceDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    recordLockingService.unLockRecord(aRequest.getNcsn(), "NC", aRequest.getLoginId(), aRequest.getBusinessUnit());
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        //This end-point is not being called from front end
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
        //being called from find-form component tip-copy-multi-nc-form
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = recordLockingService.lockRecord(aRequest.getNcsn(), "NC", aRequest.getLoginId(), aRequest.getBusinessUnit(), false);
                    if (response.isSuccess()) {
                        pushNotificationService.publish("NC" + aRequest.getNcsn() + aRequest.getBusinessUnit(), response.getLockStatus());
                    }
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = recordLockingService.unLockRecord(aRequest.getNcsn(), "NC", aRequest.getLoginId(), aRequest.getBusinessUnit());
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        //This end-point is not being called from front-end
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsDisposition349", "NCfrmNcProcess65", "NCfrmNcVoid199"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = nonconformanceService.getNcType(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcEscalation199", "ACfrmSecGroupMaint326", "NCfrmNcType372"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = nonconformanceService.getNcTypeListForBU(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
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
        //This end-point is not being called from front-end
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65", "NCfrmNcType372"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = nonconformanceService.saveOrUpdateNcType(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcType372"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = ncTypeService.deleteNcTypeRecord(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsDisposition349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = nonconformanceService.getNcDefectCodes(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsDisposition349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = nonconformanceService.getNcDispositionCodes(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        //this end-point is not being called from front-end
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
        //this end-point is not being called from front-end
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (params != null && params.validate()) {
                    response = nonconformanceService.reverseNonconformance(params);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (params != null && params.validate()) {
                    response = nonconformanceService.appendToNonconformance(params);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        //This end-point is not being called from front-end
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
    ResponseEntity<NcCreateAndUpdateRequestDTO> createOrUpdateNc(@RequestBody NcCreateAndUpdateRequestDTO req) {
        NcCreateAndUpdateRequestDTO response = null;

        // Implementation is in exploded view, unsure if this can/should be condensed or not before further implementation.
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.createOrUpdateNc(req, false);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
            return ResponseEntity.ok(response);  // HTTP 200

        } catch (OptimisticLockException oe) {
            // Issue 2407204: HTTP 409 Conflict for concurrent modification
            logger.warn("Optimistic lock conflict for NC {}: {}",
                req != null && req.getNonconformance() != null ? req.getNonconformance().getNcsn() : "unknown", oe.getMessage());

            response = new NcCreateAndUpdateRequestDTO();
            response.setSuccess(false);
            response.setMessage(oe.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setCurrentVersion(oe.getCurrentVersion());
            response.setExpectedVersion(oe.getExpectedVersion());
            response.setLastModifiedBy(oe.getLastModifiedBy());

            return ResponseEntity.status(HttpStatus.CONFLICT).body(response);  // HTTP 409

        } catch (StaleObjectStateException oe) {
            // Issue 2407204: Fallback for raw Hibernate stale object exception
            logger.warn("Stale object state conflict for NC: {}", oe.getMessage());
            response = new NcCreateAndUpdateRequestDTO();
            response.setSuccess(false);
            response.setMessage(oe.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return ResponseEntity.status(HttpStatus.CONFLICT).body(response);  // HTTP 409

        } catch (Exception e) {
            response = new NcCreateAndUpdateRequestDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);  // HTTP 500
        }
    }

    @RequestMapping(value = "/nc/holdOrRelease", method = RequestMethod.PUT)
    public @ResponseBody
    NcHoldOrReleaseRequestDTO holdOrReleaseNc(@RequestBody NcHoldOrReleaseRequestDTO req) {
        NcHoldOrReleaseRequestDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req.getNcHoldRel() != null) {
                    response = nonconformanceService.holdOrReleaseNc(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    RecordLockingResponseDTO lockRes = recordLockingService.lockRecord(req.getNcsn(), "NC", req.getLoginId(), req.getBusinessUnit(), false);
                    if (lockRes.isSuccess()) {
                        pushNotificationService.publish("NC" + req.getNcsn() + req.getBusinessUnit(), lockRes.getLockStatus());
                    } else {
                        response = new NcReverseResponseDTO();
                        response.setMessage("UNABLE_TO_GET_LOCK");
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                        return response;
                    }

                    response = nonconformanceService.reverseNc(req);

                    lockRes = recordLockingService.unLockRecord(req.getNcsn(), "NC", req.getLoginId(), req.getBusinessUnit());
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        //This mehtod is not being called from front-end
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.validateNcWorkFlow(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = nonconformanceService.checkModifyNcline(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsCauseCorrect349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = nonconformanceService.checkModifyNclineC(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsDisposition349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = nonconformanceService.checkModifyNclineD(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaProcess1", "IPfrmIpInspect4", "NCfrmNcProcess65", "NCtsCauseCorrect349", "NCtsClosure349", "NCtsApprovals349", "NCtsDisposition349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = nonconformanceService.getNcRecord(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NonconformanceDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @LoggableProcessScreen
    @RequestMapping(value = "/nc/getList", method = RequestMethod.PUT)
    public @ResponseBody
    NonconformListResponseDTO getNcRecordList(@RequestBody NonconformanceGetRequestDTO aRequest) {
        NonconformListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaProcess1", "IPfrmIpInspect4", "NCfrmNcProcess65", "NCtsCauseCorrect349", "NCtsClosure349", "NCtsApprovals349", "NCtsDisposition349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = nonconformanceService.getNcRecordList(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NonconformListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/nc/getNcTypes", method = RequestMethod.PUT)
    public @ResponseBody
    NcTypeListResponseDTO getNcsTypes(@RequestBody NcTypeRequestDTO req) {
        NcTypeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChType506", "IPfrmIpInspect4", "NCfrmNcProcess65", "NCfrmNcParetoRpt119", "NCtsDisposition349", "RIfrmRIInspect2", "GTfrmGtRepair233",
        "CHfrmChProcess502", "DMtsEvaluation659", "GTfrmGTCalibration231", "RIfrmRIInspect2", "SNfrmSnTransHist214"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.getNcTypesToCreate(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChType506"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.getNcTypeListForChildrenAndParentBU(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.getNcSerialMasterList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaProcess1", "NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.saveDiscrepancyForNc(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcType372"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = nonconformanceService.getCauseCodeByNcType(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcType372"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = nonconformanceService.getDispositionCodeByNcType(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.getDefectCodesNc(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.getDefectCodesBasedOnProcCodeForNc(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.getDefectCodeBasedOnFactoryForNc(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.getDefectCodeBasedOnDefLocationForNc(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRtsPartStatus7", "NCtsDisposition349", "NCfrmNcProcess65", "CHfrmChProcess502", "MDfrmItemMaster953"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.validatePartNumber(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.saveNcSerialCreatePerLetterPerTracebility(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsDisposition349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.saveNcSerialDispPerLetterPerTracebility(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsClosure349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.saveNcSerialClsPerLetterPerTracebility(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.deleteNcSerialCreatePerLetterPerTracebility(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsDisposition349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.deleteNcSerialDispPerLetterPerTracebility(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsClosure349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.deleteNcSerialClsPerLetterPerTracebility(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.getNcSerialMasterFromNcSerialCreate(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsDisposition349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.getNcSerialMasterFromNcSerialDisp(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsClosure349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.getNcSerialMasterFromNcSerialCls(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CHfrmChProcess502", "NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.validateSerialAllotment(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    recordLockingService.lockRecord(req.getNcsn(), "NC", req.getLoginId(), req.getBusinessUnit(), false);

                    response = nonconformanceService.processToNextNcState(req, false);

                    recordLockingService.unLockRecord(req.getNcsn(), "NC", req.getLoginId(), req.getBusinessUnit());
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsCauseCorrect349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.saveCaCoForNc(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsDisposition349"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                res = nonconformanceService.creationOfChildNcNeeded(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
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
        //This end-point is not being called from front-end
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsDisposition349", "NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.saveNclineDForNc(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsClosure349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.saveNclinesClsForNc(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsClosure349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = standardClosureService.getStandardClosures(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = nonconformanceService.reassignNonconformance(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        //DMtsEvaluation659
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMtsEvaluation659"};
        try {
            //njp: removed validation since it was not valid for this service
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null) {
                    response = nonconformanceService.validateLoginId(request.getLoginId());
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
    validationAssignToDataResponseDTO validateAssignToDataForNc(@RequestBody ValidationAssignToDataRequestDTO request) {
        validationAssignToDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmAcBum332", "APQfrmApqProcess1075", "CMfrmCmEscalation1134", "CMfrmCmType1135", "CMfrmCmProcess1130", "APQfrmApqEscalation1079",
                                        "FMEfrmFmeEscalation1108", "GTfrmGtEscalation476", "CHfrmChType506", "CAfrmCaEscalation160", "CAfrmCaType416", "CAfrmCaProcess1",
                                        "DMfrmDmProcess646", "DMtsEvaluation659", "FMEfrmFmeProcess1098", "NCfrmNcEscalation199", "NCfrmNcType372", "NCfrmNcProcess65",
                                        "RSKfrmRskEscalation1121", "RSKfrmRskProcess1114", "SRfrmSrSetup468", "SRfrmSupplier3"};
        try {
              //njp: removed validation since it was not valid for this service
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null) {
                    response = nonconformanceService.validateAssignToData(request.getLoginId(),
                            request.getSupplier() != null ? request.getSupplier() : "",
                            request.getSiteCode() != null ? request.getSiteCode() : "");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsDisposition349", "NCfrmNcProcess65", "NCtsClosure349", "NCtsCreatePreNew349", "NCtsCreatePreSupRvw349", "NCtsCreatePrePredis349", "NCtsCauseCorrect349",
                                        "NCtsApprovals349", "CHfrmChProcess502", "CHtsEvaluation503", "CHtsClosure503", "CHtsCause503", "CHtsApprovals503", "CMfrmCmProcess1130"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = nonconformanceService.getApprovalGroupData(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        //Save Identification action
        if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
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
        }else{
            throw new IllegalStateException("Unauthorized Access");
        }

        return response;
    }

    @RequestMapping(value = "/nc/createNcForViaCreateForm", method = RequestMethod.PUT)
    public @ResponseBody
    NcCreateAndUpdateRequestDTO createNcForViaCreateForm(@RequestBody NcCreateAndUpdateRequestDTO req) {
        NcCreateAndUpdateRequestDTO response = null;
        //This end-point is not being called from front-end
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsApprovals349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.getNcApprovalsList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsApprovals349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.createNewNcApproval(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsApprovals349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.saveUpdateApprovalComments(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsApprovals349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.getNcApprList() != null) {
                    response = nonconformanceService.sortApprovals(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsDisposition349", "NCtsCreatePreNew349", "NCtsCreatePreSupRvw349", "NCtsCreatePrePredis349", "NCtsCauseCorrect349", "NCtsApprovals349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.getNextStatusAssignTo(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        //This end-point is not being called from front-end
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

        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcDailyNcRpt119"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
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
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcRelaNcToChRpt119"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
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
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
            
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcAgingRpt119"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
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
            }else{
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

    @RequestMapping(value = "/nc/ncWorkOrderSpecificRouter", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadNcWorkOrderSpecificRouter(@RequestBody WorkOrderSpecificRouterRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmGblRouterRpt119"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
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
            }else{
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

    @RequestMapping(value = "/nc/pareto", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadParetoReport(@RequestBody NcParetoRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcParetoRpt119"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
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
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnTransHist214", "NCfrmNcProcess65", "IPfrmIpInspect4", "GTfrmGTCalibration231", "DMtsEvaluation659", "CHfrmChProcess502", "ACfrmGMotd326", "SFEfrmSfeProcess822"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.getPwAdmin(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = validationService.validatePartNumber(req.getPartNumber(), req.getBusinessUnit());
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65", "NCtsDisposition349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.getNcMultipleReceivers(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.saveNcMultipleReceivers(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.saveReceiverTracebilityToNcSerialMasterAndNcSerialCreate(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.autoAllocateReceiverTracebility(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.getNcActionHistoryList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
    ResponseDTO updatePhysicalAccountability(@RequestBody NcMultipleNcsnRequestDTO req) {
        ResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.updatePhysicalAccountability(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ResponseDTO();
            response.setData(false);
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/nc/getAssociatedWorkOrders", method = RequestMethod.PUT)
    public @ResponseBody
    NcAssocWorkOrdersListResponseDTO getAssociatedWorkOrders(@RequestBody NcBaseDTO req) {
        NcAssocWorkOrdersListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsDisposition349", "NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.getAssociatedWorkOrders(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.updateAssociatedWorkOrders(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.getNonconformanceQtyTotalForLinkedNC(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.getNonconformListByWorkorder(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.getNonconformList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65", "NCfrmNcProcessRptSetup372"};

        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.getNcProcessReportTypeList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcessRptSetup372"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.saveUpdateNcProcessReportType(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcVoid199"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.voidNonconformance(req);
                } else {
                    response = new ResultDTO();
                    response.setSuccess(false);
                    response.setMessage("REQUEST_PARAMS_INVALID");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        // This end-point is not called from front-end directly.
        // Rather, a form is submitted to this API from UI.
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = nonconformanceService.getNcSerialCreate(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsDisposition349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = nonconformanceService.getNcValidateDispositionCodes(req.getNcsn(), req.getBusinessUnit(), false, null);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformSplitService.splitTraceable(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformSplitService.splitLetter(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = ncPopupService.getNcPopup67Data(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = ncPopupService.updateNcCostPopupData(req);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsCreatePreNew349", "NCtsCreatePreSupRvw349", "NCtsCreatePrePredis349", "NCtsCauseCorrect349", "NCtsDisposition349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = ncPopupService.getNcPopup75Data(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsCreatePreNew349", "NCtsCreatePreSupRvw349", "NCtsCreatePrePredis349", "NCtsCauseCorrect349", "NCtsDisposition349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = ncPopupService.saveUpdateNcPopup75DetailData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcType372", "CAfrmCaType416"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = ncPopupService.getGDllFormsRecords(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
    UpdateTraceSplitResponseDTO performSplitTraceability(@RequestBody UpdateTraceSplitRequestDTO req) {
        UpdateTraceSplitResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsDisposition349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.updateNcSerialMasterForSplitTrace(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new UpdateTraceSplitResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

        @RequestMapping(value = "/nc/updateNcTraceQty", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO updateNcTraceQty(@RequestBody UpdateTraceableQtyRequestDTO req) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsCreatePreNew349", "NCtsCreatePreSupRvw349", "NCtsCreatePrePredis349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.updateNcTraceQty(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsDisposition349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.getNcClsLetter(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsCreatePreNew349", "NCtsCreatePreSupRvw349", "NCtsCreatePrePredis349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.getNcCaCoLetter(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcRelaNcToCaRpt119"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {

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
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcListingRpt119"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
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
            }else{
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

    @RequestMapping(value = "nc/report/history", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadNcHistory(@RequestBody NcHistoryReportRequestDTO request) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcHistoryRpt119"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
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
            }else{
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

    @RequestMapping(value = "/nc/getNcTypesForReport", method = RequestMethod.PUT)
    public @ResponseBody NcTypesForReportResponseDTO getNcTypesForReport(@RequestBody BaseRequestDTO req) {
        NcTypesForReportResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcDailyNcRpt119", "NCfrmNcAgingRpt119"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceReportService.getNcTypesForReport(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        //This end-point is not being called from front-end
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsDisposition349", "NCtsCreatePreNew349", "NCtsCreatePreSupRvw349", "NCtsCreatePrePredis349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = nonconformanceService.getTraceableHistory(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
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
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }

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
       //This end-point is not being called from front-end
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = nonconformanceService.checkSerialsForNcHoldStatus(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = nonconformanceService.updateActionHistory(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new NcActionHistoryResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/nc/getLinkedNCCount", method = RequestMethod.PUT)
    public @ResponseBody
    GetLinkedNCCountResponseDTO getOpenLinkedNCCount(@RequestBody GetTotalNcQtyForLinkedNCRequestDTO req) {
        GetLinkedNCCountResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4", "IPfrmIpFirstReceipt121", "RIfrmRIInspect2", "RIfrmRiFirstArticle70"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.getTotalLinkedNC(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new GetLinkedNCCountResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/nc/getNcSerialDispListWithLetterLine", method = RequestMethod.PUT)
    public @ResponseBody
    NcSerialMasterListResponseDTO getNcSerialDispListWithLetterLine(@RequestBody NcSerialCreateListDTO req) {
        NcSerialMasterListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.getNcSerialDispListWithLetterLine(req);
            }
        } catch (Exception e) {
            response = new NcSerialMasterListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
}
