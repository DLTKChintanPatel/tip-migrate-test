/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.QueryRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignSiRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignSiResponseDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.SaveSourceInspectionRowRequestDTO;
import com.tiptech.tipqaservices.dto.SaveSourceInspectionRowResponseDTO;
import com.tiptech.tipqaservices.dto.SiCreateBeginRequestDTO;
import com.tiptech.tipqaservices.dto.SiCreateBeginResponseDTO;
import com.tiptech.tipqaservices.dto.SiCreateRequestDTO;
import com.tiptech.tipqaservices.dto.SiCreateResponseDTO;
import com.tiptech.tipqaservices.dto.SiIdentificationRequestDTO;
import com.tiptech.tipqaservices.dto.SiIdentificationResponseDTO;
import com.tiptech.tipqaservices.dto.SiInitiateRequestDTO;
import com.tiptech.tipqaservices.dto.SiInitiateResponseDTO;
import com.tiptech.tipqaservices.dto.SiListRequestDTO;
import com.tiptech.tipqaservices.dto.SiListResponseDTO;
import com.tiptech.tipqaservices.dto.SiPwAdminResponseDTO;
import com.tiptech.tipqaservices.dto.SiRecordsRequestDTO;
import com.tiptech.tipqaservices.dto.SiRecordsResponseDTO;
import com.tiptech.tipqaservices.dto.SiStdLinesRequestDTO;
import com.tiptech.tipqaservices.dto.SiStdLinesResponseDTO;
import com.tiptech.tipqaservices.service.SourceInspectionService;
import javax.servlet.http.HttpServletRequest;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.service.RecordLockingService;
import com.tiptech.tipqaservices.service.SourceInspectionReportService;
import com.tiptech.tipqaservices.service.UserService;
import javax.servlet.ServletContext;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import static org.springframework.http.MediaType.APPLICATION_FORM_URLENCODED_VALUE;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ModelAttribute;

/**
 *
 * @author Anand
 */

@RestController(value = "SourceInspectionController")
public class SourceInspectionController {
    
    @Autowired
    private ServletContext context;
    
    @Autowired
    private SourceInspectionService sourceInspectionService;
    
    @Autowired
    private SourceInspectionReportService sourceInspectionReportService;
    

    @Autowired
    private UserService userService;
    
    @Autowired
    private RecordLockingService recordLockingService;
    
    final static Logger logger = LogManager.getLogger(SourceInspectionController.class);
    
