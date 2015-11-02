package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaweb.service.ReceivingInspectionService;
import com.tiptech.tipqaweb.service.ReceivingCorrectiveActionService;
import java.util.List;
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
    public void setReceivingInspectionService(ReceivingInspectionService receivingInspectionService) {
        this.receivingInspectionService = receivingInspectionService;
    }
    public void setReceivingCorrectiveActionService(ReceivingCorrectiveActionService receivingCorrectiveActionService) {
        this.receivingCorrectiveActionService = receivingCorrectiveActionService;
    }
}
