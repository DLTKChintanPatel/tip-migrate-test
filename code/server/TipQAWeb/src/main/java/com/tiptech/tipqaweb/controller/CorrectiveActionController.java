/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.domain.CaType;
import com.tiptech.tipqadatamodel.dto.CAApprovalCommentsRequestDTO;
import com.tiptech.tipqadatamodel.dto.CAApprovalCommentsResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaCreateOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaCreateOrUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaFactoryCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaFactoryCodeResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaTypesRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaTypesResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartNumberResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierLetterDistributionRequestDTO;
import com.tiptech.tipqadatamodel.dto.caPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.CASortApprovalRequestDTO;
import com.tiptech.tipqaservices.dto.CASortApprovalResponseDTO;
import com.tiptech.tipqaservices.dto.CaApprovalsListRequestDTO;
import com.tiptech.tipqaservices.dto.CaApprovalsListResponseDTO;
import com.tiptech.tipqaservices.dto.CaBaseDTO;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import com.tiptech.tipqaservices.dto.CaListRequestDTO;
import com.tiptech.tipqaservices.dto.CaListResponseDTO;
import com.tiptech.tipqaservices.dto.PartNumberRequestDTO;
import com.tiptech.tipqaservices.dto.CaProcessRequestDTO;
import com.tiptech.tipqaservices.dto.CaProcessResponseDTO;
import com.tiptech.tipqaservices.dto.CaStdLinesRequestDTO;
import com.tiptech.tipqaservices.dto.CaStdLinesResponseDTO;
import com.tiptech.tipqaservices.dto.CalineCaCoListDTO;
import com.tiptech.tipqaservices.dto.CalineClsListDTO;
import com.tiptech.tipqaservices.dto.CalineDListDTO;
import com.tiptech.tipqaservices.dto.CorrectiveActionRequestDTO;
import com.tiptech.tipqaservices.dto.CorrectiveActionResponseDTO;
import com.tiptech.tipqaservices.dto.CaTaskPlanListDTO;
import com.tiptech.tipqaservices.dto.CaTaskPlanRequestDTO;
import com.tiptech.tipqaservices.dto.CaTaskPlanTemplateDTO;
import com.tiptech.tipqaservices.dto.CaTaskPlanTemplateResponseDTO;
import com.tiptech.tipqaservices.dto.CaTaskPlanTemplateRequestDTO;
import com.tiptech.tipqaservices.dto.CaTaskPlanUpdateDTO;
import com.tiptech.tipqaservices.dto.CaTypesForAmRequestDTO;
import com.tiptech.tipqaservices.dto.CorrectiveActionCleanupRequestDTO;
import com.tiptech.tipqaservices.dto.CreateLinkedCAFromAMRequestDTO;
import com.tiptech.tipqaservices.dto.QueryRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignCaRequestDTO;
import com.tiptech.tipqaservices.dto.ReassignCaResponseDTO;
import com.tiptech.tipqaservices.dto.RecordLockingRequestDTO;
import com.tiptech.tipqaservices.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.dto.ValidateApprovedGrpRequestDTO;
import com.tiptech.tipqaservices.dto.ValidateApprovedGrpResponseDTO;
import com.tiptech.tipqaservices.service.ApprovalGroupService;
import com.tiptech.tipqaservices.service.CorrectiveActionReportService;
import com.tiptech.tipqaservices.service.CorrectiveActionService;
import com.tiptech.tipqaservices.service.RecordLockingService;
import com.tiptech.tipqaservices.service.UserService;
import static com.tiptech.tipqaweb.controller.SupplierPerformanceController.logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;
import javax.servlet.ServletContext;
import javax.servlet.http.HttpServletRequest;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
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
@RestController(value = "CorrectiveActionController")
public class CorrectiveActionController {
    
    final static Logger logger = LogManager.getLogger(CorrectiveActionController.class);
    
    @Autowired
    private CorrectiveActionService correctiveActionService;
    
    @Autowired
    private CorrectiveActionReportService correctiveActionReportService;
    
    @Autowired
    ServletContext context;
    
    @Autowired
    private UserService userService;
    
    @Autowired
    private RecordLockingService recordLockingService;
    
    @Autowired
    private ApprovalGroupService approvalGroupService;
    
