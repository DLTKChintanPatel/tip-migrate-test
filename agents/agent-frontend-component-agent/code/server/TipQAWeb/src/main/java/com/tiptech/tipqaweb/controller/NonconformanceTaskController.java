// LINT_TAG 1D61AFF3A3E2AB446BD89C7D038C5E985FE632B313D6361A156EE00EB7907F2B
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.NCTypeTaskPLanTemplateRequestDTO;
import com.tiptech.tipqaservices.dto.NCTypeTaskPLanTemplateResponseDTO;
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
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.ServletContext;
import jakarta.servlet.http.HttpServletRequest;
import java.util.List;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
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

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "/loadNonconformanceTask", method = RequestMethod.PUT)
    public NonconformanceTaskLoadResponseDTO loadNonconformanceTask(@RequestBody NonconformanceTaskLoadRequestDTO request) {
        NonconformanceTaskLoadResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = nonconformanceTaskService.loadNonconformanceTask(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        //This end-point is not being called from front-end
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
        //This end-point is not being called from front-end
        try {
            if (aRequest != null && aRequest.validate()) {
                UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
                userLoginRequestDTO.setLoginId(aRequest.getLoginId());
                userLoginRequestDTO.setBusinessUnit(aRequest.getBusinessUnit());
                userService.logout(userLoginRequestDTO, request.getRemoteHost(), context.getRealPath(""), EnumTypes.APPLICATION_ID.SFS.toString(), false, request.getSession().getId());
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCtsCreatePreNew349", "NCtsCreatePreSupRvw349", "NCtsCreatePrePredis349", "NCtsDisposition349", "NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = nonconformanceTaskService.insertOrUpdateNcTaskPlan(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
    public NcTaskPlanTemplatesDTO getNcTaskPlanTemplate(@RequestBody NcBaseDTO req) {
        NcTaskPlanTemplatesDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65", "NCtsCreatePreNew349", "NCtsCreatePreSupRvw349", "NCtsCreatePrePredis349", "NCtsDisposition349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceTaskService.getTaskPlanTemplate(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new NcTaskPlanTemplatesDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    /*Returns all NC Task Plan Template*/
    @RequestMapping(value = "/nc/getNcTaskPlanTemplateList", method = RequestMethod.PUT)
    public NcTaskPlanTemplatesDTO getNcTaskPlanTemplateList(@RequestBody BaseRequestDTO req) {
        NcTaskPlanTemplatesDTO response = null;
        List<NcTaskPlanTemplateResponseDTO> taskPlanTemplates = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcType372"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = new NcTaskPlanTemplatesDTO();
                    taskPlanTemplates = nonconformanceTaskService.getTaskPlanTemplateList(req);
                    response.setTaskPlanTemplates(taskPlanTemplates);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new NcTaskPlanTemplatesDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    @RequestMapping(value = "/nc/getNcTypeTaskPlanTemplateList", method = RequestMethod.PUT)
    public NCTypeTaskPLanTemplateResponseDTO getNcTaskPlanTemplate(@RequestBody NCTypeTaskPLanTemplateRequestDTO req) {
        NCTypeTaskPLanTemplateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65", "NCtsCreatePreNew349", "NCtsCreatePreSupRvw349", "NCtsCreatePrePredis349", "NCtsDisposition349"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceTaskService.getNCTypeTaskPlanTemplates(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new NCTypeTaskPLanTemplateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
