package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.TaskPlanEmailRequestDTO;
import com.tiptech.tipqaservices.service.TaskPlanService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;


@RestController(value = "TaskPlanController")
public class TaskPlanController {

    final static Logger logger = LogManager.getLogger(TaskPlanController.class);

    @Autowired
    private TaskPlanService taskPlanService;

    @RequestMapping(value = "/sendTaskPlanAssignEmails", method = RequestMethod.PUT)
    public BaseDTO SendTaskPlanAssignEmails(@RequestBody TaskPlanEmailRequestDTO request) {
        BaseDTO response = null;

        try {
            if (request != null) {
                response = taskPlanService.sendEmailsForTaskPlans(request);
            }
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
            response = new BaseDTO();
            response.setMessage(ex.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }
}
