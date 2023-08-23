// LINT_TAG 8A181A43090EB970F2CD06D976CAFCEBCB0BED2755CF4456C8ECB2E76A898E25
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dao.QueryDAO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardNcActivityResponseDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardOperatorResponseDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardRecentActivityResponseDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardSaveOperatorRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardSkillsResponseDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardWorkAssignmentsResponseDTO;
import com.tiptech.tipqaservices.dto.SFEDashboardOperatorRequestDTO;
import com.tiptech.tipqaservices.dto.SFEDashboardRecentActivityRequestDTO;
import com.tiptech.tipqaservices.service.SFEDashboardService;
import com.tiptech.tipqaservices.service.UserInfo;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;
import jakarta.servlet.http.HttpSession;
import com.fasterxml.jackson.databind.JsonNode;

@RestController(value="SFEDashboardController")
public class SFEDashboardController {
    final static Logger LOGGER = LogManager.getLogger(SFEDashboardController.class);

    public SFEDashboardController(){ }

    @Autowired
    private SFEDashboardService sfeDashboardService; //NOPMD

    @Autowired
    private UserInfo userInfo; //NOPMD

    @Autowired
    QueryDAO queryDAO;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "SFEDashboard/getOperatorStatus", method = RequestMethod.PUT)
    public @ResponseBody SFEDashboardOperatorResponseDTO getOperatorStatus(@RequestBody SFEDashboardOperatorRequestDTO req) {
        SFEDashboardOperatorResponseDTO response = null;
        try{
            //if (req != null && req.validate()) {
//            if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
                if (req != null) {
                    response = sfeDashboardService.getOperatorStatus(req);
                } else if (req == null) {
                    response = new SFEDashboardOperatorResponseDTO();
                    response.setMessage("No request information received.");
                }
//            } else{
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Throwable e) {
            LOGGER.error(e.getMessage(), e);
            response = new SFEDashboardOperatorResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    @RequestMapping(value = "SFEDashboard/getWorkAssignments", method = RequestMethod.PUT)
    public @ResponseBody
    SFEDashboardWorkAssignmentsResponseDTO getWorkAssignments(@RequestBody SFEDashboardOperatorRequestDTO req) {
        SFEDashboardWorkAssignmentsResponseDTO response = null;
        //No key is available for sfe-dashboard component
        try{
            //if (req != null && req.validate()) {
//            if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
                if (req != null) {
                    response = sfeDashboardService.getWorkAssignments(req);
                } else if (req == null) {
                    response = new SFEDashboardWorkAssignmentsResponseDTO();
                    response.setMessage("No request information received.");
                }
//            } else{
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Throwable e) {
            LOGGER.error(e.getMessage(), e);
            response = new SFEDashboardWorkAssignmentsResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "SFEDashboard/getOperatorRecentActivity", method = RequestMethod.PUT)
    public @ResponseBody
    SFEDashboardRecentActivityResponseDTO getOperatorRecentActivity(@RequestBody SFEDashboardRecentActivityRequestDTO req) {
        SFEDashboardRecentActivityResponseDTO response = null;
        //No key is available for sfe-dashboard component
        try{
            //if (req != null && req.validate()) {
//            if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
                if (req != null) {
                    response = sfeDashboardService.getOperatorRecentActivity(req);
                } else if (req == null) {
                    response = new SFEDashboardRecentActivityResponseDTO();
                    response.setMessage("No request information received.");
                }
//            } else{
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Throwable e) {
            LOGGER.error(e.getMessage(), e);
            response = new SFEDashboardRecentActivityResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "SFEDashboard/getOperatorNcActivity", method = RequestMethod.PUT)
    public @ResponseBody
    SFEDashboardNcActivityResponseDTO getOperatorNcActivity(@RequestBody SFEDashboardRecentActivityRequestDTO req) {
        SFEDashboardNcActivityResponseDTO response = null;
        //No key is available for sfe-dashboard component
        try{
            //if (req != null && req.validate()) {
//            if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
                if (req != null) {
                    response = sfeDashboardService.getOperatorNcActivity(req);
                } else if (req == null) {
                    response = new SFEDashboardNcActivityResponseDTO();
                    response.setMessage("No request information received.");
                }
//            } else{
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Throwable e) {
            LOGGER.error(e.getMessage(), e);
            response = new SFEDashboardNcActivityResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }


    @RequestMapping(value = "SFEDashboard/getOperatorSkills", method = RequestMethod.PUT)
    public @ResponseBody
    SFEDashboardSkillsResponseDTO getOperatorSkills(@RequestBody SFEDashboardRecentActivityRequestDTO req) {
        SFEDashboardSkillsResponseDTO response = null;
        //No key is available for sfe-dashboard component
        try{
            //if (req != null && req.validate()) {
//            if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
                if (req != null) {
                    response = sfeDashboardService.getOperatorSkills(req);
                } else if (req == null) {
                    response = new SFEDashboardSkillsResponseDTO();
                    response.setMessage("No request information received.");
                }
//            } else{
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Throwable e) {
            LOGGER.error(e.getMessage(), e);
            response = new SFEDashboardSkillsResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }


    @RequestMapping(value = "SFEDashboard/saveSfeOperator", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO
     saveSfeOperator(@RequestBody SFEDashboardSaveOperatorRequestDTO req) {
        BaseDTO response = null;
        //No key is available for sfe-dashboard component
        try{
            //if (req != null && req.validate()) {
//            if(((JsonNode)httpSession.getAttribute("showDashboard")).asBoolean()) {
                if (req != null) {
                    response = sfeDashboardService.saveSfeOperator(req);
                } else if (req == null) {
                    response = new BaseDTO();
                    response.setMessage("No request information received.");
                }
//            } else{
//                throw new IllegalStateException("Unauthorized Access");
//            }
        } catch (Throwable e) {
            LOGGER.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
}
