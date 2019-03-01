// LINT_TAG CADE15B6892F5D92BCD0797ADBCEF4B4EEBEBFCE32CF692DD4F1C45643DC6D4D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.GSetupDTO;
import com.tiptech.tipqaservices.dto.GSetupHistDTO;
import com.tiptech.tipqaservices.service.GlobalProductSetupService;
import javax.servlet.http.HttpServletRequest;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.stereotype.Controller;

@Controller(value = "GlobalProductSetupController")
public class GlobalProductSetupController {

    final static Logger logger = LogManager.getLogger(GlobalProductSetupController.class);

    @Autowired
    private GlobalProductSetupService globalProductSetupService;

    @RequestMapping(value = "gSetup/get", method = RequestMethod.PUT)
    public @ResponseBody
    GSetupDTO getGSetup(HttpServletRequest request) {
        GSetupDTO response;
        try {
            response = globalProductSetupService.getGSetup(request.getRemoteHost());
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new GSetupDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "gSetup/update", method = RequestMethod.PUT)
    public @ResponseBody
    GSetupDTO updateGSetup(@RequestBody GSetupDTO request, HttpServletRequest hreq) {
        GSetupDTO response = new GSetupDTO();
        try {
            response = globalProductSetupService.updateGSetup(request, hreq.getRemoteHost());
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new GSetupDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "gSetup/hist", method = RequestMethod.PUT)
    public @ResponseBody
    GSetupHistDTO getGSetupHist() {
        GSetupHistDTO response;
        try {
//            if (req != null && req.validate()) {
            response = globalProductSetupService.getGSetupHist();
//            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GSetupHistDTO();
            response.setMessage("Service failed due to unexpected exception." + e.getMessage());
        }
        return response;
    }

}
