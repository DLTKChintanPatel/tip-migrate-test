// LINT_TAG 1CD3E012819385386C23F002E2A211FFCDE0074639E8BA5422FE058EE21DFC92
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseReportDTO;
import com.tiptech.tipqaservices.service.EmailReportService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "EmailReportController")
public class EmailReportController {

    final static Logger logger = LogManager.getLogger(EmailReportController.class);

    @Autowired
    private EmailReportService emailReportService;

    @RequestMapping(value = "/emailReport", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO emailReport(@RequestBody BaseReportDTO req) throws Throwable {
        BaseDTO response = null;
        try {
            if (req != null) {
                response = emailReportService.generateAuditProcessReport(req);
            }
        } catch (Exception e) {
            response = new BaseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

}
