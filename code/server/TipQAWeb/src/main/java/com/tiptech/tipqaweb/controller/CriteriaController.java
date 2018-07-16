//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.CommonCriteriaLookupRequestDTO;
import com.tiptech.tipqaservices.dto.CommonCriteriaLookupResponseDTO;
import com.tiptech.tipqaservices.dto.SingleCommonCriteriaLookupRequestDTO;
import com.tiptech.tipqaservices.dto.SingleCommonCriteriaLookupResponseDTO;
import com.tiptech.tipqaservices.service.CriteriaService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "CriteriaController")
public class CriteriaController {

    final static Logger logger = LogManager.getLogger(CriteriaController.class);

    @Autowired
    private CriteriaService criteriaService;

    @RequestMapping(value = "/commonCriteriaLookup", method = RequestMethod.PUT)
    public CommonCriteriaLookupResponseDTO commonCriteriaLookup(@RequestBody CommonCriteriaLookupRequestDTO request) {
        CommonCriteriaLookupResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                //CommonCriteriaLookupResponseDTO response = criteriaService.lookupCommonCriteria(request);
                response = criteriaService.lookupCommonCriteria(request);
            }
        } catch (Exception e) {
            //System.out.println(request.toString());
            logger.error(e.getMessage(), e);
            //CommonCriteriaLookupResponseDTO response = new CommonCriteriaLookupResponseDTO();
            response = new CommonCriteriaLookupResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/singleCommonCriteriaLookup", method = RequestMethod.PUT)
    public SingleCommonCriteriaLookupResponseDTO singleCommonCriteriaLookup(@RequestBody SingleCommonCriteriaLookupRequestDTO request) {
        SingleCommonCriteriaLookupResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                //SingleCommonCriteriaLookupResponseDTO response = criteriaService.lookupSingleCommonCriteria(request);
                response = criteriaService.lookupSingleCommonCriteria(request);
            }
        } catch (Exception e) {
            //System.out.println(request.toString());
            logger.error(e.getMessage(), e);
            //SingleCommonCriteriaLookupResponseDTO response = new SingleCommonCriteriaLookupResponseDTO();
            response = new SingleCommonCriteriaLookupResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
}
