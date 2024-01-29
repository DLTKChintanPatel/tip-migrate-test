//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.domain.IpFirstReceipt;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.IpToolUsageDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.DeleteInspectionRowRequestDTO;
import com.tiptech.tipqaservices.dto.IPInstructionsListRequestDTO;
import com.tiptech.tipqaservices.dto.IPInstructionsListResponseDTO;
import com.tiptech.tipqaservices.dto.InsertCommonCriteriaRequestDTO;
import com.tiptech.tipqaservices.dto.InsertCommonCriteriaResponseDTO;
import com.tiptech.tipqaservices.dto.InspectionListingRequestDTO;
import com.tiptech.tipqaservices.dto.InspectionMemoRequestDTO;
import com.tiptech.tipqaservices.dto.InspectionResponseDTO;
import com.tiptech.tipqaservices.dto.IpToolUsageSaveResponseDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.SaveInspectionRowRequestDTO;
import com.tiptech.tipqaservices.service.InspectionService;
import org.apache.commons.lang.StringUtils;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.LogManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;
import com.tiptech.tipqaservices.service.RecordLockingService;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.service.IpToolUsageService;
import com.tiptech.tipqaservices.service.UserService;
import org.springframework.web.bind.annotation.ResponseBody;
import javax.servlet.ServletContext;
import javax.servlet.http.HttpServletRequest;



@RestController(value = "IPInspectionController")
public class IPInspectionController {

    @Autowired
    private ServletContext context;
    
    final static Logger logger = LogManager.getLogger(IPInspectionController.class);
    
    @Autowired
    InspectionService inspectionService;

    @Autowired
    private RecordLockingService recordLockingService;
    
    @Autowired
    private UserService userService;
    
    @Autowired
    private IpToolUsageService ipToolUsageService;
    
    @RequestMapping(value = "/IPInspection", method = RequestMethod.PUT)
    public InspectionResponseDTO ipInspection(@RequestBody InspectionListingRequestDTO req){
        InspectionResponseDTO inspectionResponseDTO = null;
        try {
            if(req.validate()) {
                inspectionResponseDTO = inspectionService.getInspectionDTO(req);
            }
        } catch (Throwable th) {
            System.out.println(req.toString());
            logger.error("Exception Occurred : " + th.getMessage(), th);
            String message = StringUtils.isNotEmpty(th.getMessage()) ? th.getMessage() : th.getClass().getName();
            inspectionResponseDTO = new InspectionResponseDTO();
            inspectionResponseDTO.setMessage(message);
            inspectionResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            /**
            if (th.getMessage() != null && th.getMessage().startsWith("USETHISMESSAGE:")) {
                String message = th.getMessage().replaceAll("USETHISMESSAGE:", "");
                inspectionResponseDTO.setMessage(message);
            } else {
                inspectionResponseDTO.setMessage("Service failed due to unexpected exception.");
            }
            */
        }
        return inspectionResponseDTO;
    }

