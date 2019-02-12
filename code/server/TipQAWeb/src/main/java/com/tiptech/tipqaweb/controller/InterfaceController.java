// LINT_TAG 319FE4E0D494DED84C1D6C32A71D1991A3AF790068B5EE5F84666D4B2F1A6367
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.domain.GInterfaceProfileBu;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileListResponseDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileRequestDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqaservices.service.InterfaceService;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author mob
 */
@RestController(value = "InterfaceController")
public class InterfaceController {
    
    final static Logger logger = LogManager.getLogger(InterfaceController.class);
    
    @Autowired
    private InterfaceService interfaceService;

    @RequestMapping(value = "/interface/getProfile", method = RequestMethod.PUT)
    public @ResponseBody
    InterfaceProfileListResponseDTO getInterfaceProfile(@RequestBody InterfaceProfileRequestDTO request) {
        InterfaceProfileListResponseDTO response = new InterfaceProfileListResponseDTO();
        try {
            if (request != null && request.validate()) {
                List<InterfaceProfileToBuDTO> list = new ArrayList<>();
                list.add(interfaceService.getInterfaceProfile(request.getProfileName(), request.getBusinessUnit()));
                response.setInterfaceProfileToBuDTO(list);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/interface/getProfiles", method = RequestMethod.PUT)
    public @ResponseBody
    InterfaceProfileListResponseDTO getInterfaceProfiles(@RequestBody InterfaceProfileRequestDTO request) {
        InterfaceProfileListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = interfaceService.getInterfaceProfiles(request.getBusinessUnit());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new InterfaceProfileListResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/interface/saveProfile", method = RequestMethod.PUT)
    public @ResponseBody
    Boolean saveInterfaceProfile(@RequestBody InterfaceProfileRequestDTO request) {
        Boolean response = false;
        try {
            if (request != null && request.validate()) {
                response = interfaceService.saveInterfaceProfile(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            //response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/interface/deleteProfile", method = RequestMethod.PUT)
    public @ResponseBody
    Boolean deleteInterfaceProfile(@RequestBody InterfaceProfileRequestDTO request) {
        Boolean response = false;
        try {
            if (request != null && request.validate()) {
                response = interfaceService.saveInterfaceProfile(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            //response.setMessage(e.getMessage());
        }
        return response;
    }

    //for debugging
    @RequestMapping(value = "/interface/getProfileBu", method = RequestMethod.PUT)
    public @ResponseBody
    List<GInterfaceProfileBu> getInterfaceProfileBu(@RequestBody InterfaceProfileRequestDTO request) {
        List<GInterfaceProfileBu> response = null;
        try {
            if (request != null && request.validate()) {
                response = interfaceService.getInterfaceProfileBu(request.getBusinessUnit());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
        }
        return response;
    }

}
