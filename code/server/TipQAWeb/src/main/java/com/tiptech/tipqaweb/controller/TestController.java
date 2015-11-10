package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.CommodityDTO;
import com.tiptech.tipqadatamodel.dto.ItemApprovalRequest;
import com.tiptech.tipqadatamodel.dto.ItemApprovalResponse;
import com.tiptech.tipqadatamodel.dto.CorrectiveActionDTO;
import com.tiptech.tipqadatamodel.dto.NonconformanceDTO;
import com.tiptech.tipqadatamodel.enums.RecordStatus;
import com.tiptech.tipqaweb.service.ItemApprovalService;
import com.tiptech.tipqaweb.service.ReceivingCommodityService;
import com.tiptech.tipqaweb.service.ReceivingInspectionService;
import com.tiptech.tipqaweb.service.ReceivingCorrectiveActionService;
import com.tiptech.tipqaweb.service.ReceivingNonconformanceService;
import com.tiptech.tipqaweb.service.UserService;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import javax.servlet.http.HttpSession;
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

@RestController
@SessionAttributes("userMap")
public class TestController {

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
        Map userMap = (HashMap)session.getAttribute("userMap");
        List<CorrectiveActionDTO> stuff = receivingCorrectiveActionService.getReceivingCorrectiveActionRecords(userMap, recordStatus);//Hardcoded for test.
        return new ModelAndView("asdf", "asdf", "asdf");
    }

    @RequestMapping(value = "/testReceivingNonconformance", method = RequestMethod.POST)
    public ModelAndView testNonconformance(HttpSession session) throws Exception{ //Check if correct method name.
        RecordStatus recordStatus = RecordStatus.Open;
        Map userMap = (HashMap)session.getAttribute("userMap");
        List<NonconformanceDTO> stuff = receivingNonconformanceService.getReceivingCorrectiveActionRecords(userMap, recordStatus);//Hardcoded for test.
        return new ModelAndView("asdf", "asdf", "asdf");
    }
   
    @RequestMapping(value = "/testReceivingCommodity", method = RequestMethod.POST)
    public ModelAndView testCommodity(HttpSession session) throws Exception{ //Check if correct method name.
        RecordStatus recordStatus = RecordStatus.Open;
        Map userMap = (HashMap)session.getAttribute("userMap");
        List<CommodityDTO> stuff = receivingCommodityService.getReceivingCommodityRecords(userMap, recordStatus);//Hardcoded for test.
        return new ModelAndView("asdf", "asdf", "asdf");
    } 
    
    /*
    @RequestMapping(value = "/itemApproval", method = RequestMethod.POST)
    public ModelAndView itemApproval(HttpSession session) { //Check if correct method name.
        ItemApprovalRequest req = new ItemApprovalRequest();
        req.setBusinessUnit(null);
        req.setOrderNum(null);
        req.setPartNum(null);
        req.setSerials(null);
        List<ItemApprovalResponse> stuff = itemApprovalService.getItemApprovals(req);//Hardcoded for test.
        return new ModelAndView("asdf", "asdf", "asdf");
    }*/
    
    @RequestMapping(value = "/itemApproval", method = RequestMethod.GET)
    public List<ItemApprovalResponse> itemApproval() { //Check if correct method name.
        ItemApprovalRequest req = new ItemApprovalRequest();
        req.setBusinessUnit(null);
        req.setOrderNum(null);
        req.setPartNum(null);
        req.setSerials(null);
        List<ItemApprovalResponse> stuff = itemApprovalService.getItemApprovals(req);//Hardcoded for test.
        return stuff;
    }
    
    @RequestMapping(value = "/itemApprovalPost", method = RequestMethod.POST)
    public ResponseEntity<Integer> itemApproval(@RequestBody int test) { //Check if correct method name.
        ItemApprovalRequest req = new ItemApprovalRequest();
        req.setBusinessUnit(null);
        req.setOrderNum(null);
        req.setPartNum(null);
        req.setSerials(null);
        List<ItemApprovalResponse> stuff = itemApprovalService.getItemApprovals(req);//Hardcoded for test.
        return new ResponseEntity<Integer>(123, HttpStatus.OK);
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
