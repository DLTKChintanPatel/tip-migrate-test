// LINT_TAG A5F04FBA98C6A934B00AE9C82D3BABDE4AD42C439AF7E7DC55F8B81FDBBF744D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ApqProcessReportDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ApqProcessReportListResponseDTO;
import com.tiptech.tipqaservices.dto.ApqProcessReportUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.service.AdvProductQualityReportService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "AdvProductQualityController")
public class AdvProductQualityController {
    
    final static Logger logger = LogManager.getLogger(AdvProductQualityController.class);

    @Autowired
    private AdvProductQualityReportService advProductQualityReportService;
    
    @RequestMapping(value = "apq/getApqProcessReportList", method = RequestMethod.PUT)
    public @ResponseBody
    ApqProcessReportListResponseDTO getApqProcessReportList(@RequestBody BaseRequestDTO aRequest) {
        ApqProcessReportListResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = advProductQualityReportService.getApqProcessReportList(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ApqProcessReportListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "apq/updateSaveApqProcessReportRecord", method = RequestMethod.PUT)
    public @ResponseBody
    ApqProcessReportUpdateSaveRequestDTO updateSaveApqProcessReportRecord(@RequestBody ApqProcessReportUpdateSaveRequestDTO aRequest) {
        ApqProcessReportUpdateSaveRequestDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = advProductQualityReportService.updateSaveApqProcessReportRecord(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ApqProcessReportUpdateSaveRequestDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "apq/deleteApqProcessReportRecord", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO deleteApqProcessReportRecord(@RequestBody ApqProcessReportDeleteRequestDTO aRequest) {
        BaseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = advProductQualityReportService.deleteApqProcessReportRecord(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }


}
