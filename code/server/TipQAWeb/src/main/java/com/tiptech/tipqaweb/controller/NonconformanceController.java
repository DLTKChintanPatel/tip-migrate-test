/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.domain.NcType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.NcSerialCreateDTO;
import com.tiptech.tipqadatamodel.dto.PortalNonconformanceResponseDTO;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.ncPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ApprovalGroupRequestDTO;
import com.tiptech.tipqaservices.dto.ApprovalGroupResponseDTO;
import com.tiptech.tipqaservices.dto.DefectCodeResponseDTO;
import com.tiptech.tipqaservices.dto.DefectLocationResponseDTO;
import com.tiptech.tipqaservices.dto.DispositionCodeResponseDTO;
import com.tiptech.tipqaservices.dto.GDefectCodeFromProcessCodeAndDefLocRequestDTO;
import com.tiptech.tipqaservices.dto.GDefectCodesListDTO;
import com.tiptech.tipqaservices.dto.NCApprovalCommentsRequestDTO;
import com.tiptech.tipqaservices.dto.NCApprovalCommentsResponseDTO;
import com.tiptech.tipqaservices.dto.NcApprovalsListRequestDTO;
import com.tiptech.tipqaservices.dto.NcApprovalsListResponseDTO;
import com.tiptech.tipqaservices.dto.NcBaseDTO;
import com.tiptech.tipqaservices.dto.NcCreateAndUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.NcProcessToNextStatusRequestDTO;
import com.tiptech.tipqaservices.dto.NcProcessToNextStatusResponseDTO;
import com.tiptech.tipqaservices.dto.NcSerialClsListDTO;
import com.tiptech.tipqaservices.dto.NcSerialCreateListDTO;
import com.tiptech.tipqaservices.dto.NcSerialDispListDTO;
import com.tiptech.tipqaservices.dto.NcSerialMasterListResponseDTO;
import com.tiptech.tipqaservices.dto.NcSortApprovalRequestDTO;
import com.tiptech.tipqaservices.dto.NcTypeRequestDTO;
import com.tiptech.tipqaservices.dto.NcTypeResponseDTO;
import com.tiptech.tipqaservices.dto.NcTypesResponseDTO;
import com.tiptech.tipqaservices.dto.NclineCListDTO;
import com.tiptech.tipqaservices.dto.NclineClsListDTO;
import com.tiptech.tipqaservices.dto.NclineDListDTO;
import com.tiptech.tipqaservices.dto.NclineListDTO;
import com.tiptech.tipqaservices.dto.NonconformanceCleanupRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformanceDTO;
import com.tiptech.tipqaservices.dto.NonconformanceGetRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformanceLinkedCreateRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignNcRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignNcResponseDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.SimpleCodeRequestDTO;
import com.tiptech.tipqaservices.dto.StandardClosureRequestDTO;
import com.tiptech.tipqaservices.dto.StandardClosureResponseDTO;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.dto.ValidatePartNumberRequestDTO;
import com.tiptech.tipqaservices.dto.ValidatePartNumberResponseDTO;
import com.tiptech.tipqaservices.dto.ValidateSerialAllotmentResponseDTO;
import com.tiptech.tipqaservices.service.NonconformanceReportService;
import com.tiptech.tipqaservices.service.NonconformanceService;
import com.tiptech.tipqaservices.service.RecordLockingService;
import com.tiptech.tipqaservices.service.StandardClosureService;
import com.tiptech.tipqaservices.service.UserService;
import java.util.ArrayList;
import java.util.List;
import javax.servlet.ServletContext;
import javax.servlet.http.HttpServletRequest;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import static org.springframework.http.MediaType.APPLICATION_FORM_URLENCODED_VALUE;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

/**
 *
 * @author lgh
 */

@Controller(value = "NonconformanceController")
public class NonconformanceController {
    
    final static Logger logger = LogManager.getLogger(NonconformanceController.class);
    
    @Autowired
    private NonconformanceService nonconformanceService;
    
    @Autowired
    private NonconformanceReportService nonconformanceReportService;
    
