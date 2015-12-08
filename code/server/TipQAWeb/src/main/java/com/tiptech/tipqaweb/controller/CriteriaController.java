//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaweb.dto.CommonCriteriaLookupRequestDTO;
import com.tiptech.tipqaweb.dto.CommonCriteriaLookupResponseDTO;
import com.tiptech.tipqaweb.service.CriteriaService;
import org.apache.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class CriteriaController {
    
    final static Logger logger = Logger.getLogger(CriteriaController.class);
    
    @Autowired
    private CriteriaService criteriaService;
    
    @RequestMapping(value = "/commonCriteriaLookup", method = RequestMethod.PUT)
    public CommonCriteriaLookupResponseDTO commonCriteriaLookup(@RequestBody CommonCriteriaLookupRequestDTO request){
        try{
            CommonCriteriaLookupResponseDTO response = criteriaService.lookupCommonCriteria(request);
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage());
            CommonCriteriaLookupResponseDTO response = new CommonCriteriaLookupResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
}
