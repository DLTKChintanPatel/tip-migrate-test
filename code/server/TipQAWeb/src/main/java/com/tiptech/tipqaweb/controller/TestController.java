package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.CommodityDTO;
import com.tiptech.tipqaweb.dto.InspectionListingResponseDTO;
import com.tiptech.tipqadatamodel.dto.NonconformanceDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderCompleteRequest;
import com.tiptech.tipqadatamodel.dto.WorkOrderCompleteResponse;
import com.tiptech.tipqadatamodel.enums.RecordStatus;
import com.tiptech.tipqaweb.dto.UserLoginRequestDTO;
import com.tiptech.tipqaweb.dto.UserLoginResponseDTO;
import com.tiptech.tipqaweb.service.ItemApprovalService;
import com.tiptech.tipqaweb.service.ReceivingCommodityService;
import com.tiptech.tipqaweb.service.ReceivingInspectionService;
import com.tiptech.tipqaweb.service.ReceivingCorrectiveActionService;
import com.tiptech.tipqaweb.service.ReceivingInspectionListingService;
import com.tiptech.tipqaweb.service.ReceivingNonconformanceService;
import com.tiptech.tipqaweb.service.TestNextIdService;
import com.tiptech.tipqaweb.service.UserService;
import com.tiptech.tipqaweb.service.WorkOrderCompleteService;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import javax.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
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
    private ReceivingInspectionListingService receivingInspectionListingService;
    
    @Autowired
    private ItemApprovalService itemApprovalService;

    @Autowired
    private UserService userService;
    
    @Autowired
    WorkOrderCompleteService workOrderCompleteService;
    
    @Autowired
    TestNextIdService testNextIdService;

    public TestController() {
    }
/*
    @RequestMapping(value = "/testLogin", method = RequestMethod.POST)
    public ModelAndView testLogin() {
        Map userMap = userService.login("vps", "vps");
        ModelAndView modelAndView = new ModelAndView();
        modelAndView.addObject("userMap", userMap);
        modelAndView.setViewName("serviceRequestTester");
        return modelAndView;
    }
*/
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
/* see ReceivingCorrectiveActionController.
    @RequestMapping(value = "/testReceivingCorrectiveAction", method = RequestMethod.POST)
    public ModelAndView testCorrectiveAction(HttpSession session) throws Exception { //Check if correct method name.
        RecordStatus recordStatus = RecordStatus.Open;
        Map userMap = (HashMap) session.getAttribute("userMap");
        List<CorrectiveActionDTO> stuff = receivingCorrectiveActionService.getReceivingCorrectiveActionRecords(userMap, recordStatus);//Hardcoded for test.
        return new ModelAndView("asdf", "asdf", "asdf");
    }
*/
    @RequestMapping(value = "/testReceivingNonconformance", method = RequestMethod.POST)
    public ModelAndView testNonconformance(HttpSession session) throws Exception { //Check if correct method name.
        RecordStatus recordStatus = RecordStatus.Open;
        Map userMap = (HashMap) session.getAttribute("userMap");
        List<NonconformanceDTO> stuff = receivingNonconformanceService.getReceivingCorrectiveActionRecords(userMap, recordStatus);//Hardcoded for test.
        return new ModelAndView("asdf", "asdf", "asdf");
    }

    @RequestMapping(value = "/testReceivingCommodity", method = RequestMethod.POST)
    public ModelAndView testCommodity(HttpSession session) throws Exception {
        RecordStatus recordStatus = RecordStatus.Open;
        Map userMap = (HashMap) session.getAttribute("userMap");
        List<CommodityDTO> stuff = receivingCommodityService.getReceivingCommodityRecords(userMap, recordStatus);//Hardcoded for test.
        return new ModelAndView("asdf", "asdf", "asdf");
    }
    
    @RequestMapping(value = "/testReceivingInspectionListing", method = RequestMethod.POST)
    public ModelAndView testInspectionListing(HttpSession session) throws Exception {
        Map userMap = (HashMap)session.getAttribute("userMap");
        List<InspectionListingResponseDTO> stuff = receivingInspectionListingService.getReceivingInspectionListingRecords(
                                    "DEM",
                                    "MBU",
                                    "IP WO", 
                                    "SIMPLE IP", 
                                    "20", 
                                    "1", 
                                    "DEFAULT", 
                                    "'B15060107', 'B15060108', 'B15060109', 'B15060110'");
        return new ModelAndView("asdf", "asdf", "asdf");
    }

    @RequestMapping(value = "/testIntegration/WOComplete", method = RequestMethod.POST)
    public ModelAndView workOrderComplete(HttpSession session) { //Check if correct method name.
        WorkOrderCompleteRequest workOrderCompleteRequest = new WorkOrderCompleteRequest();
        workOrderCompleteRequest.setBusinessUnit("DEM");
        workOrderCompleteRequest.setOrderNum("TG1000");
        WorkOrderCompleteResponse workOrderCompleteResponse = workOrderCompleteService.calculateWorkOrderComplete(workOrderCompleteRequest);
        return  new ModelAndView("serviceRequestTester");
    }
    
     @RequestMapping(value = "/testNextId", method = RequestMethod.PUT)
    public @ResponseBody UserLoginResponseDTO itemApproval(@RequestBody UserLoginRequestDTO req) {
        UserLoginResponseDTO userLoginResponseDTO = new UserLoginResponseDTO();
        testNextIdService.testNextId();
        return userLoginResponseDTO;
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
    
    public void setReceivingInspectionListingService(ReceivingInspectionListingService receivingInspectionListingService) {
        this.receivingInspectionListingService = receivingInspectionListingService;
    }
}
