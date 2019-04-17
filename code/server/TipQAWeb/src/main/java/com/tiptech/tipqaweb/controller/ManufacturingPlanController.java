// LINT_TAG 329189F0140E5E09C6BC6921C25B1DBA6A942047D15FC9B3E511F942A184F972
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqaservices.dto.DeleteGdProgramToLoginRequestDTO;
import com.tiptech.tipqaservices.dto.GdProgramToLoginListRequestDTO;
import com.tiptech.tipqaservices.dto.GdProgramToLoginListResponseDTO;
import com.tiptech.tipqaservices.dto.SaveUpdateGdProgramToLoginRequestDTO;
import com.tiptech.tipqaservices.dto.SaveUpdateGdProgramToLoginResponseDTO;
import com.tiptech.tipqaservices.service.ManufacturingPlanService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "ManufacturingPlanController")
public class ManufacturingPlanController {
    
    final static Logger logger = LogManager.getLogger(ManufacturingPlanController.class);
    
    @Autowired
    private ManufacturingPlanService manufacturingPlanService;
    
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
    
    public SaveUpdateGdProgramToLoginResponseDTO saveUpdateGdProgramToLogin(@RequestBody SaveUpdateGdProgramToLoginRequestDTO request) {
        SaveUpdateGdProgramToLoginResponseDTO response = null;
        try {
            if(request != null && request.validate()) {
                response = manufacturingPlanService.saveUpdateGdProgramToLogin(request);
            }
        } catch (Exception e) {
            response = new SaveUpdateGdProgramToLoginResponseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
        }
        
        return response;
    }
    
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
