// LINT_TAG 239166F2924F0CBA3416E9AE683C8F29D16C851F27E041A40D44BBDCCD81BEA4
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dao.QueryDAO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardNcActivityResponseDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardOperatorResponseDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardOperatorStatusResponseDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardRecentActivityResponseDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardSaveOperatorResponseDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardSkillsResponseDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardUnassignedOperationsResponseDTO;
import com.tiptech.tipqaservices.dto.SFEDashboardOperatorRequestDTO;
import com.tiptech.tipqaservices.dto.SFEDashboardOperatorStatusDTO;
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

    @RequestMapping(value = "SFEDashboard/getOperatorStatus", method = RequestMethod.PUT)
    public @ResponseBody SFEDashboardOperatorResponseDTO getOperatorStatus(@RequestBody SFEDashboardOperatorRequestDTO req) {
        SFEDashboardOperatorResponseDTO response = null;
        try{
            //if (req != null && req.validate()) {
            if (req != null) {
                response = sfeDashboardService.getOperatorStatus(req);
            } else if (req == null) {
                response = new SFEDashboardOperatorResponseDTO();
                response.setMessage("No request information received.");
            }
        } catch (Throwable e) {
            LOGGER.error(e.getMessage(), e);
            response = new SFEDashboardOperatorResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
//    @RequestMapping(value = "SFEDashboard/getUnassignedOperations", method = RequestMethod.PUT)
//    public @ResponseBody
//    SFEDashboardUnassignedOperationsResponseDTO getUnassignedOperations(@RequestBody SFEDashboardRecentActivityRequestDTO req) {
//        SFEDashboardUnassignedOperationsResponseDTO response = null;
//        try{
//            //if (req != null && req.validate()) {
//            if (req != null) {
//                response = sfeDashboardService.getUnassignedOperations(req);
//            } else if (req == null) {
//                response = new SFEDashboardUnassignedOperationsResponseDTO();
//                response.setMessage("No request information received.");
//            }
//        } catch (Throwable e) {
//            LOGGER.error(e.getMessage(), e);
//            response = new SFEDashboardUnassignedOperationsResponseDTO();
//            response.setMessage(e.getMessage());
//        }
//        return response;
//    }

    @RequestMapping(value = "SFEDashboard/getOperatorRecentActivity", method = RequestMethod.PUT)
    public @ResponseBody
    SFEDashboardRecentActivityResponseDTO getOperatorRecentActivity(@RequestBody SFEDashboardRecentActivityRequestDTO req) {
        SFEDashboardRecentActivityResponseDTO response = null;
        try{
            //if (req != null && req.validate()) {
            if (req != null) {
                response = sfeDashboardService.getOperatorRecentActivity(req);
            } else if (req == null) {
                response = new SFEDashboardRecentActivityResponseDTO();
                response.setMessage("No request information received.");
            }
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
        try{
            //if (req != null && req.validate()) {
            if (req != null) {
                response = sfeDashboardService.getOperatorNcActivity(req);
            } else if (req == null) {
                response = new SFEDashboardNcActivityResponseDTO();
                response.setMessage("No request information received.");
            }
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
        try{
            //if (req != null && req.validate()) {
            if (req != null) {
                response = sfeDashboardService.getOperatorSkills(req);
            } else if (req == null) {
                response = new SFEDashboardSkillsResponseDTO();
                response.setMessage("No request information received.");
            }
        } catch (Throwable e) {
            LOGGER.error(e.getMessage(), e);
            response = new SFEDashboardSkillsResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }


//    @RequestMapping(value = "SFEDashboard/saveSfeOperator", method = RequestMethod.PUT)
//    public @ResponseBody
//    SFEDashboardSaveOperatorResponseDTO saveSfeOperator(@RequestBody SFEDashboardSaveOperatorRequestDTO req) {
//        SFEDashboardSaveOperatorResponseDTO response = null;
//        try{
//            //if (req != null && req.validate()) {
//            if (req != null) {
//                response = sfeDashboardService.saveSfeOperator(req);
//            } else if (req == null) {
//                response = new SFEDashboardSaveOperatorResponseDTO();
//                response.setMessage("No request information received.");
//            }
//        } catch (Throwable e) {
//            LOGGER.error(e.getMessage(), e);
//            response = new SFEDashboardSaveOperatorResponseDTO();
//            response.setMessage(e.getMessage());
//        }
//        return response;
//    }
}
