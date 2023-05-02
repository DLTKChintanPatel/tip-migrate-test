// LINT_TAG 7EC1E179C8849898F202792FD82C91FEB378013BFC8FDB51D16645C1CAA6A4E5
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.domain.GUserSettings;
import com.tiptech.tipqadatamodel.dto.GetCollapsibleStateRequestDTO;
import com.tiptech.tipqadatamodel.dto.CollapsiblePanelStateSettingsDTO;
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
        //this end-point is not being called from front-end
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
        //this end-point is not being called from front-end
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

    @RequestMapping(value = "/getCollapsiblePanelStateSettings", method = RequestMethod.PUT)
    public CollapsiblePanelStateSettingsDTO getCollapsiblePanelStateSettings(@RequestBody GetCollapsibleStateRequestDTO req) {
        CollapsiblePanelStateSettingsDTO response = null;
        //this end-point is being called from base component
        try {
            if (req != null && req.validate()) {
                response = userSettingsService.getCollapsiblePanelStateSettings(req);
                return response;
            }
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new CollapsiblePanelStateSettingsDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/setCollapsiblePanelStateSettings", method = RequestMethod.PUT)
    public SuccessDTO setCollapsiblePanelStateSettings(@RequestBody CollapsiblePanelStateSettingsDTO req) {
        SuccessDTO response = null;
        //this end-point is being called from base component
        try {
            if (req != null && req.validate()) {
                response = userSettingsService.setCollapsiblePanelStateSettings(req);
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