    @RequestMapping(value = "/Si/querySIList", method = RequestMethod.PUT)
    public @ResponseBody SiListResponseDTO querySiList(@RequestBody QueryRequestDTO req){
        SiListResponseDTO response = null;
        try {
            response = sourceInspectionService.querySiList(req);
        } catch (Exception e) {
            response = new SiListResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    // TODO Remove
    @RequestMapping(value = "/Si/list", method = RequestMethod.PUT)
    public @ResponseBody SiListResponseDTO getSiList(@RequestBody SiListRequestDTO req){
        SiListResponseDTO response = null;
        try {
            response = sourceInspectionService.getSiList(req);
        } catch (Exception e) {
            response = new SiListResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    @RequestMapping(value = "/Si/createBegin", method = RequestMethod.PUT)
    public @ResponseBody SiCreateBeginResponseDTO getSiconfig(@RequestBody SiCreateBeginRequestDTO req){
        SiCreateBeginResponseDTO response = null;
        try {
            response = sourceInspectionService.getSiconfig(req);
        } catch (Exception e) {
            response = new SiCreateBeginResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/Si/create", method = RequestMethod.PUT)
    public @ResponseBody SiCreateResponseDTO siCreate(@RequestBody SiCreateRequestDTO req){
        SiCreateResponseDTO response = null;
        try {
            response = sourceInspectionService.SiCreate(req);
        } catch (Exception e) {
            response = new SiCreateResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/Si/getSIRecords", method = RequestMethod.PUT)
    public @ResponseBody SiRecordsResponseDTO getSIRecord(@RequestBody SiRecordsRequestDTO req){
        SiRecordsResponseDTO response = null;
        try {
            response = sourceInspectionService.getSIRecord(req);
        } catch (Exception e) {
            response = new SiRecordsResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/Si/getSiIdentification", method = RequestMethod.PUT)
    public @ResponseBody SiIdentificationResponseDTO getInspectionRecord(@RequestBody SiIdentificationRequestDTO req){
        SiIdentificationResponseDTO response = null;
        try {
            response = sourceInspectionService.getSiIdentification(req);
        } catch (Exception e) {
            response = new SiIdentificationResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/Si/criteriaInitiate", method = RequestMethod.PUT)
    public @ResponseBody SiInitiateResponseDTO getSiInitiationParam(@RequestBody SiInitiateRequestDTO req){
        SiInitiateResponseDTO response = null;
        try {
            response = sourceInspectionService.SiCritInitiate(req);
        } catch (Exception e) {
            response = new SiInitiateResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/Si/save", method = RequestMethod.PUT)
    public SaveSourceInspectionRowResponseDTO ipInspectionSave(@RequestBody SaveSourceInspectionRowRequestDTO req){
         SaveSourceInspectionRowResponseDTO response = null;
        try {
            response = sourceInspectionService.saveInspectionRow(req);
        } catch (Throwable th) {
            response = new SaveSourceInspectionRowResponseDTO();
            System.out.println(req.toString());
            logger.error(th.getMessage(), th);
            th.printStackTrace();
            response.setMessage("Service failed due to unexpected exception."); 
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/Si/reassigSi", method = RequestMethod.PUT)
    public @ResponseBody ReassignSiResponseDTO reassignSi(@RequestBody ReassignSiRequestDTO request){
        ReassignSiResponseDTO response = null;
        try {
            response = sourceInspectionService.reassignSi(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ReassignSiResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/Si/standardText", method = RequestMethod.PUT)
    public @ResponseBody SiStdLinesResponseDTO reassignCorrectiveAction(@RequestBody SiStdLinesRequestDTO req){
        SiStdLinesResponseDTO response = null;
        try {
            response = sourceInspectionService.getStandardText(req);
        } catch (Exception e) {
            response = new SiStdLinesResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
            
    @RequestMapping(value = "/Si/cleanup", method = RequestMethod.PUT)
    public SaveSourceInspectionRowRequestDTO ipInspectionCleanup(@RequestBody SaveSourceInspectionRowRequestDTO req, HttpServletRequest request){
        try {
            UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
            userLoginRequestDTO.setLoginId(req.getLoginId());
            userLoginRequestDTO.setBusinessUnit(req.getBusinessUnit());
            userService.logout(userLoginRequestDTO, request.getRemoteHost(),context.getRealPath(""),EnumTypes.APPLICATION_ID.SFS.toString());
        } catch (Throwable th) {
            System.out.println(req.toString());
            logger.error(th.getMessage(), th);
            th.printStackTrace();
            req.setMessage("Service failed due to unexpected exception."); 
            req.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        try {
            sourceInspectionService.saveInspectionRow(req);
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            th.printStackTrace();
            req.setMessage("Service failed due to unexpected exception."); 
            req.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return req;
    }
    
    @RequestMapping(value = "/Si/lock", method = RequestMethod.PUT)
    public @ResponseBody RecordLockingResponseDTO lockAudit(@RequestBody SiIdentificationRequestDTO aRequest) {
        try {
            return recordLockingService.lockRecord(aRequest.getRisn(), "RI", aRequest.getWhoModified(), aRequest.getBusinessUnit());
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            RecordLockingResponseDTO response = new RecordLockingResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }        
    }
    
    @RequestMapping(value = "/Si/unlock", method = RequestMethod.PUT)
    public @ResponseBody RecordLockingResponseDTO unlockSiInspection(@RequestBody SiIdentificationRequestDTO aRequest) {
        try {
            return recordLockingService.unLockRecord(aRequest.getRisn(), "RI", aRequest.getWhoModified(), aRequest.getBusinessUnit());
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            RecordLockingResponseDTO response = new RecordLockingResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }        
    }
    
    @RequestMapping(value = "/Si/unlockLogout", method = RequestMethod.PUT)
    public @ResponseBody RecordLockingResponseDTO siInspectionUnlockLogout(@RequestBody SiIdentificationRequestDTO aRequest, HttpServletRequest request) {
        RecordLockingResponseDTO response = null;
        try {
            response = unlockSiInspection(aRequest);
            UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
            userLoginRequestDTO.setLoginId(aRequest.getWhoModified());
            userLoginRequestDTO.setBusinessUnit(aRequest.getBusinessUnit());
            userService.logout(userLoginRequestDTO, request.getRemoteHost(),context.getRealPath(""), EnumTypes.APPLICATION_ID.SQM.toString());
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RecordLockingResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }        
        return response;   
    }
    
    @RequestMapping(value = "/si/getReport", consumes=APPLICATION_FORM_URLENCODED_VALUE, method=RequestMethod.POST)
    public ResponseEntity<byte[]> downloadReport(@ModelAttribute SiIdentificationRequestDTO req) {
        try {

            ReportResponseDTO attachment = sourceInspectionReportService.generateAuditProcessReport(req);
            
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
    
    @RequestMapping(value = "si/pwAdmin", method = RequestMethod.PUT)
    public @ResponseBody SiPwAdminResponseDTO getPwAdmin(@RequestBody pwAdminRequestDTO req){
        SiPwAdminResponseDTO response = null;
        try {
            response = sourceInspectionService.getPwAdmin(req);
        } catch (Exception e) {
            response = new SiPwAdminResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
}
