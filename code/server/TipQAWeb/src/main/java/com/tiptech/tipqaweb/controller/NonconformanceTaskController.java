// LINT_TAG 84F9DBEADA2FF18908D6DA63E797F84A9646A00E6320E2E67E1ECD35F056371F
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
    public NonconformanceTaskLoadResponseDTO loadNonconformanceTask(@RequestBody NonconformanceTaskLoadRequestDTO request) {
        NonconformanceTaskLoadResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = nonconformanceTaskService.loadNonconformanceTask(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NonconformanceTaskLoadResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);

        }
        return response;
    }

    @RequestMapping(value = "/saveNonconformanceTask", method = RequestMethod.PUT)
    public NonconformanceTaskSaveResponseDTO saveNonconformanceTask(@RequestBody NonconformanceTaskSaveRequestDTO request) {
        NonconformanceTaskSaveResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = nonconformanceTaskService.saveNonconformanceTask(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NonconformanceTaskSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);

        }
        return response;
    }

    @RequestMapping(value = "/nonconformanceTaskCleanup", method = RequestMethod.PUT)
    public NonconformanceTaskSaveResponseDTO nonconformanceTaskCleanup(@RequestBody NonconformanceTaskSaveRequestDTO aRequest, HttpServletRequest request) {
        NonconformanceTaskSaveResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
                userLoginRequestDTO.setLoginId(aRequest.getLoginId());
                userLoginRequestDTO.setBusinessUnit(aRequest.getBusinessUnit());
                userService.logout(userLoginRequestDTO, request.getRemoteHost(), context.getRealPath(""), EnumTypes.APPLICATION_ID.SFS.toString(), false);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NonconformanceTaskSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        try {
            if (aRequest != null && aRequest.validate()) {
                response = nonconformanceTaskService.saveNonconformanceTask(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NonconformanceTaskSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        try {
            if (aRequest != null && aRequest.validate()) {
                recordLockingService.unLockRecord(aRequest.getNcsn(), "NC", aRequest.getLoginId(), aRequest.getBusinessUnit());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NonconformanceTaskSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/nc/saveNcTaskPlans", method = RequestMethod.PUT)
    public NcTaskPlanListDTO saveNcTaskPlans(@RequestBody NcTaskPlanUpdateDTO request) {
        NcTaskPlanListDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = nonconformanceTaskService.insertOrUpdateNcTaskPlan(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NcTaskPlanListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/nc/getNcTaskPlanTemplate", method = RequestMethod.PUT)
    public NcTaskPlanTemplatesDTO getCaTaskPlanTemplate(@RequestBody NcBaseDTO req) {
        NcTaskPlanTemplatesDTO response = null;
        List<NcTaskPlanTemplateResponseDTO> taskPlanTemplates = null;
        try {
            if (req != null && req.validate()) {
                response = new NcTaskPlanTemplatesDTO();
                taskPlanTemplates = nonconformanceTaskService.getTaskPlanTemplate(req);
                response.setTaskPlanTemplates(taskPlanTemplates);
            }
        } catch (Exception e) {
            response = new NcTaskPlanTemplatesDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
