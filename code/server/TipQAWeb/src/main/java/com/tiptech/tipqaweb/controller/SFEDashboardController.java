// LINT_TAG 239166F2924F0CBA3416E9AE683C8F29D16C851F27E041A40D44BBDCCD81BEA4
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dao.QueryDAO;
import com.tiptech.tipqaservices.service.SFEDashboardService;
import com.tiptech.tipqaservices.service.UserInfo;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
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

//    @RequestMapping(value = "SFEDashboard/getOperatorStatus", method = RequestMethod.PUT)
//    public @ResponseBody
//    SFEDashboardOperatorStatusResponseDTO getOperatorStatus(@RequestBody SFEDashboardOperatorStatusDTO req) {
//        SFEDashboardOperatorStatusResponseDTO response = null;
//        try{
//            //if (req != null && req.validate()) {
//            if (req != null) {
//                response = sfeDashboardService.getOperatorStatus(req);
//                return response;
//            } else if (req == null) {
//                response = new SFEDashboardOperatorStatusResponseDTO();
//                response.setMessage("No request information received.");
//            }
//        } catch (Throwable e) {
//            LOGGER.error(e.getMessage(), e);
//            response = new SFEDashboardOperatorStatusResponseDTO();
//            response.setMessage(e.getMessage());
//        }
//        return response;
//    }
}
