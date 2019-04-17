// LINT_TAG F166403FC751AF5ADBF70599889966C7F556F67BE67E1BF58C53FDCE02258D88
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqaservices.dto.DeleteGdProgramToLoginRequestDTO;
import com.tiptech.tipqaservices.dto.GdProgramToLoginListRequestDTO;
import com.tiptech.tipqaservices.dto.GdProgramToLoginListResponseDTO;
import com.tiptech.tipqaservices.dto.SaveUpdateGdProgramToLoginRequestDTO;
import com.tiptech.tipqaservices.service.ManufacturingPlanService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "ManufacturingPlanController")
public class ManufacturingPlanController {
    
    final static Logger logger = LogManager.getLogger(ManufacturingPlanController.class);
    
    @Autowired
    private ManufacturingPlanService manufacturingPlanService;
    
    @RequestMapping(value = "gd/getGdProgramToLoginList", method = RequestMethod.PUT)
    public GdProgramToLoginListResponseDTO getGdProgramToLoginList(@RequestBody GdProgramToLoginListRequestDTO request) {
        GdProgramToLoginListResponseDTO response = null;
        try {
            if(request != null && request.validate()) {
                response = manufacturingPlanService.getGdProgramToLoginList(request);
            }
        } catch (Exception e) {
            response = new GdProgramToLoginListResponseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        
        return response;
    }
    
    @RequestMapping(value = "gd/saveUpdateGdProgramToLogin", method = RequestMethod.PUT)
    public BaseDTO saveUpdateGdProgramToLogin(@RequestBody SaveUpdateGdProgramToLoginRequestDTO request) {
        BaseDTO response = null;
        try {
            if(request != null && request.validate()) {
                response = manufacturingPlanService.saveUpdateGdProgramToLogin(request);
            }
        } catch (Exception e) {
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        
        return response;
    }
    
    @RequestMapping(value = "gd/deleteGdProgramToLogin", method = RequestMethod.PUT)
    public BaseDTO deleteGdProgramToLogin(@RequestBody DeleteGdProgramToLoginRequestDTO request) {
        BaseDTO response = null;
        try {
            if(request != null && request.validate()) {
                response = manufacturingPlanService.deleteGdProgramToLogin(request);
            }
        } catch (Exception e) {
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        
        return response;
    }
}
