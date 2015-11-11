package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.CommodityDTO;
import com.tiptech.tipqadatamodel.dto.ItemApprovalRequest;
import com.tiptech.tipqadatamodel.dto.ItemApprovalResponse;
import com.tiptech.tipqadatamodel.dto.CorrectiveActionDTO;
import com.tiptech.tipqadatamodel.dto.NonconformanceDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderCompleteRequest;
import com.tiptech.tipqadatamodel.dto.WorkOrderCompleteResponse;
import com.tiptech.tipqadatamodel.enums.RecordStatus;
import com.tiptech.tipqaweb.service.ItemApprovalService;
import com.tiptech.tipqaweb.service.ReceivingCommodityService;
import com.tiptech.tipqaweb.service.ReceivingInspectionService;
import com.tiptech.tipqaweb.service.ReceivingCorrectiveActionService;
import com.tiptech.tipqaweb.service.ReceivingNonconformanceService;
import com.tiptech.tipqaweb.service.UserService;
import com.tiptech.tipqaweb.service.WorkOrderCompleteService;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import javax.servlet.http.HttpSession;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.SessionAttributes;
import org.springframework.web.servlet.ModelAndView;

@Controller
@SessionAttributes("userMap")
public class TestController {
    
//    	private static final Logger logger = 
//		LoggerFactory.getLogger(TestController.class);

    @Autowired
    private ReceivingInspectionService receivingInspectionService;

    @Autowired
    private ReceivingCorrectiveActionService receivingCorrectiveActionService;

    @Autowired
    private ReceivingNonconformanceService receivingNonconformanceService;

    @Autowired
    private ReceivingCommodityService receivingCommodityService;

    @Autowired
    private ItemApprovalService itemApprovalService;

    @Autowired
    private UserService userService;
    
    @Autowired
    WorkOrderCompleteService workOrderCompleteService;

    public TestController() {
    }

    @RequestMapping(value = "/testLogin", method = RequestMethod.POST)
    public ModelAndView testLogin() {
        Map userMap = userService.login("vps", "vps");
        ModelAndView modelAndView = new ModelAndView();
        modelAndView.addObject("userMap", userMap);
        modelAndView.setViewName("serviceRequestTester");
        return modelAndView;
    }

    @RequestMapping(value = "/testReceivingInspection", method = RequestMethod.POST)
    public ModelAndView testDataModel(HttpSession session) {
        Map userMap = (HashMap) session.getAttribute("userMap");
        try {
            RecordStatus recordStatus = RecordStatus.Open;
            List stuff = receivingInspectionService.getReceivingInspectionRecords(userMap, recordStatus);

            recordStatus = RecordStatus.ClosedInLast365;
            stuff = receivingInspectionService.getReceivingInspectionRecords(userMap, recordStatus);

            recordStatus = RecordStatus.All;
            stuff = receivingInspectionService.getReceivingInspectionRecords(userMap, recordStatus);
        } catch (Exception e) {
            System.err.println(e.getMessage());
            e.printStackTrace();;
        }
        return new ModelAndView("serviceRequestTester");
    }

    @RequestMapping(value = "/testReceivingCorrectiveAction", method = RequestMethod.POST)
    public ModelAndView testCorrectiveAction(HttpSession session) throws Exception { //Check if correct method name.
        RecordStatus recordStatus = RecordStatus.Open;
        Map userMap = (HashMap) session.getAttribute("userMap");
        List<CorrectiveActionDTO> stuff = receivingCorrectiveActionService.getReceivingCorrectiveActionRecords(userMap, recordStatus);//Hardcoded for test.
        return new ModelAndView("asdf", "asdf", "asdf");
    }

    @RequestMapping(value = "/testReceivingNonconformance", method = RequestMethod.POST)
    public ModelAndView testNonconformance(HttpSession session) throws Exception { //Check if correct method name.
        RecordStatus recordStatus = RecordStatus.Open;
        Map userMap = (HashMap) session.getAttribute("userMap");
        List<NonconformanceDTO> stuff = receivingNonconformanceService.getReceivingCorrectiveActionRecords(userMap, recordStatus);//Hardcoded for test.
        return new ModelAndView("asdf", "asdf", "asdf");
    }

    @RequestMapping(value = "/testReceivingCommodity", method = RequestMethod.POST)
    public ModelAndView testCommodity(HttpSession session) throws Exception { //Check if correct method name.
        RecordStatus recordStatus = RecordStatus.Open;
        Map userMap = (HashMap) session.getAttribute("userMap");
        List<CommodityDTO> stuff = receivingCommodityService.getReceivingCommodityRecords(userMap, recordStatus);//Hardcoded for test.
        return new ModelAndView("asdf", "asdf", "asdf");
    }

    @RequestMapping(value = "/itemApproval", method = RequestMethod.POST)
    public @ResponseBody List<ItemApprovalResponse> itemApproval(@RequestBody ItemApprovalRequest req) { //Check if correct method name.
        List<ItemApprovalResponse> stuff = itemApprovalService.getItemApprovals(req);//Hardcoded for test.
        return stuff;
    }

    @RequestMapping(value = "/testIntegration/WOComplete", method = RequestMethod.POST)
    public ModelAndView workOrderComplete(HttpSession session) { //Check if correct method name.
        WorkOrderCompleteRequest workOrderCompleteRequest = new WorkOrderCompleteRequest();
        workOrderCompleteRequest.setBusinessUnit("DEM");
        workOrderCompleteRequest.setOrderNum("TG1000");
        WorkOrderCompleteResponse workOrderCompleteResponse = workOrderCompleteService.calculateWorkOrderComplete(workOrderCompleteRequest);
        return  new ModelAndView("serviceRequestTester");
    }

    public void setReceivingInspectionService(ReceivingInspectionService receivingInspectionService) {
        this.receivingInspectionService = receivingInspectionService;
    }

    public void setReceivingCorrectiveActionService(ReceivingCorrectiveActionService receivingCorrectiveActionService) {
        this.receivingCorrectiveActionService = receivingCorrectiveActionService;
    }

    public void setReceivingNonconformanceService(ReceivingNonconformanceService receivingNonconformanceService) {
        this.receivingNonconformanceService = receivingNonconformanceService;
    }
    
    public void setReceivingCommodityService(ReceivingCommodityService receivingCommodityService) {
        this.receivingCommodityService = receivingCommodityService;
    }
}
