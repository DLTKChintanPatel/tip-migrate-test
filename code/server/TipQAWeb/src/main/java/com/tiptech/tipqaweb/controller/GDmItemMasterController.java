// LINT_TAG EE7637932E9DB99FE5451FC08F7CDD4217270914F4E004186CCDA06428329648
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dao.GDmItemMasterDAO;
import com.tiptech.tipqadatamodel.domain.GDmItemMasterRel;
import com.tiptech.tipqadatamodel.dto.GDmItemMasterRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.GDmItemMasterRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.service.GDmItemMasterService;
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
@RestController(value = "GDmItemMasterController")
public class GDmItemMasterController {

    final static Logger logger = LogManager.getLogger(GDmItemMasterController.class);

    @Autowired
    private GDmItemMasterService gDmItemMasterService;

    @Autowired
    private GDmItemMasterDAO gDmItemMasterDAO;

    @RequestMapping(value = "/dm/saveOrUpdateGDmItemMasterRel", method = RequestMethod.PUT)
    public ResultDTO saveOrUpdateGDmItemMasterRel(@RequestBody GDmItemMasterRequestDTO request) throws Throwable {
        ResultDTO response = new ResultDTO();
        try {
            response = gDmItemMasterService.saveOrUpdateGDmItemMasterRel(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ResultDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "dm/deleteGDmItemMasterRel", method = RequestMethod.PUT)
    public ResultDTO deleteGDmItemMasterRel(@RequestBody GDmItemMasterRel req) {
        ResultDTO response = new ResultDTO();

        try {

            if (req != null) {
                response = gDmItemMasterService.deleteGDmItemMasterRel(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new ResultDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/dm/getGDmItemMasterRelList", method = RequestMethod.PUT)
    public List<GDmItemMasterRelResponseDTO> getGDmItemMasterRelList(@RequestBody GDmItemMasterRequestDTO req) throws Exception {
        List<GDmItemMasterRelResponseDTO> gDmItemMasterRelList = new ArrayList<>();
        ResultDTO response = new ResultDTO();
        try {
            if (req != null) {
                gDmItemMasterRelList = gDmItemMasterDAO.getGDmItemMasterRelList(req.getBusinessUnit(), req.getDmsn());
            }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return gDmItemMasterRelList;
    }

}
