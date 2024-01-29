// LINT_TAG A9DB10822AB53B49F5FFB086368D704B2C6776FF2E2129BD634CCA2F8DE2F67B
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
        //this end-point is being called from tip-email-report generic component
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
