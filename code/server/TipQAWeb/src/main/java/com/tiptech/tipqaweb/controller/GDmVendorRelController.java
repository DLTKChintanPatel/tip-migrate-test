// LINT_TAG A3E58E6C7FA14E0384AF152CA572B1D2DF1A33896B0DADC6C8B626EE363A068A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dao.GDmVendorRelDAO;
import com.tiptech.tipqadatamodel.domain.GDmVendorRel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GDmVendorRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.GDmVendorRelRequestFromSmDTO;
import com.tiptech.tipqadatamodel.dto.GDmVendorRelResponseDTO;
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

import javax.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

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

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "/dm/saveOrUpdateGDmVendorRel", method = RequestMethod.PUT)
    public GDmVendorRelResponseDTO saveOrUpdateGDmVendorRel(@RequestBody GDmVendorRelRequestDTO request) throws Throwable {
        GDmVendorRelResponseDTO response = new GDmVendorRelResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMtsEvaluation659"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = gDmVendorRelService.saveOrUpdateGDmVendorRel(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GDmVendorRelResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/dm/saveGDmVendorRelFromSm", method = RequestMethod.PUT)
    public BaseDTO saveGDmVendorRelFromSm(@RequestBody GDmVendorRelRequestFromSmDTO request) throws Throwable {
        BaseDTO response;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMtsEvaluation659"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = gDmVendorRelService.saveOrUpdateGDmVendorRelFromSm(request);
            } else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "dm/deleteGDmVendorRel", method = RequestMethod.PUT)
    public ResultDTO deleteGDmVendorRel(@RequestBody GDmVendorRel req) {
        ResultDTO response = new ResultDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMtsEvaluation659"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null) {
                    response = gDmVendorRelService.deleteGDmVendorRel(req);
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
    
    @RequestMapping(value = "/dm/getGDmVendorRelList", method = RequestMethod.PUT)
    public List<GDmVendorRelationRequestDTO> getGDmVendorRelList(@RequestBody GDmVendorRelRequestDTO req) throws Exception {
        List<GDmVendorRelationRequestDTO> gDmVendorRelList = new ArrayList<>();
         ResultDTO response = new ResultDTO();
         //this end-point is not being called from front-end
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
         //this end-point is not being called from front-end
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
