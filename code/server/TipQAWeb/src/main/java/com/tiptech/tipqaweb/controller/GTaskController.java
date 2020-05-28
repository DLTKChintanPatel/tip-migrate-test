// LINT_TAG 8E081DAEFE87BA65B701D3D95AA07E545B9A90D93D58351347606FAFC56A3352
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.GTaskBaseDTO;
import com.tiptech.tipqaservices.dto.GTaskLoadRequestDTO;
import com.tiptech.tipqaservices.dto.GTaskLoadResponseDTO;
import com.tiptech.tipqaservices.dto.GTaskPlanListDTO;
import com.tiptech.tipqaservices.dto.GTaskPlanTemplateResponseDTO;
import com.tiptech.tipqaservices.dto.GTaskPlanTemplatesDTO;
import com.tiptech.tipqaservices.dto.GTaskPlanUpdateDTO;
import com.tiptech.tipqaservices.service.GTaskService;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "GTaskController")
public class GTaskController {

    final static Logger logger = LogManager.getLogger(GTaskController.class);

    @Autowired
    GTaskService gTaskService;

    @RequestMapping(value = "/loadGTask", method = RequestMethod.PUT)
    public GTaskLoadResponseDTO loadGTask(@RequestBody GTaskLoadRequestDTO request) {
        GTaskLoadResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = gTaskService.loadGTask(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GTaskLoadResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);

        }
        return response;
    }

//    @RequestMapping(value = "/saveGTask", method = RequestMethod.PUT)
//    public GTaskSaveResponseDTO saveGTask(@RequestBody GTaskSaveRequestDTO request) {
//        GTaskSaveResponseDTO response = null;
//        try {
//            if (request != null && request.validate()) {
//                response = gTaskService.saveGTask(request);
//            }
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new GTaskSaveResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//
//        }
//        return response;
//    }
//
//    @RequestMapping(value = "/gTaskCleanup", method = RequestMethod.PUT)
//    public GTaskSaveResponseDTO gTaskCleanup(@RequestBody GTaskSaveRequestDTO aRequest, HttpServletRequest request) {
//        GTaskSaveResponseDTO response = null;
//        try {
//            if (aRequest != null && aRequest.validate()) {
//                UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
//                userLoginRequestDTO.setLoginId(aRequest.getLoginId());
//                userLoginRequestDTO.setBusinessUnit(aRequest.getBusinessUnit());
//                userService.logout(userLoginRequestDTO, request.getRemoteHost(), context.getRealPath(""), EnumTypes.APPLICATION_ID.SFS.toString(), false);
//            }
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new GTaskSaveResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//        try {
//            if (aRequest != null && aRequest.validate()) {
//                response = gTaskService.saveGTask(aRequest);
//            }
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new GTaskSaveResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//        try {
//            if (aRequest != null && aRequest.validate()) {
//                recordLockingService.unLockRecord(aRequest.getGsn(), "G", aRequest.getLoginId(), aRequest.getBusinessUnit());
//            }
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new GTaskSaveResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//        return response;
//    }

    @RequestMapping(value = "/g/saveGTaskPlans", method = RequestMethod.PUT)
    public GTaskPlanListDTO saveGTaskPlans(@RequestBody GTaskPlanUpdateDTO request) {
        GTaskPlanListDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = gTaskService.insertOrUpdateGTaskPlan(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GTaskPlanListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/g/completeOrReopenTasks", method = RequestMethod.PUT)
    public GTaskPlanListDTO completeOrReopenSelectedTasks(@RequestBody GTaskPlanUpdateDTO request) {
        GTaskPlanListDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = gTaskService.completeOrReopenSelectedTasks(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GTaskPlanListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/g/getGTaskPlanTemplates", method = RequestMethod.PUT)
    public GTaskPlanTemplatesDTO getGTaskPlanTemplates(@RequestBody GTaskBaseDTO req) {
        GTaskPlanTemplatesDTO response = null;
        List<GTaskPlanTemplateResponseDTO> taskPlanTemplates = null;
        try {
            if (req != null && req.validate()) {
                response = new GTaskPlanTemplatesDTO();
                taskPlanTemplates = gTaskService.getTaskPlanTemplate(req);
                response.setTaskPlanTemplates(taskPlanTemplates);
            }
        } catch (Exception e) {
            response = new GTaskPlanTemplatesDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
