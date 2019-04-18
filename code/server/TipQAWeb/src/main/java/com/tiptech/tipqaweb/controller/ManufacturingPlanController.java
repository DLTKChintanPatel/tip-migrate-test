// LINT_TAG 8EAE78431BC08BCC7C2555A5DEB0B67AE267A48B36E4E0D06EABE9E6B8A74D3D
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqaservices.dto.DeleteGdProgramToLoginRequestDTO;
import com.tiptech.tipqaservices.dto.GPlanningTypeRequestDTO;
import com.tiptech.tipqaservices.dto.GPlanningTypeResponseDTO;
import com.tiptech.tipqaservices.dto.GPlanningTypeResponseListDTO;
import com.tiptech.tipqaservices.dto.GPlanningTypeUpdateRequestDTO;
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
    
    @RequestMapping(value = "gd/getGPlanningTypeList", method = RequestMethod.PUT)
    public GPlanningTypeResponseListDTO getGPlanningTypeList(@RequestBody GPlanningTypeRequestDTO request){
        GPlanningTypeResponseListDTO response = null;
        try {
            if(request != null && request.validate()){
                response = manufacturingPlanService.getGPlanningTypeList(request);
            }
        } catch (Exception e) {
            response = new GPlanningTypeResponseListDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        return response;
    }
    
    @RequestMapping(value = "gd/saveOrUpdateGPlanningType", method = RequestMethod.PUT)
    public GPlanningTypeResponseDTO saveOrUpdateGPlanningType(@RequestBody GPlanningTypeUpdateRequestDTO request) {
        GPlanningTypeResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = manufacturingPlanService.saveOrUpdateGPlanningType(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GPlanningTypeResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
}
