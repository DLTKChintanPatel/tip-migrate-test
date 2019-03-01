// LINT_TAG 6BEF28D07C73F19310EBE4FD385ED6654BE44A477BED426821587977A0D9640F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.api.nonconformance;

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

@RestController(value = "NonconformanceControllerAPI")
public class NonconformanceController {
    
    final static Logger logger = LogManager.getLogger(NonconformanceController.class);
    
    @Autowired
    private NonconformanceService nonconformanceService;
    
    @RequestMapping(value = "/api/nc/createOrUpdate", method = RequestMethod.PUT)
    public @ResponseBody
    NcCreateAndUpdateRequestDTO createOrUpdateNc(@RequestBody NcCreateAndUpdateRequestDTO req) {
        NcCreateAndUpdateRequestDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = nonconformanceService.createOrUpdateNc(req);
            }
        } catch (Exception e) {
            response = new NcCreateAndUpdateRequestDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/api/Nonconformances/DefectCodes", method = RequestMethod.PUT)
    public @ResponseBody
    List<DefectCodeResponseDTO> getDefectCodes(@RequestBody SimpleCodeRequestDTO aRequest) {
        List<DefectCodeResponseDTO> response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = nonconformanceService.getNcDefectCodes(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.add(new DefectCodeResponseDTO());
            response.get(0).setMessage(e.getMessage());
        }
        return response;
    }
}
