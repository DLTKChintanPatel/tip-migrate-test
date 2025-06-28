package com.tiptech.api.inprocessinspection;

import com.tiptech.api.nonconformance.NonconformanceController;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.IpProcessToCommonCriteriaRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpSpecificCriteriaRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.IpCommonCriteriaBaseRequestDTO;
import com.tiptech.tipqaservices.dto.IpCriteriaBaseRequestDTO;
import com.tiptech.tipqaservices.dto.IpSpecificCriteriaResponseDTO;
import com.tiptech.tipqaservices.dto.SaveIpCommonCriteriaRequestDTO;
import com.tiptech.tipqaservices.dto.SaveIpCriteriaRequestDTO;
import com.tiptech.tipqaservices.service.InspectionService;
import com.tiptech.tipqaservices.service.NonconformanceService;
import com.tiptech.tipqaservices.service.ProcessCodeService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import  com.tiptech.tipqaservices.service.UserService;

@RestController(value = "IPInspectionControllerAPI")
public class IPInspectionController {

    final static Logger logger = LogManager.getLogger(NonconformanceController.class);

    @Autowired
    private InspectionService inspectionService;

    @Autowired
    private ProcessCodeService processCodeService;

    @Autowired
    private UserService userservice;

    //API Method to save & update the InProcess Inspection Common Criteria
    @RequestMapping(value = "/api/ipMaintenance/saveIpCommonCriteria", method = RequestMethod.PUT)
    public SaveIpCommonCriteriaRequestDTO saveIpCommonCriteriaForMaintenanceScreen(@RequestBody SaveIpCommonCriteriaRequestDTO request)throws Throwable{
        SaveIpCommonCriteriaRequestDTO response = null;
        try {
            if ( request != null && request.validate() ) {
                request.setIsFromApi(true);
                response = inspectionService.saveIpCommonCriteriaForMaintenanceScreen(request);
            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SaveIpCommonCriteriaRequestDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    //API Method to get the InProcess Inspection Specific Criteria
    @RequestMapping(value = "/api/ipMaintenance/getIpSpecificCrit", method = RequestMethod.PUT)
    public IpSpecificCriteriaResponseDTO getIpSpecificCriteriaQueryResult(@RequestBody IpSpecificCriteriaRequestDTO request){
        IpSpecificCriteriaResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = inspectionService.getIpSpecificCriteriaQueryResult(request);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new IpSpecificCriteriaResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    //API Method to delete the InProcess Inspection Common Criteria
    @RequestMapping(value = "/api/ipMaintenance/deleteIpCommonCriteria", method = RequestMethod.PUT)
    public BaseDTO deleteIpCommonCriteria(@RequestBody IpCommonCriteriaBaseRequestDTO request){
        BaseDTO response = new BaseDTO();
        try {
            if ( request != null && request.validate() ) {
                inspectionService.deleteIpCommonCriteria(request);

            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    //API Method to save & update the InProcess Inspection Specific Criteria
    @RequestMapping(value = "/api/ipMaintenance/saveIpCriteria", method = RequestMethod.PUT)
    public SaveIpCriteriaRequestDTO saveIpCriteriaForMaintenanceScreen(@RequestBody SaveIpCriteriaRequestDTO request) throws Throwable {
        SaveIpCriteriaRequestDTO response = null;
        try {
            if ( request != null && request.validate() ) {
                response = inspectionService.saveIpCriteriaForMaintenanceScreen(request, false);
            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SaveIpCriteriaRequestDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    //API Method to delete the InProcess Inspection Specific Criteria
    @RequestMapping(value = "/api/ipMaintenance/deleteIpCriteria", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO deleteIpCriteria(@RequestBody IpCriteriaBaseRequestDTO request){
        BaseDTO response = new BaseDTO();
        try {
            if ( request != null && request.validate() ) {
                inspectionService.deleteIpCriteria(request);
            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    //API Method to insert/update the IP Process to Common Relation
    @RequestMapping(value = "/api/createOrUpdateIpProcessToCommonCriteria", method = RequestMethod.PUT)
    public BaseDTO createOrUpdateIpProcessToCommonCriteria(@RequestBody IpProcessToCommonCriteriaRequestDTO request){
        BaseDTO response = null;
        Map menuAccessMap = userservice.getMenuAccessMapForApi(request.getLoginId(), request.getBusinessUnit());
        String[] menuAccessMapValues = {"IPfrmIpProcessToCrit121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = processCodeService.createOrUpdateIpProcessToCommonCriteria(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    //API Method to delete the IP Process to Common Relation Record
    @RequestMapping(value = "/api/deleteIpProcessToCommonCriteria", method = RequestMethod.PUT)
    public BaseDTO deleteIpProcessToCommonCriteria(@RequestBody IpProcessToCommonCriteriaRequestDTO request){
        BaseDTO response = null;
        Map menuAccessMap = userservice.getMenuAccessMapForApi(request.getLoginId(), request.getBusinessUnit());
        String[] menuAccessMapValues = {"IPfrmIpProcessToCrit121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = processCodeService.deleteIpProcessToCommonCriteria(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch ( Exception e ) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

}
