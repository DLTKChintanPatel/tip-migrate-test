// LINT_TAG AF0EEADD67D266923C7ECEF7091FE61B2960E8A31BE9FE7B7ED7DCB2E943A956
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.aspect.LoggableList;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.NcSQMListResponseDTO;
import com.tiptech.tipqaservices.dto.NonconformanceListRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformanceListResponseDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqaservices.dto.NcVoidDataRequestDTO;
import com.tiptech.tipqaservices.dto.NcVoidDataResponseDTO;
import com.tiptech.tipqaservices.service.NonconformanceListService;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;

@RestController(value = "NonconformanceListController")
public class NonconformanceListController {
    
    final static Logger logger = LogManager.getLogger(NonconformanceListController.class);
    
    @Autowired
    private NonconformanceListService nonconformanceListService;

    @Autowired
    private HttpSession httpSession;
    
    @RequestMapping(value = "/getNonconformanceList", method = RequestMethod.PUT)
    public NonconformanceListResponseDTO getNonconformanceList(@RequestBody NonconformanceListRequestDTO request) {
        NonconformanceListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = nonconformanceListService.getNonconformanceList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NonconformanceListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    //mwi 6/6/2016 #31965
    @RequestMapping(value = "/getOpenNcData", method = RequestMethod.PUT)
    public NonconformanceListResponseDTO getOpenNcData(@RequestBody NonconformanceListRequestDTO request) {
        NonconformanceListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4", "RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = nonconformanceListService.getOpenNcData(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new NonconformanceListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @LoggableList
    @RequestMapping(value = "/nc/queryNCList", method = RequestMethod.PUT)
    public NcSQMListResponseDTO queryListNc(@RequestBody QueryRequestDTO request) {
        logger.debug("queryListNc start: " + Long.toString(System.currentTimeMillis()));
        NcSQMListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = nonconformanceListService.queryListNc(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new NcSQMListResponseDTO();
            String message = StringUtils.isNotBlank(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        logger.debug("queryListNc end: " + Long.toString(System.currentTimeMillis()));
        
        return response;
    }
    
    @RequestMapping(value = "/nc/getNcVoidData", method = RequestMethod.PUT)
    public NcVoidDataResponseDTO getNcVoidData(@RequestBody NcVoidDataRequestDTO req) {
        NcVoidDataResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcVoid199"};

        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = nonconformanceListService.getNcVoidData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new NcVoidDataResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    // TODO Remove
    @RequestMapping(value = "/nc/list", method = RequestMethod.PUT)
    public NcSQMListResponseDTO getListNc() {
        NcSQMListResponseDTO response = null;
        //This end-point is not being called from front-end
        try {
            response = nonconformanceListService.getListNc();
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new NcSQMListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
