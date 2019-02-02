// LINT_TAG 7AD43F0517549C6375121B8762C63B2841A780683ADAAB67C4CBAF6FC311F53C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dao.GDmVendorRelDAO;
import com.tiptech.tipqadatamodel.domain.GDmVendorRel;
import com.tiptech.tipqadatamodel.dto.GDmVendorRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.GDmVendorRelationRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.service.GDmVendorRelService;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author CSD5597
 */
@RestController(value = "GDmVendorRelController")
public class GDmVendorRelController {

    final static Logger logger = LogManager.getLogger(GDmVendorRelController.class);

    @Autowired
    private GDmVendorRelService gDmVendorRelService;
    
     @Autowired
    private GDmVendorRelDAO gDmVendorRelDAO;

    @RequestMapping(value = "/dm/saveOrUpdateGDmVendorRel", method = RequestMethod.PUT)
    public ResultDTO saveOrUpdateGDmVendorRel(@RequestBody GDmVendorRelRequestDTO request) throws Throwable {
        ResultDTO response = new ResultDTO();
        try {
            response = gDmVendorRelService.saveOrUpdateGDmVendorRel(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ResultDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "dm/deleteGDmVendorRel", method = RequestMethod.PUT)
    public ResultDTO deleteGDmVendorRel(@RequestBody GDmVendorRel req) {
        ResultDTO response = new ResultDTO();

        try {

            if (req != null) {
                response = gDmVendorRelService.deleteGDmVendorRel(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new ResultDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/dm/getGDmVendorRelList", method = RequestMethod.PUT)
    public List<GDmVendorRelationRequestDTO> getGDmVendorRelList(@RequestBody GDmVendorRelRequestDTO req) throws Exception {
        List<GDmVendorRelationRequestDTO> gDmVendorRelList = new ArrayList<>();
         ResultDTO response = new ResultDTO();
        try {
            if (req != null) {
                gDmVendorRelList = gDmVendorRelDAO.getGDmVendorRelList(req.getBusinessUnit(), req.getDmsn());
            }
           
        } catch (Exception e) { 
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return gDmVendorRelList;
    }
    
    @RequestMapping(value = "/dm/getGDmCustomVendorRelList", method = RequestMethod.PUT) // This method is for testing custom querys for filtering the data
    public List<GDmVendorRelationRequestDTO> getGDmCustomVendorRelList(@RequestBody GDmVendorRelRequestDTO req) throws Exception {
        List<GDmVendorRelationRequestDTO> gDmVendorRelList = new ArrayList<>();
         ResultDTO response = new ResultDTO();
        try {
            if (req != null) {
                gDmVendorRelList = gDmVendorRelDAO.getGDmCustomVendorRelList(req.getBusinessUnit(), req.getDmsn());
            }
           
        } catch (Exception e) { 
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return gDmVendorRelList;
    }

}
