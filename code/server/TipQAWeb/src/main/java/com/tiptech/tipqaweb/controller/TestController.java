package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaweb.service.ReceivingInspectionService;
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
    
    public TestController() {
    }

    @RequestMapping(value = "/testReceivingInspection", method = RequestMethod.POST)
    public ModelAndView testDataModel() {
        List stuff = receivingInspectionService.getReceivingInspectionRecords("222", "DEM", "S");
        return new ModelAndView("asdf", "asdf", "asdf");

    }

    public void setReceivingInspectionService(ReceivingInspectionService receivingInspectionService) {
        this.receivingInspectionService = receivingInspectionService;
    }

}
