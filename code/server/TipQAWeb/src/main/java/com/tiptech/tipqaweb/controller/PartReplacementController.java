// LINT_TAG BB9D5456E96250AED265D7F2D68B4040B642B489655B76B675B4CEF439396EB9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.PartChangeRequestDTO;
import com.tiptech.tipqaservices.dto.PartChangeResponseDTO;
import com.tiptech.tipqaservices.dto.PartReplacementPartNumberRequestDTO;
import com.tiptech.tipqaservices.dto.PartReplacementPartNumberResponseDTO;
import com.tiptech.tipqaservices.dto.PartReplacementSnParameterRequestDTO;
import com.tiptech.tipqaservices.dto.PartReplacementSnParameterResponseDTO;
import com.tiptech.tipqaservices.dto.UpdatePartChangeRequestDTO;
import com.tiptech.tipqaservices.dto.UpdatePartChangeResponseDTO;
import com.tiptech.tipqaservices.service.PartReplacementService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "PartReplacementController")
public class PartReplacementController {

    final static Logger logger = LogManager.getLogger(PartReplacementController.class);

    @Autowired
    PartReplacementService partReplacementService;

    @RequestMapping(value = "/partReplacement/getSNParameter", method = RequestMethod.PUT)
    public PartReplacementSnParameterResponseDTO validateSnPrameter(@RequestBody PartReplacementSnParameterRequestDTO requestDTO) throws Exception {
        PartReplacementSnParameterResponseDTO responseDTO = null;
        //this end-point is not being called from front-end
        try {
            if (requestDTO != null && requestDTO.validate()) {
                responseDTO = partReplacementService.getSNParameter(requestDTO);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            responseDTO = new PartReplacementSnParameterResponseDTO();
            responseDTO.setMessage(e.getMessage());
        }
        return responseDTO;
    }

    @RequestMapping(value = "/partReplacement/getPartNumberBySn", method = RequestMethod.PUT)
    public PartReplacementPartNumberResponseDTO validateUlSn(@RequestBody PartReplacementPartNumberRequestDTO requestDTO) throws Exception {
        PartReplacementPartNumberResponseDTO responseDTO = null;
        //this end-point is not being called from front-end
        try {
            if (requestDTO != null && requestDTO.validate()) {
                responseDTO = partReplacementService.getSNParameter(requestDTO);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            responseDTO = new PartReplacementPartNumberResponseDTO();
            responseDTO.setMessage(e.getMessage());
        }
        return responseDTO;
    }

    @RequestMapping(value = "/partReplacement/getllPartNumberByllSn", method = RequestMethod.PUT)
    public PartReplacementPartNumberResponseDTO validateLlSn(@RequestBody PartReplacementPartNumberRequestDTO requestDTO) throws Exception {
        PartReplacementPartNumberResponseDTO responseDTO = null;
        //this end-point is not being called from front-end
        try {
            if (requestDTO != null && requestDTO.validate()) {
                responseDTO = partReplacementService.getLlSNParameter(requestDTO);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            responseDTO = new PartReplacementPartNumberResponseDTO();
            responseDTO.setMessage(e.getMessage());
        }
        return responseDTO;
    }

    @RequestMapping(value = "/partReplacement/getRrecordToChangePart", method = RequestMethod.PUT)
    public PartChangeResponseDTO getRecord(@RequestBody PartChangeRequestDTO requestDTO) throws Exception {
        PartChangeResponseDTO responseDTO = null;
        //this end-point is not being called from front-end
        try {
            if (requestDTO != null && requestDTO.validate()) {
                responseDTO = partReplacementService.getRecordsToChangePart(requestDTO);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            responseDTO = new PartChangeResponseDTO();
            responseDTO.setMessage(e.getMessage());
        }
        return responseDTO;
    }

    @RequestMapping(value = "/partReplacement/updateRrecordToChangePart", method = RequestMethod.PUT)
    public UpdatePartChangeResponseDTO updateRecord(@RequestBody UpdatePartChangeRequestDTO requestDTO) throws Exception {
        UpdatePartChangeResponseDTO responseDTO = null;
        //this end-point is not being called from front-end
        try {
            if (requestDTO != null && requestDTO.validate()) {
                responseDTO = partReplacementService.updateRecordsToChangePart(requestDTO);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            responseDTO = new UpdatePartChangeResponseDTO();
            responseDTO.setMessage(e.getMessage());
        }
        return responseDTO;
    }

}
