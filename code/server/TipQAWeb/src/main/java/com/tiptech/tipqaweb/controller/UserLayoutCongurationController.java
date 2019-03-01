// LINT_TAG 2DFD95E0C771E07E3319D6CFB2279E509E87E13EA93C274C1A3882DFEB023213
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.domain.GUserSettings;
import com.tiptech.tipqaservices.dto.GetSplitterSettingsRequestDTO;
import com.tiptech.tipqaservices.dto.SetSplitterSettingsResponseDTO;
import com.tiptech.tipqaservices.dto.SplitterSettingsDTO;
import com.tiptech.tipqaservices.service.UserSettingsService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "UserLayoutCongurationController")
public class UserLayoutCongurationController {
    
    final static Logger logger = LogManager.getLogger(GUserSettings.class);

    @Autowired
    private UserSettingsService userSettingsService;
    
    @RequestMapping(value = "/getSplitterSettings", method = RequestMethod.PUT)
    public SplitterSettingsDTO getSplitterSettings(@RequestBody GetSplitterSettingsRequestDTO req){
        SplitterSettingsDTO response = null;
        try {    
            if (req != null && req.validate()) {
            response = userSettingsService.getSplitterSettings(req);
            return response;
            }
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new SplitterSettingsDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/setSplitterSettings", method = RequestMethod.PUT)
    public SetSplitterSettingsResponseDTO setSplitterSettings(@RequestBody SplitterSettingsDTO req){
        SetSplitterSettingsResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = userSettingsService.setSplitterSettings(req);
                return response;
            }
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new SetSplitterSettingsResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
}
