// LINT_TAG 165A7571354C53F4DA4A29CBB31F9E27FCF61C651C446ED938079D1C724134E9
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.aspect.LoggableList;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.InspectListRequestDTO;
import com.tiptech.tipqaservices.dto.InspectListRequestForPartNumberDTO;
import com.tiptech.tipqaservices.dto.InspectListResponseDTO;
import com.tiptech.tipqaservices.dto.InspectTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.InspectionListingResponseDTO;
import com.tiptech.tipqaservices.dto.InspectionListingRequestDTO;
import com.tiptech.tipqaservices.service.IPInspectionListingService;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.LogManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

@RestController(value = "IPInspectionListingController")
public class IPInspectionListingController {

    final static Logger logger = LogManager.getLogger(IPInspectionListingController.class);
    
    @Autowired
    IPInspectionListingService inspectionListingService;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "/IPInspectionListing", method = RequestMethod.PUT)
    public @ResponseBody InspectionListingResponseDTO ipInspectionListing(@RequestBody InspectionListingRequestDTO req){
        InspectionListingResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                //InspectionListingResponseDTO response = inspectionListingService.getIPInspectionListingRecords(
                response = inspectionListingService.getIPInspectionListingRecords(
                        req.getBusinessUnit(),
                        req.getMasterBusinessUnit(),
                        req.getOrderNum(),
                        req.getOperation(),
                        req.getStepOrder(),
                        req.getSubStepOrder(),
                        req.getIpType(),
                        req.getSerials());
                //return response;
            }
        } catch (Throwable e) {
            //System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            //InspectionListingResponseDTO response = new InspectionListingResponseDTO();
            response = new InspectionListingResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/IPInspectList", method = RequestMethod.PUT)
    public @ResponseBody InspectListResponseDTO ipInspectionList(@RequestBody InspectListRequestDTO req){
        InspectListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    //InspectionListingResponseDTO response = inspectionListingService.getIPInspectionListingRecords(
                    response = inspectionListingService.getIPInspectList(req);
                    //return response;
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            
            response = new InspectListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "ip/getIPInspectListForPartNumber", method = RequestMethod.PUT)
    public @ResponseBody InspectListResponseDTO ipInspectionListForPartNumber(@RequestBody InspectListRequestForPartNumberDTO req) {
        InspectListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    //InspectionListingResponseDTO response = inspectionListingService.getIPInspectionListingRecords(
                    response = inspectionListingService.getIPInspectListForPartNumber(req);
                    //return response;
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            
            response = new InspectListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }   
    
    @RequestMapping(value = "/IPTypeList", method = RequestMethod.PUT)
    public @ResponseBody InspectTypeListResponseDTO ipTypeList(){
        InspectTypeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACtsAcBumInterface487", "IPfrmIpFirstReceipt121", "IPfrmIpInspect4", "IPfrmIpRecord121", "IPfrmIpType478"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = inspectionListingService.getIpTypeList();
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            
            response = new InspectTypeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @LoggableList
    @RequestMapping(value = "ip/queryIPInspectList", method = RequestMethod.PUT)
    public @ResponseBody InspectListResponseDTO queryIPInspectList(@RequestBody QueryRequestDTO req) {
        InspectListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpRecord121", "IPfrmIpInspect4"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = inspectionListingService.queryIPInspectList(req);
                } else {
                    response = new InspectListResponseDTO();
                    response.setMessage("Missing/Null parameters");
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new InspectListResponseDTO();
            String message = StringUtils.isNotBlank(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }  
}
