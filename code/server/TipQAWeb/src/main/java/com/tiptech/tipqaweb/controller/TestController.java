package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaweb.service.ReceivingInspectionService;
import com.tiptech.tipqaweb.service.ReceivingCorrectiveActionService;
import com.tiptech.tipqaweb.service.ReceivingNonconformanceService;
import com.tiptech.tipqaweb.service.UserService;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.SessionAttributes;
import org.springframework.web.servlet.ModelAndView;

@Controller
@SessionAttributes
public class TestController {

    @Autowired
    private ReceivingInspectionService receivingInspectionService;
    
    @Autowired
    private ReceivingCorrectiveActionService receivingCorrectiveActionService;
    
    @Autowired
    private ReceivingNonconformanceService receivingNonconformanceService;
    
    @Autowired
    private UserService userService;
    
    public TestController() {
    }

    @RequestMapping(value = "/testReceivingInspection", method = RequestMethod.POST)
    public ModelAndView testDataModel() {
        List stuff = receivingInspectionService.getReceivingInspectionRecords("222", "DEM", "S");
        return new ModelAndView("asdf", "asdf", "asdf");
    }

    @RequestMapping(value = "/testReceivingCorrectiveAction", method = RequestMethod.POST)
    public ModelAndView testCorrectiveAction() { //Check if correct method name.
        List stuff = receivingCorrectiveActionService.getReceivingCorrectiveActionRecords("MBU");//Hardcoded for test.
        return new ModelAndView("asdf", "asdf", "asdf");
    }  

    @RequestMapping(value = "/testReceivingNonconformance", method = RequestMethod.POST)
    public ModelAndView testNonconformance() { //Check if correct method name.
        List stuff = receivingNonconformanceService.getReceivingCorrectiveActionRecords("MBU");//Hardcoded for test.
        return new ModelAndView("asdf", "asdf", "asdf");
    }     
    
    @RequestMapping(value = "/testLogin", method = RequestMethod.POST)
    public ModelAndView testLogin() { //Check if correct method name.
        Map userMap = userService.login("vps", "vps");  
        return new ModelAndView("asdf", "asdf", "asdf");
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
}
