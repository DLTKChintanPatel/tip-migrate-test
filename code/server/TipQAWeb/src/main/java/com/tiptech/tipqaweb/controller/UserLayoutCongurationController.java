// LINT_TAG D9958BD264A0751499734905BA87EB1E8D5CD23CB67933E1F7DF4A3B650C1899
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.domain.GUserSettings;
import com.tiptech.tipqadatamodel.dto.GetNcSubAssyStateRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcSubAssyStateSettingsDTO;
import com.tiptech.tipqaservices.dto.GetSplitterSettingsRequestDTO;
import com.tiptech.tipqaservices.dto.SetSplitterSettingsResponseDTO;
import com.tiptech.tipqaservices.dto.SplitterSettingsDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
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

    @RequestMapping(value = "/getNcSubAssyPanelStateSettings", method = RequestMethod.PUT)
    public NcSubAssyStateSettingsDTO getNcSubAssyStateSettings(@RequestBody GetNcSubAssyStateRequestDTO req) {
        NcSubAssyStateSettingsDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = userSettingsService.getNcSubAssyStateSettings(req);
                return response;
            }
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new NcSubAssyStateSettingsDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/setNcSubAssyPanelStateSettings", method = RequestMethod.PUT)
    public SuccessDTO setNcSubAssyStateSettings(@RequestBody NcSubAssyStateSettingsDTO req) {
        SuccessDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = userSettingsService.setNcSubAssyStateSettings(req);
                return response;
            }
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new SuccessDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
}