    @Autowired
    private RecordLockingService recordLockingService;
    
    @Autowired
    private UserService userService;
    
    @Autowired
    private StandardClosureService standardClosureService;
    
    @Autowired
    private ServletContext context;
    
    @RequestMapping(value = "/Nonconformances/CreateFromLinked", method = RequestMethod.PUT)
    public @ResponseBody NonconformanceDTO createNonconformanceFromLinked(@RequestBody NonconformanceLinkedCreateRequestDTO aRequest) {
        try {
            return nonconformanceService.createNcFromOtherModule(aRequest);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            NonconformanceDTO response = new NonconformanceDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }        
    }
    
    @RequestMapping(value = "/Nonconformances/Create", method = RequestMethod.PUT)
    public @ResponseBody NonconformanceDTO createNonconformance(@RequestBody NonconformanceDTO aRequest) {
        try {
            return nonconformanceService.createNonconformance(aRequest);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            NonconformanceDTO response = new NonconformanceDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }        
    }
    
    @RequestMapping(value = "/Nonconformances/Update", method = RequestMethod.PUT)
    public @ResponseBody NonconformanceDTO updateNonconformance(@RequestBody NonconformanceDTO aRequest) {
        try {
            return nonconformanceService.updateNonconformance(aRequest);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            NonconformanceDTO response = new NonconformanceDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }        
    }
    
    @RequestMapping(value = "/Nonconformances/cleanup", method = RequestMethod.PUT)
    public @ResponseBody NonconformanceDTO cleanup(@RequestBody NonconformanceDTO aRequest, HttpServletRequest request) {
        NonconformanceDTO response = new NonconformanceDTO(); 
        try {
            UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
            userLoginRequestDTO.setLoginId(aRequest.getLoginId());
            userLoginRequestDTO.setBusinessUnit(aRequest.getBusinessUnit());
            userService.logout(userLoginRequestDTO, request.getRemoteHost(),context.getRealPath(""), EnumTypes.APPLICATION_ID.SFS.toString());
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }        
        try {
            response = nonconformanceService.updateNonconformance(aRequest);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }   
        try {
            recordLockingService.unLockRecord(aRequest.getNcsn(), "NC", aRequest.getLoginId(), aRequest.getBusinessUnit());
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }         
        return response;
    }    
    
    @RequestMapping(value = "/Nonconformances/unlockLogout", method = RequestMethod.PUT)
    public @ResponseBody NonconformanceDTO unlockLogout(@RequestBody NonconformanceDTO aRequest, HttpServletRequest request) {
        NonconformanceDTO response = new NonconformanceDTO(); 
        try {
            UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
            userLoginRequestDTO.setLoginId(aRequest.getLoginId());
            userLoginRequestDTO.setBusinessUnit(aRequest.getBusinessUnit());
            userService.logout(userLoginRequestDTO, request.getRemoteHost(),context.getRealPath(""), EnumTypes.APPLICATION_ID.SFS.toString());
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }         
        try {
            recordLockingService.unLockRecord(aRequest.getNcsn(), "NC", aRequest.getLoginId(), aRequest.getBusinessUnit());
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }         
        return response;
    }
    
    @RequestMapping(value = "/Nonconformances/Get", method = RequestMethod.PUT)
    public @ResponseBody NonconformanceDTO getNonconformance(@RequestBody NonconformanceGetRequestDTO aRequest) {
        try {
            return nonconformanceService.getNonconformance(aRequest);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            NonconformanceDTO response = new NonconformanceDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }        
    }
    
    @RequestMapping(value = "/Nonconformances/Lock", method = RequestMethod.PUT)
    public @ResponseBody RecordLockingResponseDTO lockNonconformance(@RequestBody NonconformanceGetRequestDTO aRequest) {
        try {
            return recordLockingService.lockRecord(aRequest.getNcsn(), "NC", aRequest.getLoginId(), aRequest.getBusinessUnit());
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            RecordLockingResponseDTO response = new RecordLockingResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }        
    }
    
