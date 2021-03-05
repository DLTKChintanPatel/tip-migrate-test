package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dao.QueryDAO;
import com.tiptech.tipqaservices.dto.SFEDashboardOperatorStatusDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardOperatorStatusResponseDTO;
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
    private SFEDashboardService sfeDashboardService;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    QueryDAO queryDAO;

    @RequestMapping(value = "SFEDashboard/getOperatorStatus", method = RequestMethod.PUT)
    public @ResponseBody
    SFEDashboardOperatorStatusResponseDTO getOperatorStatus(@RequestBody SFEDashboardOperatorStatusDTO req) {
        SFEDashboardOperatorStatusResponseDTO response = null;
        try{
            //if (req != null && req.validate()) {
            if (req != null) {
                response = sfeDashboardService.getOperatorStatus(req);
                return response;
            } else if (req == null) {
                response = new SFEDashboardOperatorStatusResponseDTO();
                response.setMessage("No request information received.");
            }
        } catch (Throwable e) {
            LOGGER.error(e.getMessage(), e);
            response = new SFEDashboardOperatorStatusResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

//    @RequestMapping(value = "SFEDashboard/getDashboardTrendData", method = RequestMethod.PUT)
//    public @ResponseBody
//    DashboardTrendDataListResponseDTO getDashboardTrendData(@RequestBody DashboardCountRequestDTO request) {
//        DashboardTrendDataListResponseDTO response = null;
//        try{
//            if (request != null && request.validate()) {
//                response = dashboardService.getDashboardTrendData(request);
//                return response;
//            } else if (request == null) {
//                response = new DashboardTrendDataListResponseDTO();
//                response.setMessage("No request information received.");
//            }
//        } catch (Throwable e) {
//            LOGGER.error(e.getMessage(), e);
//            response = new DashboardTrendDataListResponseDTO();
//            response.setMessage(e.getMessage());
//        }
//        return response;
//    }
}