    @RequestMapping(value = "/IPInspection/memotext", method = RequestMethod.PUT)
    public MemoResponseDTO ipInspectionMemoText(@RequestBody InspectionMemoRequestDTO req){
        MemoResponseDTO memoResponseDTO = null;
        try {
            memoResponseDTO = inspectionService.getMemoText(req);
            
        } catch (Throwable th) {
            System.out.println(req.toString());
            logger.error(th.getMessage(), th);
            memoResponseDTO = new MemoResponseDTO();
            memoResponseDTO.setMessage("Service failed due to unexpected exception.");
            memoResponseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return memoResponseDTO;
    }
    
    @RequestMapping(value = "/IPInspection/instructionslist", method = RequestMethod.PUT)
    public IPInstructionsListResponseDTO ipInspectionInstructionsList(@RequestBody IPInstructionsListRequestDTO req){
        IPInstructionsListResponseDTO response = null;
        try {
            response = inspectionService.getMemoTextlist(req);            
        } catch (Throwable th) {
            System.out.println(req.toString());
            logger.error(th.getMessage(), th);
            response = new IPInstructionsListResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/IPInspection/delete", method = RequestMethod.PUT)
    public DeleteInspectionRowRequestDTO ipInspectionDelete(@RequestBody DeleteInspectionRowRequestDTO req){
        try {
            inspectionService.deleteInspectionRow(req);
        } catch (Throwable th) {
            System.out.println(req.toString());
            logger.error(th.getMessage(), th);
            req.setMessage("Service failed due to unexpected exception."); 
            req.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return req;
    }

    @RequestMapping(value = "/IPInspection/save", method = RequestMethod.PUT)
    public SaveInspectionRowRequestDTO ipInspectionSave(@RequestBody SaveInspectionRowRequestDTO req){
        try {
            inspectionService.saveInspectionRow(req);
        } catch (Throwable th) {
            logger.error("Exception Occurred : " + th.getMessage(), th);
            String message = StringUtils.isNotEmpty(th.getMessage()) ? th.getMessage() : th.getClass().getName();
            th.printStackTrace();
            req.setMessage(message); 
            req.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return req;
    }
    
    @RequestMapping(value = "/IPInspection/cleanup", method = RequestMethod.PUT)
    public SaveInspectionRowRequestDTO ipInspectionCleanup(@RequestBody SaveInspectionRowRequestDTO req, HttpServletRequest request){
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
            inspectionService.saveInspectionRow(req);
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            th.printStackTrace();
            req.setMessage("Service failed due to unexpected exception."); 
            req.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return req;
    }
    
    @RequestMapping(value = "/Inspection/Unlock", method = RequestMethod.PUT)
    public @ResponseBody RecordLockingResponseDTO unlockInspection(@RequestBody SaveInspectionRowRequestDTO aRequest) {
        try {
            logger.debug("Lock has been removed succesfully on closing the Browser."); 
            return recordLockingService.unLockRecord(aRequest.getIpsn(), "IP", aRequest.getLoginId(), aRequest.getBusinessUnit());
             
        } catch (Exception th) {
            System.out.println(aRequest.toString());
            logger.error(th.getMessage(), th);
            RecordLockingResponseDTO response = new RecordLockingResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ th.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }        
    }


    @RequestMapping(value = "/IPInspection/insertcommoncriteria", method = RequestMethod.PUT)
    public InsertCommonCriteriaResponseDTO ipInspectionInsertCommonCriteria(@RequestBody InsertCommonCriteriaRequestDTO req){
        InsertCommonCriteriaResponseDTO resp;
        try {
            resp = inspectionService.insertCommonCriteria(req);
        } catch (Throwable th) {
            System.out.println(req.toString());
            logger.error(th.getMessage(), th);
            resp = new InsertCommonCriteriaResponseDTO();
            resp.setMessage("Service failed due to unexpected exception."); 
            resp.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return resp;
    }

    @RequestMapping(value = "/IPInspection/saveTool", method = RequestMethod.PUT)
    public IpToolUsageSaveResponseDTO ipSaveTool(@RequestBody IpToolUsageDTO req){
        IpToolUsageSaveResponseDTO resp;
        try {
            resp = ipToolUsageService.saveTool(req);
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            resp = new IpToolUsageSaveResponseDTO();
            resp.setMessage("Service failed due to unexpected exception."); 
            resp.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return resp;   
    }
    
    @RequestMapping(value = "/IPInspection/deleteTool", method = RequestMethod.PUT)
    public BaseDTO ipDeleteTool(@RequestBody IpToolUsageDTO req){
        BaseDTO resp = new BaseDTO();
        try {
            ipToolUsageService.deleteTool(req);
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            resp = new BaseDTO();
            resp.setMessage("Service failed due to unexpected exception."); 
            resp.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return resp;   
    }
    
    @RequestMapping(value = "/IPInspection/writeFAIRecord", method = RequestMethod.PUT)
    public BaseDTO writeFAIRecord(@RequestBody IpFirstReceipt req){
        BaseDTO response = new BaseDTO();
        try {
            inspectionService.writeFAIRecord(req);
        } catch (Throwable th) {
            logger.error(th.getMessage(), th);
            response = new BaseDTO();
            response.setMessage("Service failed due to an unexpected exception.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
