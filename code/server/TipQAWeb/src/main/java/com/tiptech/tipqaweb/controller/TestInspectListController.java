// LINT_TAG 719247D899746A07A37B10FE9F3B0F64D89FA8ED6509179E7ACA4CB90915FECB
//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.TestInspectListRequestDTO;
import com.tiptech.tipqaservices.dto.TestInspectListResponseDTO;
import com.tiptech.tipqaservices.service.TestInspectListService;

import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.LogManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.stereotype.Controller;

@Controller(value = "TestInspectListController")
public class TestInspectListController {

    final static Logger logger = LogManager.getLogger(TestInspectListController.class);

    @Autowired
    TestInspectListService testInspectListService;

    @RequestMapping(value = "/testinspect/gettestinspectlist", method = RequestMethod.PUT)
    public TestInspectListResponseDTO testInspectList(@RequestBody TestInspectListRequestDTO req) {
        TestInspectListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = testInspectListService.getTestInspectListRecords(req);
            }
        } catch (Throwable e) {
            response = new TestInspectListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

}
