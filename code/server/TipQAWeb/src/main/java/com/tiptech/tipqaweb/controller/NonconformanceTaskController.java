//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.NcBaseDTO;
import com.tiptech.tipqaservices.dto.NcTaskPlanListDTO;
import com.tiptech.tipqaservices.dto.NcTaskPlanTemplateResponseDTO;
import com.tiptech.tipqaservices.dto.NcTaskPlanTemplatesDTO;
import com.tiptech.tipqaservices.dto.NcTaskPlanUpdateDTO;
import com.tiptech.tipqaservices.dto.NonconformanceTaskLoadRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformanceTaskLoadResponseDTO;
import com.tiptech.tipqaservices.dto.NonconformanceTaskSaveRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformanceTaskSaveResponseDTO;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.service.NonconformanceTaskService;
import com.tiptech.tipqaservices.service.RecordLockingService;
import com.tiptech.tipqaservices.service.UserService;
import java.util.List;
import javax.servlet.ServletContext;
import javax.servlet.http.HttpServletRequest;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "NonconformanceTaskController")
public class NonconformanceTaskController {
    
    final static Logger logger = LogManager.getLogger(NonconformanceTaskController.class);
    
    @Autowired
    NonconformanceTaskService nonconformanceTaskService;
        
    @Autowired
    private UserService userService; 
    
    @Autowired
    private ServletContext context;
    
    @Autowired
    private RecordLockingService recordLockingService;        
  
    @RequestMapping(value = "/loadNonconformanceTask", method = RequestMethod.PUT)
    public NonconformanceTaskLoadResponseDTO loadNonconformanceTask(@RequestBody NonconformanceTaskLoadRequestDTO request){
        try{
            NonconformanceTaskLoadResponseDTO response = nonconformanceTaskService.loadNonconformanceTask(request);
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            NonconformanceTaskLoadResponseDTO response = new NonconformanceTaskLoadResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
    }
    
    @RequestMapping(value = "/saveNonconformanceTask", method = RequestMethod.PUT)
    public NonconformanceTaskSaveResponseDTO saveNonconformanceTask(@RequestBody NonconformanceTaskSaveRequestDTO request){
        try{
            NonconformanceTaskSaveResponseDTO response = nonconformanceTaskService.saveNonconformanceTask(request);
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            NonconformanceTaskSaveResponseDTO response = new NonconformanceTaskSaveResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
    }
    
    @RequestMapping(value = "/nonconformanceTaskCleanup", method = RequestMethod.PUT)
    public NonconformanceTaskSaveResponseDTO nonconformanceTaskCleanup(@RequestBody NonconformanceTaskSaveRequestDTO aRequest, HttpServletRequest request){
        NonconformanceTaskSaveResponseDTO response = new NonconformanceTaskSaveResponseDTO();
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
        try{
            response = nonconformanceTaskService.saveNonconformanceTask(aRequest);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception.");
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
    
    @RequestMapping(value = "/nc/saveNcTaskPlans", method = RequestMethod.PUT)
    public NcTaskPlanListDTO saveNcTaskPlans(@RequestBody NcTaskPlanUpdateDTO request){
        NcTaskPlanListDTO response = null;
        try{
             response = nonconformanceTaskService.insertOrUpdateNcTaskPlan(request);
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NcTaskPlanListDTO();
            response.setMessage("Service failed due to unexpected exception.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
    }
    
    @RequestMapping(value = "/nc/getNcTaskPlanTemplate", method = RequestMethod.PUT)
    public NcTaskPlanTemplatesDTO getCaTaskPlanTemplate(@RequestBody NcBaseDTO req){
        NcTaskPlanTemplatesDTO response = new NcTaskPlanTemplatesDTO();
        List<NcTaskPlanTemplateResponseDTO> taskPlanTemplates = null;
        try {
            taskPlanTemplates = nonconformanceTaskService.getTaskPlanTemplate(req);
            response.setTaskPlanTemplates(taskPlanTemplates);
        } catch (Exception e) {
            response = new NcTaskPlanTemplatesDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(),e);
        }
        return response;
    }
}
