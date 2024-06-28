// LINT_TAG 8FB86C5DF3F1C6D0965853D53713474C4F040122E34CD558F4BF3891DC7B34E2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.api.nonconformance;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcKeyTaskDataResponseDTO;
import com.tiptech.tipqaservices.dto.DefectCodeResponseDTO;
import com.tiptech.tipqaservices.dto.NcCreateAndUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SimpleCodeRequestDTO;
import com.tiptech.tipqaservices.service.NonconformanceService;
import java.util.List;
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

@RestController(value = "NonconformanceControllerAPI")
public class NonconformanceController {
    
    final static Logger logger = LogManager.getLogger(NonconformanceController.class);
    
    @Autowired
    private NonconformanceService nonconformanceService;

    @Autowired
    private UserService userservice;
    
    @RequestMapping(value = "/api/nc/createOrUpdateNC", method = RequestMethod.PUT)
    public @ResponseBody
    NcCreateAndUpdateRequestDTO createOrUpdateNc(@RequestBody NcCreateAndUpdateRequestDTO req) {
        NcCreateAndUpdateRequestDTO response = null;
        Map menuAccessMap = userservice.getMenuAccessMapForApi(req.getLoginId(), req.getBusinessUnit());
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = nonconformanceService.createOrUpdateNc(req, false);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new NcCreateAndUpdateRequestDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/api/Nonconformances/NCDefectCodes", method = RequestMethod.PUT)
    public @ResponseBody
    List<DefectCodeResponseDTO> getNCDefectCodes(@RequestBody SimpleCodeRequestDTO aRequest) {
        List<DefectCodeResponseDTO> response = null;
        Map menuAccessMap = userservice.getMenuAccessMapForApi(aRequest.getLoginid(), aRequest.getBusinessUnit());
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = nonconformanceService.getNcDefectCodes(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.add(new DefectCodeResponseDTO());
            response.get(0).setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/Nonconformances/GetNcKeyTaskEditValue", method = RequestMethod.PUT)
    public @ResponseBody
    NcKeyTaskDataResponseDTO getNcKeyTaskEditValue(@RequestBody BaseRequestDTO aRequest) {
        NcKeyTaskDataResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = nonconformanceService.getNcKeyTaskEditValue(aRequest);
            }
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
            response = new NcKeyTaskDataResponseDTO();
            response.setMessage(ex.getMessage());
        }
        return response;
    }
}
