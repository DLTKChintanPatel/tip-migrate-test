// LINT_TAG 5F93AA833B0D9DA547B0142EFD89594DB54DE9AED128CCD44716535BE9D05DB9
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
import com.tiptech.tipqaservices.service.UserInfo;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

/**
 *
 * @author CSD5597
 */
@RestController(value = "GDmCustomerRelController")
public class GDmCustomerRelController {
    
    
    final static Logger logger = LogManager.getLogger(GDmCustomerRelController.class);

    @Autowired
    private GDmCustomerRelService gDmCustomerRelService;

    @Autowired
    private GDmCustomerRelDAO gDmCustomerRelDAO;
    
    @Autowired
    private UserInfo userInfo;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "/dm/saveOrUpdateGDmCustomerRel", method = RequestMethod.PUT)
    public ResultDTO saveOrUpdateGDmCustomerRel(@RequestBody GDmCustomerRelRequestDTO request) throws Throwable {
        ResultDTO response = new ResultDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMtsEvaluation659"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = gDmCustomerRelService.saveOrUpdateCustomerRel(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMtsEvaluation659"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = gDmCustomerRelService.deleteGDmCustomerRel(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        //this end-point is not being called from front-end
        try {
            if (req != null) {
                gDmCustomerRelList = gDmCustomerRelDAO.getGDmCustomerRelList(req.getDmDocumentPk(), userInfo.getRestrictCustomer());
            }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return gDmCustomerRelList;
    }

}
