// LINT_TAG 144EDA85774CEB9B75491290743FAA73E7666061F94F9E83540F1E04E615978A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.ExportBuSettingsRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ExportTypeListResponseDTO;
import com.tiptech.tipqaservices.service.ImportExportBuSettingsService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author Enosis
 */
@RestController(value = "ImportExportBuSettingsController")
public class ImportExportBuSettingsController {

    final static Logger logger = LogManager.getLogger(ConfigurationController.class);

    @Autowired
    ImportExportBuSettingsService importExportBuSettingsService;

    @RequestMapping(value = "/importExportBuSettings/typeLists", method = RequestMethod.PUT)
    public ExportTypeListResponseDTO getCapabilityCodeList(@RequestBody BaseRequestDTO req) {
        ExportTypeListResponseDTO response = null;
        try {
            response = importExportBuSettingsService.getExportTypeLists(req);
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new ExportTypeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    // WIP: Demo response type, will be changed later
    @RequestMapping(value = "/importExportBuSettings/exportBuSettings", method = RequestMethod.PUT)
    public ExportTypeListResponseDTO exportBuSettings(@RequestBody ExportBuSettingsRequestDTO req) {
        ExportTypeListResponseDTO response = null;
        try {
            response = importExportBuSettingsService.exportBuSettings(req);
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new ExportTypeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