    @RequestMapping(value = "/Nonconformances/Unlock", method = RequestMethod.PUT)
    public @ResponseBody RecordLockingResponseDTO unlockNonconformance(@RequestBody NonconformanceGetRequestDTO aRequest) {
        try {
            return recordLockingService.unLockRecord(aRequest.getNcsn(), "NC", aRequest.getLoginId(), aRequest.getBusinessUnit());
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            RecordLockingResponseDTO response = new RecordLockingResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }        
    }

    @RequestMapping(value = "/Nonconformances/ProcessToNextStatus", method = RequestMethod.PUT)
    public @ResponseBody NonconformanceDTO processToNextStatus(@RequestBody NonconformanceDTO aRequest) {
        try {
            return nonconformanceService.processToNextStatus(aRequest);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            NonconformanceDTO response = new NonconformanceDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }        
    }
    
    @RequestMapping(value = "/Nonconformances/getNcType", method = RequestMethod.PUT)
    public @ResponseBody NcType getNcType(@RequestBody NcTypeRequestDTO aRequest) {
        try {
            return nonconformanceService.getNcType(aRequest);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            //NcType response = new NcType();
            //response.setMessage("Service failed due to unexpected exception.");
            return null;
        }        
    }
    
    @RequestMapping(value = "/Nonconformances/DefectCodes", method = RequestMethod.PUT)
    public @ResponseBody List<DefectCodeResponseDTO> getDefectCodes(@RequestBody SimpleCodeRequestDTO aRequest) {
        try {
            return nonconformanceService.getNcDefectCodes(aRequest);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            List<DefectCodeResponseDTO> response = new ArrayList();
            response.add(new DefectCodeResponseDTO());
            response.get(0).setMessage("Service failed due to unexpected exception.");
            return null;
        }        
    }
    
    @RequestMapping(value = "/Nonconformances/DispositionCodes", method = RequestMethod.PUT)
    public @ResponseBody List<DispositionCodeResponseDTO> getDispositionCodes(@RequestBody SimpleCodeRequestDTO aRequest) {
        try {
            return nonconformanceService.getNcDispositionCodes(aRequest);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            List<DispositionCodeResponseDTO> response = new ArrayList();
            response.add(new DispositionCodeResponseDTO());
            response.get(0).setMessage("Service failed due to unexpected exception.");
            return null;
        }        
    }
    
    @RequestMapping(value = "/Nonconformances/DefectLocations", method = RequestMethod.PUT)
    public @ResponseBody List<DefectLocationResponseDTO> getDefectLocations(@RequestBody SimpleCodeRequestDTO aRequest) {
        try {
            return nonconformanceService.getNcDefectLocations(aRequest);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            List<DefectLocationResponseDTO> response = new ArrayList();
            response.add(new DefectLocationResponseDTO());
            response.get(0).setMessage("Service failed due to unexpected exception.");
            return null;
        }        
    }
    
