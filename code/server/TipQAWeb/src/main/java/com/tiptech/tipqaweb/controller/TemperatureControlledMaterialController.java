// LINT_TAG A6B72DAAB7857A853659D31F29C5002BAECDA523D22A08A663CBD246568477B1
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqaservices.dto.ImSetupListResponseDTO;
import com.tiptech.tipqaservices.dto.SaveImSetupRequestDTO;
import com.tiptech.tipqaservices.service.TemperatureControlledMaterialService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "TemperatureControlledMaterialController")
public class TemperatureControlledMaterialController {

    final static Logger logger = LogManager.getLogger(TemperatureControlledMaterialController.class);

    @Autowired
    private TemperatureControlledMaterialService temperatureControlledMaterialService;

    @RequestMapping(value = "tcm/getImSetupRevisionList", method = RequestMethod.PUT)
    public ImSetupListResponseDTO getImSetupRevisionList(@RequestBody BaseRequestDTO req) {
        ImSetupListResponseDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = temperatureControlledMaterialService.getImSetupRevisionList(req);
            }
        } catch (Exception e) {
            response = new ImSetupListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "tcm/saveImSetup", method = RequestMethod.PUT)
    public SaveImSetupRequestDTO saveImSetup(@RequestBody SaveImSetupRequestDTO req) {
        SaveImSetupRequestDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = temperatureControlledMaterialService.saveImSetup(req);
            }
        } catch (Exception e) {
            response = new SaveImSetupRequestDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
}