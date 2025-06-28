// LINT_TAG 904B8D3E120F40838BCBD69DB7BFC73BC58401139121CCCED7B440E8F685B38D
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
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

@RestController(value = "TestInspectListController")
public class TestInspectListController {

    final static Logger logger = LogManager.getLogger(TestInspectListController.class);

    @Autowired
    TestInspectListService testInspectListService;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "/testinspect/gettestinspectlist", method = RequestMethod.PUT)
    public TestInspectListResponseDTO testInspectList(@RequestBody TestInspectListRequestDTO req) {
        TestInspectListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SFEfrmSfeProcess822", "SNfrmSnTestInsp5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = testInspectListService.getTestInspectListRecords(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
