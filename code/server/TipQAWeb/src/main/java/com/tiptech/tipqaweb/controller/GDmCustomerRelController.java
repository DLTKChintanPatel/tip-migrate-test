// LINT_TAG 522F34AC24F4148988A8D50CB50A3F7E6FF6754E694F2DCA67A4C1F5ACB1E452
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dao.GDmCustomerRelDAO;
import com.tiptech.tipqadatamodel.domain.GDmCustomerRel;
import com.tiptech.tipqadatamodel.domain.GDmCustomerRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.GDmCustomerRelResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.service.GDmCustomerRelService;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.stereotype.Controller;

/**
 *
 * @author CSD5597
 */
@Controller(value = "GDmCustomerRelController")
public class GDmCustomerRelController {
    
    
    final static Logger logger = LogManager.getLogger(GDmCustomerRelController.class);

    @Autowired
    private GDmCustomerRelService gDmCustomerRelService;

    @Autowired
    private GDmCustomerRelDAO gDmCustomerRelDAO;

    @RequestMapping(value = "/dm/saveOrUpdateGDmCustomerRel", method = RequestMethod.PUT)
    public ResultDTO saveOrUpdateGDmCustomerRel(@RequestBody GDmCustomerRelRequestDTO request) throws Throwable {
        ResultDTO response = new ResultDTO();
        try {
            response = gDmCustomerRelService.saveOrUpdateCustomerRel(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ResultDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "dm/deleteGDmCustomerRel", method = RequestMethod.PUT)
    public ResultDTO deleteGDmCustomerRel(@RequestBody GDmCustomerRel req) {
        ResultDTO response = new ResultDTO();

        try {

            if (req != null) {
                response = gDmCustomerRelService.deleteGDmCustomerRel(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new ResultDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/dm/getGDmCustomerRelList", method = RequestMethod.PUT)
    public List<GDmCustomerRelResponseDTO> getGDmCustomerRelList(@RequestBody GDmCustomerRelRequestDTO req) throws Exception {
        List<GDmCustomerRelResponseDTO> gDmCustomerRelList = new ArrayList<>();
        ResultDTO response = new ResultDTO();
        try {
            if (req != null) {
                gDmCustomerRelList = gDmCustomerRelDAO.getGDmCustomerRelList(req.getDmDocumentPk());
            }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return gDmCustomerRelList;
    }

}