    @RequestMapping(value = "/ca/queryCAList", method = RequestMethod.PUT)
    public @ResponseBody CaListResponseDTO queryCAList(@RequestBody QueryRequestDTO req){
        CaListResponseDTO response = null;
        try {
            response = correctiveActionService.queryCAList(req);
        } catch (Exception e) {
            response = new CaListResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    // TODO Remove
    @RequestMapping(value = "/ca/list", method = RequestMethod.PUT)
    public @ResponseBody CaListResponseDTO getCAList(@RequestBody CaListRequestDTO req){
        CaListResponseDTO response = null;
        try {
            response = correctiveActionService.getCAList(req);
        } catch (Exception e) {
            response = new CaListResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "ca/ApprovalsList", method = RequestMethod.PUT)
    public @ResponseBody CaApprovalsListResponseDTO getCAApprovalsList(@RequestBody CaApprovalsListRequestDTO req){
        CaApprovalsListResponseDTO response = null;
        try {
            response = correctiveActionService.getCAApprovalsList(req);
        } catch (Exception e) {
            response = new CaApprovalsListResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/get", method = RequestMethod.PUT)
    public @ResponseBody CorrectiveActionResponseDTO getCA(@RequestBody CorrectiveActionRequestDTO req){
        CorrectiveActionResponseDTO response = null;
        try {
            response = correctiveActionService.getCorrectiveAction(req);
        } catch (Exception e) {
            response = new CorrectiveActionResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/getCaTypes", method = RequestMethod.PUT)
    public @ResponseBody CaTypesResponseDTO getCaTypes(@RequestBody CaTypesRequestDTO req){
        CaTypesResponseDTO response = null;
        try {
            response = correctiveActionService.getCaTypesToCreate(req);
        } catch (Exception e) {
            response = new CaTypesResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/getCATypesToGenerateCAFromAM", method = RequestMethod.PUT)
    public @ResponseBody CaTypesResponseDTO getCATypesToGenerateCAFromAM(@RequestBody CaTypesForAmRequestDTO req){
        CaTypesResponseDTO response = null;
        try {
            response = correctiveActionService.getCATypesToGenerateCAFromAM(req);
        } catch (Exception e) {
            response = new CaTypesResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/getCaTaskPlan", method = RequestMethod.PUT)
    public @ResponseBody CaTaskPlanListDTO getCaTaskPlan(@RequestBody CaTaskPlanRequestDTO req){
        CaTaskPlanListDTO response = null;
        try {
            response = correctiveActionService.getCaTaskPlan(req);
        } catch (Exception e) {
            response = new CaTaskPlanListDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(),e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/getCaTaskPlanTemplate", method = RequestMethod.PUT)
    public @ResponseBody CaTaskPlanTemplateDTO getCaTaskPlanTemplate(@RequestBody CaTaskPlanTemplateRequestDTO req){
        CaTaskPlanTemplateDTO response = new CaTaskPlanTemplateDTO();
        List<CaTaskPlanTemplateResponseDTO> taskPlans = null;
        try {
            taskPlans = correctiveActionService.getTaskPlanTemplate(req);
            response.setTaskPlanTemplates(taskPlans);
        } catch (Exception e) {
            response = new CaTaskPlanTemplateDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(),e);
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/validateAndGetPart", method = RequestMethod.PUT)
    public @ResponseBody PartNumberResponseDTO getCaPartNumber(@RequestBody PartNumberRequestDTO req){
        PartNumberResponseDTO response = null;
        try {
            response = correctiveActionService.getPartNumber(req);
        } catch (Exception e) {
            response = new PartNumberResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/createOrUpdate", method = RequestMethod.PUT)
    public @ResponseBody CaCreateOrUpdateResponseDTO createOrUpdate(@RequestBody CaCreateOrUpdateRequestDTO req){
        CaCreateOrUpdateResponseDTO response = null;
        try {
            response = correctiveActionService.createOrUpdate(req);
        } catch (Exception e) {
            response = new CaCreateOrUpdateResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/saveDiscrepancy", method = RequestMethod.PUT)
    public @ResponseBody CalineDListDTO saveDiscrepancy(@RequestBody CalineDListDTO req){
        CalineDListDTO response = null;
        try {
            response = correctiveActionService.saveDiscrepancy(req);
        } catch (Exception e) {
            response = new CalineDListDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/saveTaskPlans", method = RequestMethod.PUT)
    public @ResponseBody CaTaskPlanListDTO saveTaskPlans(@RequestBody CaTaskPlanUpdateDTO req){
        CaTaskPlanListDTO response = null;
        try {
            response = correctiveActionService.updateCaTaskPlan(req);
        } catch (Exception e) {
            response = new CaTaskPlanListDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/saveCauseCorrectiveAction", method = RequestMethod.PUT)
    public @ResponseBody CalineCaCoListDTO saveCauseCorrectiveAction(@RequestBody CalineCaCoListDTO req){
        CalineCaCoListDTO response = null;
        try {
            response = correctiveActionService.saveCauseCorrectiveAction(req);
        } catch (Exception e) {
            response = new CalineCaCoListDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/saveClosure", method = RequestMethod.PUT)
    public @ResponseBody CalineClsListDTO saveClosure(@RequestBody CalineClsListDTO req){
        CalineClsListDTO response = null;
        try {
            response = correctiveActionService.saveClosure(req);
        } catch (Exception e) {
            response = new CalineClsListDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/processCa", method = RequestMethod.PUT)
    public @ResponseBody CaProcessResponseDTO processToNextCaState(@RequestBody CaProcessRequestDTO req){
        CaProcessResponseDTO response = null;
        try {
            response = correctiveActionService.processToNextCaState(req);
        } catch (Exception e) {
            response = new CaProcessResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/validateApprovedGrp", method = RequestMethod.PUT)
    public @ResponseBody ValidateApprovedGrpResponseDTO validateApprovedGrp(@RequestBody ValidateApprovedGrpRequestDTO req){
        ValidateApprovedGrpResponseDTO response = null;
        try {
            response = approvalGroupService.validateApprovedGrp(req);
        } catch (Exception e) {
            response = new ValidateApprovedGrpResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/createOrUpdateApproval", method = RequestMethod.PUT)
    public @ResponseBody CaProcessResponseDTO createNewCAApproval(@RequestBody CaProcessRequestDTO req){
        CaProcessResponseDTO response = null;
        try {
            response = correctiveActionService.createNewCAApproval(req);
        } catch (Exception e) {
            response = new CaProcessResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/reassigCorrectiveAction", method = RequestMethod.PUT)
    public @ResponseBody ReassignCaResponseDTO reassignCaRecord(@RequestBody ReassignCaRequestDTO request){
        ReassignCaResponseDTO response = null;
        try {
            response = correctiveActionService.reassignCaRecord(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ReassignCaResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/standardText", method = RequestMethod.PUT)
    public @ResponseBody CaStdLinesResponseDTO reassignCorrectiveAction(@RequestBody CaStdLinesRequestDTO req){
        CaStdLinesResponseDTO response = null;
        try {
            response = correctiveActionService.getStandardText(req);
        } catch (Exception e) {
            response = new CaStdLinesResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "ca/saveUpdateApprovalComments", method = RequestMethod.PUT)
    public @ResponseBody CAApprovalCommentsResponseDTO saveUpdateApprovalComments(@RequestBody CAApprovalCommentsRequestDTO req){
        CAApprovalCommentsResponseDTO response = null;
        try {
            response = correctiveActionService.saveUpdateApprovalComments(req);
        } catch (Exception e) {
            response = new CAApprovalCommentsResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "ca/sortApprovals", method = RequestMethod.PUT)
    public @ResponseBody CASortApprovalResponseDTO sortApprovals(@RequestBody CASortApprovalRequestDTO req){
        CASortApprovalResponseDTO response = null;
        try {
            response = correctiveActionService.sortApprovals(req);
        } catch (Exception e) {
            response = new CASortApprovalResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/unlock", method = RequestMethod.PUT)
    public @ResponseBody RecordLockingResponseDTO unlockCorrectiveAction(@RequestBody RecordLockingRequestDTO aRequest) {
        try {
            return recordLockingService.unLockRecord(aRequest.getLockSN(), "CA", aRequest.getLoginId(), aRequest.getBusinessUnit());
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            RecordLockingResponseDTO response = new RecordLockingResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }        
    }
   
    @RequestMapping(value = "/ca/lock", method = RequestMethod.PUT)
    public @ResponseBody RecordLockingResponseDTO lockCorrectiveAction(@RequestBody RecordLockingRequestDTO aRequest) {
        try {
            return recordLockingService.lockRecord(aRequest.getLockSN(), "CA", aRequest.getLoginId(), aRequest.getBusinessUnit());
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            RecordLockingResponseDTO response = new RecordLockingResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }        
    }
    
    @RequestMapping(value = "/ca/cleanup", method = RequestMethod.PUT)
    public @ResponseBody CaCreateOrUpdateResponseDTO correctiveActionCleanup(@RequestBody CorrectiveActionCleanupRequestDTO aRequest, HttpServletRequest request) {
        CaCreateOrUpdateResponseDTO response = null;
        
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
        
        //Save corrective action
        try {
            CaCreateOrUpdateRequestDTO caSaveRequest = new CaCreateOrUpdateRequestDTO();
            BeanUtils.copyProperties(aRequest, caSaveRequest);
            correctiveActionService.createOrUpdate(caSaveRequest);
        } catch (Exception e) {
            response = new CaCreateOrUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        
        //Save discrepancy data
        try {
            if(aRequest.getCaLineDList() != null){
                CalineDListDTO saveDiscripanyRequest = new CalineDListDTO();
                BeanUtils.copyProperties(aRequest, saveDiscripanyRequest);
                correctiveActionService.saveDiscrepancy(saveDiscripanyRequest);
            }
        } catch (Exception e) {
            response = new CaCreateOrUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        
        //Save cause/corrective action data
        try {
            if(aRequest.getCalineCaCoList() != null){
                CalineCaCoListDTO saveCauseCaRequest = new CalineCaCoListDTO();
                BeanUtils.copyProperties(aRequest, saveCauseCaRequest);
                correctiveActionService.saveCauseCorrectiveAction(saveCauseCaRequest);
            }
        } catch (Exception e) {
            response = new CaCreateOrUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        
        //Save closure data
        try {
            if(aRequest.getCalineClsList()!= null){
                CalineClsListDTO saveCaClosureRequest = new CalineClsListDTO();
                BeanUtils.copyProperties(aRequest, saveCaClosureRequest);
                correctiveActionService.saveClosure(saveCaClosureRequest);
            }
        } catch (Exception e) {
            response = new CaCreateOrUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        
        //Unlock the CA record
        try {
            recordLockingService.unLockRecord(aRequest.getCasn(), "CA", aRequest.getLoginId(), aRequest.getBusinessUnit());
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;   
    }
    
    @RequestMapping(value = "/ca/createLinkedCA", method = RequestMethod.PUT)
    public @ResponseBody CorrectiveActionResponseDTO createLinkedCa(@RequestBody CreateLinkedCAFromAMRequestDTO req){
        CorrectiveActionResponseDTO response = null;
        try {
            response = correctiveActionService.createLinkedCA(req);
        } catch (Exception e) {
            response = new CorrectiveActionResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/factoryCodeList", method = RequestMethod.PUT)
    public @ResponseBody CaFactoryCodeResponseDTO getFactoryCodeList(@RequestBody CaFactoryCodeRequestDTO req){
        CaFactoryCodeResponseDTO response = null;
        try {
            response = correctiveActionService.getFactoryCodeList(req);
        } catch (Exception e) {
            response = new CaFactoryCodeResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
    
    @RequestMapping(value = "/ca/getReport", consumes=APPLICATION_FORM_URLENCODED_VALUE, method=RequestMethod.POST)
    public ResponseEntity<byte[]> downloadReport(@ModelAttribute CaBaseDTO req) {
        try {

            ReportResponseDTO attachment = correctiveActionReportService.generateCorrectiveActionReport(req);
            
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
    
    @RequestMapping(value = "/ca/pwAdmin", method = RequestMethod.PUT)
    public @ResponseBody caPwAdminResponseDTO getPwadmin(@RequestBody pwAdminRequestDTO request){
        caPwAdminResponseDTO response = null;
        try {
            response = correctiveActionService.getPwadmin(request);
        } catch (Exception e) {
            response = new caPwAdminResponseDTO();
            System.out.println(request.toString());
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
        }
        return response;
    }
}
