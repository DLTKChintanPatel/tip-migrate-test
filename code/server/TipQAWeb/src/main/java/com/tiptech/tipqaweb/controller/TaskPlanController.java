package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.NcTaskPlanListDTO;
import com.tiptech.tipqaservices.dto.NcTaskPlanUpdateDTO;
import com.tiptech.tipqaservices.dto.TaskPlanEmailRequestDTO;
import com.tiptech.tipqaservices.service.NonconformanceTaskService;
import com.tiptech.tipqaservices.service.TaskPlanService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;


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
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }
}
