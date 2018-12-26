// LINT_TAG F1199675D3554B85F5597C011C334352D28EBA74473453EFF914A03A182A043C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller.codemaintenance;

import com.tiptech.tipqadatamodel.dto.JobTypeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.JobTypeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.JobTypeUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.JobTypeUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelClassListRequestDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelClassListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelClassUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelClassUpdateResponseDTO;
import com.tiptech.tipqaservices.service.TmCodeMaintService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author rs
 */
@RestController(value = "TmCodeMaintController")
public class TmCodeMaintController {
     
    final static Logger logger = LogManager.getLogger(CommonCodeMaintController.class);
     
    @Autowired
    private TmCodeMaintService tmCodeMaintService;
     
    @RequestMapping(value = "/cm/getJobTypeList", method = RequestMethod.PUT)
    public JobTypeListResponseDTO getJobTypeList(@RequestBody JobTypeListRequestDTO request) {
        JobTypeListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = tmCodeMaintService.getJobTypeList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new JobTypeListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSaveJobType", method = RequestMethod.PUT)
    public JobTypeUpdateResponseDTO updateSaveJobType(@RequestBody JobTypeUpdateRequestDTO request) {
        JobTypeUpdateResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = tmCodeMaintService.updateSaveJobType(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new JobTypeUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/getPersonnelClassList", method = RequestMethod.PUT)
    public PersonnelClassListResponseDTO getPersonnelClassList(@RequestBody PersonnelClassListRequestDTO request) {
        PersonnelClassListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = tmCodeMaintService.getPersonnelClassList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new PersonnelClassListResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/cm/updateSavePersonnelClass", method = RequestMethod.PUT)
    public PersonnelClassUpdateResponseDTO updateSavePersonnelClass(@RequestBody PersonnelClassUpdateRequestDTO request) {
        PersonnelClassUpdateResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = tmCodeMaintService.updateSavePersonnelClass(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new PersonnelClassUpdateResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
}