    @RequestMapping(value = "/PortalNonconformances", method = RequestMethod.PUT)
    public @ResponseBody List<PortalNonconformanceResponseDTO> getPortalNonconformances(@RequestBody PortalRequestDTO req){
        try {
            return nonconformanceService.getPortalNonconformances(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            List<PortalNonconformanceResponseDTO> response = new ArrayList();
            response.add(new PortalNonconformanceResponseDTO());
            response.get(0).setMessage("Service failed due to unexpected exception.");
            //response.get(0).setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
    }
    //mwi 6/6/2016 #31965
    @RequestMapping(value = "/reverseNonconformance", method = RequestMethod.PUT)
    public @ResponseBody boolean reverseNonconformance(@RequestBody NonconformanceGetRequestDTO params){
        boolean response = false;
        try {
            response = nonconformanceService.reverseNonconformance(params);
        } catch (Exception e) {
            e.printStackTrace();
            logger.error(e.getMessage(), e);
        }
        return response;
    }
    //mwi 6/6/2016 #31965
    @RequestMapping(value = "/appendToNonconformance", method = RequestMethod.PUT)
    public @ResponseBody boolean appendToNonconformance(@RequestBody NonconformanceLinkedCreateRequestDTO params) {
        boolean response = false;
        try {
            response = nonconformanceService.appendToNonconformance(params);
        } catch (Exception e) {
            e.printStackTrace();
            logger.error(e.getMessage(), e);
        }   
        return response;
    }
    
    @RequestMapping(value = "/Nonconformances/getAvailableNcTypes", method = RequestMethod.PUT)
    public @ResponseBody List<NcTypeResponseDTO> getAvailableNcTypes(@RequestBody NcTypeRequestDTO request) {
        List<NcTypeResponseDTO> response = null;
        try {
            response =  nonconformanceService.getAvailableNcTypes(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ArrayList();
            response.add(new NcTypeResponseDTO());
            response.get(0).setMessage(e.getMessage());
        }
        return response;
    }
     
    @RequestMapping(value = "/nc/createOrUpdate", method = RequestMethod.PUT)
    public @ResponseBody NcCreateAndUpdateRequestDTO createOrUpdateNc(@RequestBody NcCreateAndUpdateRequestDTO req){
        NcCreateAndUpdateRequestDTO response = null;
        try {
            response = nonconformanceService.createOrUpdateNc(req);
        } catch (Exception e) {
            response = new NcCreateAndUpdateRequestDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/get", method = RequestMethod.PUT)
    public @ResponseBody NonconformanceDTO getNcRecord(@RequestBody NonconformanceGetRequestDTO aRequest) {
        try {
            return nonconformanceService.getNcRecord(aRequest);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            NonconformanceDTO response = new NonconformanceDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }        
    }
    
    @RequestMapping(value = "/nc/getNcTypes", method = RequestMethod.PUT)
    public @ResponseBody NcTypesResponseDTO getNcsTypes(@RequestBody NcBaseDTO req){
        NcTypesResponseDTO response = null;
        try {
            response = nonconformanceService.getNcTypesToCreate(req);
        } catch (Exception e) {
            response = new NcTypesResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/getNcSerialMasterList", method = RequestMethod.PUT)
    public @ResponseBody NcSerialMasterListResponseDTO getNcSerialMasterList(@RequestBody NcBaseDTO req){
        NcSerialMasterListResponseDTO response = null;
        try {
            response = nonconformanceService.getNcSerialMasterList(req);
        } catch (Exception e) {
            response = new NcSerialMasterListResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/saveDiscrepancy", method = RequestMethod.PUT)
    public @ResponseBody NclineListDTO saveDescripancyForNc(@RequestBody NclineListDTO req){
        NclineListDTO response = null;
        try {
            response = nonconformanceService.saveDiscrepancyForNc(req);
        } catch (Exception e) {
            response = new NclineListDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/getDefectCodesFromProcessCode", method = RequestMethod.PUT)
    public @ResponseBody GDefectCodesListDTO getDefectCodesFromProcessCode(@RequestBody GDefectCodeFromProcessCodeAndDefLocRequestDTO req){
        GDefectCodesListDTO response = null;
        try {
            response = nonconformanceService.getDefectCodesBasedOnProcCodeForNc(req);
        } catch (Exception e) {
            response = new GDefectCodesListDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/getDefectCodeBasedOnDefLocationForNc", method = RequestMethod.PUT)
    public @ResponseBody GDefectCodesListDTO getDefectCodeBasedOnDefLocationForNc(@RequestBody GDefectCodeFromProcessCodeAndDefLocRequestDTO req){
        GDefectCodesListDTO response = null;
        try {
            response = nonconformanceService.getDefectCodeBasedOnDefLocationForNc(req);
        } catch (Exception e) {
            response = new GDefectCodesListDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/validatePn", method = RequestMethod.PUT)
    public @ResponseBody ValidatePartNumberResponseDTO validatePn(@RequestBody ValidatePartNumberRequestDTO req){
        ValidatePartNumberResponseDTO response = null;
        try {
            response = nonconformanceService.validatePartNumber(req);
        } catch (Exception e) {
            response = new ValidatePartNumberResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/saveNcSerialCreate", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO saveNcSerialCreate(@RequestBody NcSerialCreateListDTO req){
        BaseDTO response = null;
        try {
            response = nonconformanceService.saveNcSerialCreatePerLetterPerTracebility(req);
        } catch (Exception e) {
            response = new BaseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/saveNcSerialDisp", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO saveNcSerialDisp(@RequestBody NcSerialDispListDTO req){
        BaseDTO response = null;
        try {
            response = nonconformanceService.saveNcSerialDispPerLetterPerTracebility(req);
        } catch (Exception e) {
            response = new BaseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/saveNcSerialCls", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO saveNcSerialCls(@RequestBody NcSerialClsListDTO req){
        BaseDTO response = null;
        try {
            response = nonconformanceService.saveNcSerialClsPerLetterPerTracebility(req);
        } catch (Exception e) {
            response = new BaseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/deleteNcSerialCreate", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO deleteNcSerialCreate(@RequestBody NcSerialCreateListDTO req){
        BaseDTO response = null;
        try {
            response = nonconformanceService.deleteNcSerialCreatePerLetterPerTracebility(req);
        } catch (Exception e) {
            response = new BaseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/deleteNcSerialDisp", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO deleteNcSerialDisp(@RequestBody NcSerialDispListDTO req){
        BaseDTO response = null;
        try {
            response = nonconformanceService.deleteNcSerialDispPerLetterPerTracebility(req);
        } catch (Exception e) {
            response = new BaseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/deleteNcSerialCls", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO deleteNcSerialDisp(@RequestBody NcSerialClsListDTO req){
        BaseDTO response = null;
        try {
            response = nonconformanceService.deleteNcSerialClsPerLetterPerTracebility(req);
        } catch (Exception e) {
            response = new BaseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/getNcSerialMasterFromNcSerialCreate", method = RequestMethod.PUT)
    public @ResponseBody NcSerialMasterListResponseDTO getNcSerialMasterFromNcSerialCreate(@RequestBody NcSerialCreateDTO req){
        NcSerialMasterListResponseDTO response = null;
        try {
            response = nonconformanceService.getNcSerialMasterFromNcSerialCreate(req);
        } catch (Exception e) {
            response = new NcSerialMasterListResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    
    @RequestMapping(value = "/nc/getNcSerialMasterFromNcSerialDisp", method = RequestMethod.PUT)
    public @ResponseBody NcSerialMasterListResponseDTO getNcSerialMasterFromNcSerialDisp(@RequestBody NcSerialCreateDTO req){
        NcSerialMasterListResponseDTO response = null;
        try {
            response = nonconformanceService.getNcSerialMasterFromNcSerialDisp(req);
        } catch (Exception e) {
            response = new NcSerialMasterListResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/getNcSerialMasterFromNcSerialCls", method = RequestMethod.PUT)
    public @ResponseBody NcSerialMasterListResponseDTO getNcSerialMasterFromNcSerialCls(@RequestBody NcSerialCreateDTO req){
        NcSerialMasterListResponseDTO response = null;
        try {
            response = nonconformanceService.getNcSerialMasterFromNcSerialCls(req);
        } catch (Exception e) {
            response = new NcSerialMasterListResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/validateSerialAllotment", method = RequestMethod.PUT)
    public @ResponseBody ValidateSerialAllotmentResponseDTO validateSerialAllotment(@RequestBody NcBaseDTO req){
        ValidateSerialAllotmentResponseDTO response = null;
        try {
            response = nonconformanceService.validateSerialAllotment(req);
        } catch (Exception e) {
            response = new ValidateSerialAllotmentResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/processToNextNcState", method = RequestMethod.PUT)
     public @ResponseBody NcProcessToNextStatusResponseDTO processToNextNcState(@RequestBody NcProcessToNextStatusRequestDTO req){
        NcProcessToNextStatusResponseDTO response = null;
        try {
            response = nonconformanceService.processToNextNcState(req);
        } catch (Exception e) {
            response = new NcProcessToNextStatusResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
     
    @RequestMapping(value = "/nc/saveCaCoForNc", method = RequestMethod.PUT)
    public @ResponseBody NclineCListDTO saveCaCoForNc(@RequestBody NclineCListDTO req){
        NclineCListDTO response = null;
        try {
            response = nonconformanceService.saveCaCoForNc(req);
        } catch (Exception e) {
            response = new NclineCListDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/saveDisposition", method = RequestMethod.PUT)
    public @ResponseBody NclineDListDTO saveNclineDForNc(@RequestBody NclineDListDTO req){
        NclineDListDTO response = null;
        try {
            response = nonconformanceService.saveNclineDForNc(req);
        } catch (Exception e) {
            response = new NclineDListDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/saveClosure", method = RequestMethod.PUT)
    public @ResponseBody NclineClsListDTO saveNclineClsForNc(@RequestBody NclineClsListDTO req){
        NclineClsListDTO response = null;
        try {
            response = nonconformanceService.saveNclinesClsForNc(req);
        } catch (Exception e) {
            response = new NclineClsListDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/getStandardClosure", method = RequestMethod.PUT)
    public @ResponseBody StandardClosureResponseDTO getStandardClosuresForNc(@RequestBody StandardClosureRequestDTO request){
        StandardClosureResponseDTO response = null;
        try {
            response = standardClosureService.getStandardClosures(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new StandardClosureResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }    
    
    @RequestMapping(value = "/nc/reassigNonconformance", method = RequestMethod.PUT)
    public @ResponseBody ReassignNcResponseDTO reassignNc(@RequestBody ReassignNcRequestDTO request){
        ReassignNcResponseDTO response = null;
        try {
            response = nonconformanceService.reassignNonconformance(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ReassignNcResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/validateAssignTo", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO validateAssignToDataForNc(@RequestBody NcBaseDTO request){
        BaseDTO response = null;
        try {
            response = nonconformanceService.validateAssignToData(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/getLoginidListForApprovalGroup", method = RequestMethod.PUT)
    public @ResponseBody ApprovalGroupResponseDTO getLoginidListForApprovalGroup(@RequestBody ApprovalGroupRequestDTO request){
        ApprovalGroupResponseDTO response = null;
        try {
            response = nonconformanceService.getApprovalGroupData(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ApprovalGroupResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/cleanup", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO ncCleanup(@RequestBody NonconformanceCleanupRequestDTO aRequest, HttpServletRequest request){
        BaseDTO response = null;
        
        //Save Identification action
        try {
            if(aRequest.getNonconformance() != null){
                NcCreateAndUpdateRequestDTO ncSaveRequest = new NcCreateAndUpdateRequestDTO();
                BeanUtils.copyProperties(aRequest, ncSaveRequest);   
                nonconformanceService.createOrUpdateNc(ncSaveRequest);
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
                
        //Save discrepancy data
        try {
            if(aRequest.getNcLineList()!= null){
                NclineListDTO saveDiscripanyRequest = new NclineListDTO();
                BeanUtils.copyProperties(aRequest, saveDiscripanyRequest);
                nonconformanceService.saveDiscrepancyForNc(saveDiscripanyRequest);
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception while saving Discripancy.");
        }
        
        //Save cause/corrective action data
        try {
            if(aRequest.getNcLineCList()!= null){
                NclineCListDTO saveCauseCaRequest = new NclineCListDTO();
                BeanUtils.copyProperties(aRequest, saveCauseCaRequest);
                nonconformanceService.saveCaCoForNc(saveCauseCaRequest);
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        
        //Save Disposition action data
        try {
            if(aRequest.getNcLineDList() != null){
                NclineDListDTO saveDispositionRequest = new NclineDListDTO();
                BeanUtils.copyProperties(aRequest, saveDispositionRequest);
                nonconformanceService.saveNclineDForNc(saveDispositionRequest);
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        
        //Save Closure data
        try {
            if(aRequest.getNcLineClsList() != null){
                NclineClsListDTO saveClosureRequest = new NclineClsListDTO();
                BeanUtils.copyProperties(aRequest, saveClosureRequest);
                nonconformanceService.saveNclinesClsForNc(saveClosureRequest);
            }
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        
        //Unlock the CA record
        try {
            recordLockingService.unLockRecord(aRequest.getNcsn(), "NC", aRequest.getLoginId(), aRequest.getBusinessUnit());
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        } 
        
                //Do logout
        try {
            UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
            userLoginRequestDTO.setLoginId(aRequest.getLoginId());
            userLoginRequestDTO.setBusinessUnit(aRequest.getBusinessUnit());
            userService.logout(userLoginRequestDTO, request.getRemoteHost(),context.getRealPath(""), EnumTypes.APPLICATION_ID.SQM.toString());
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response; 
    }  
    
    @RequestMapping(value = "/nc/createNcForViaCreateForm", method = RequestMethod.PUT)
    public @ResponseBody NcCreateAndUpdateRequestDTO createNcForViaCreateForm(@RequestBody NcCreateAndUpdateRequestDTO req){
        NcCreateAndUpdateRequestDTO response = null;
        try {
            response = nonconformanceService.createNcForViaCreateForm(req);
        } catch (Exception e) {
            response = new NcCreateAndUpdateRequestDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/ApprovalsList", method = RequestMethod.PUT)
    public @ResponseBody NcApprovalsListResponseDTO getNcApprovalsList(@RequestBody NcApprovalsListRequestDTO req){
        NcApprovalsListResponseDTO response = null;
        try {
            response = nonconformanceService.getNcApprovalsList(req);
        } catch (Exception e) {
            response = new NcApprovalsListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/createOrUpdateApproval", method = RequestMethod.PUT)
    public @ResponseBody NcProcessToNextStatusResponseDTO createNewNcApproval(@RequestBody NcProcessToNextStatusRequestDTO req){
        NcProcessToNextStatusResponseDTO response = null;
        try {
            response = nonconformanceService.createNewNcApproval(req);
        } catch (Exception e) {
            response = new NcProcessToNextStatusResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "nc/saveUpdateApprovalComments", method = RequestMethod.PUT)
    public @ResponseBody NCApprovalCommentsResponseDTO saveUpdateApprovalComments(@RequestBody NCApprovalCommentsRequestDTO req){
        NCApprovalCommentsResponseDTO response = null;
        try {
            response = nonconformanceService.saveUpdateApprovalComments(req);
        } catch (Exception e) {
            response = new NCApprovalCommentsResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "nc/sortApprovals", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO sortApprovals(@RequestBody NcSortApprovalRequestDTO req){
        BaseDTO response = null;
        try {
            response = nonconformanceService.sortApprovals(req);
        } catch (Exception e) {
            response = new BaseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "nc/getNextStatusAssignTo", method = RequestMethod.PUT)
    public @ResponseBody ApprovalGroupResponseDTO getNextStatusAssignTo(@RequestBody NcProcessToNextStatusRequestDTO req){
        ApprovalGroupResponseDTO response = null;
        try {
            response = nonconformanceService.getNextStatusAssignTo(req);
        } catch (Exception e) {
            response = new ApprovalGroupResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage("Unable to get auto assign information for the next status.");
        }
        return response;
    }
    
    @RequestMapping(value = "/nc/getReport", consumes=APPLICATION_FORM_URLENCODED_VALUE, method=RequestMethod.POST)
    public ResponseEntity<byte[]> downloadReport(@ModelAttribute NcBaseDTO req) {
        try {

            ReportResponseDTO attachment = nonconformanceReportService.generateNcReport(req);
            
            byte[] contents = attachment.getAttachment();
            
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
            String filename = attachment.getFilename();
            headers.setContentDispositionFormData("attachment", filename);
            headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
            ResponseEntity<byte[]> response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            ResponseEntity<byte[]> response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            //response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
    @RequestMapping(value = "nc/pwAdmin", method = RequestMethod.PUT)
    public @ResponseBody ncPwAdminResponseDTO getPwAdmin(@RequestBody pwAdminRequestDTO req){
        ncPwAdminResponseDTO response = null;
        try {
            response = nonconformanceService.getPwAdmin(req);
        } catch (Exception e) {
            response = new ncPwAdminResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
}
