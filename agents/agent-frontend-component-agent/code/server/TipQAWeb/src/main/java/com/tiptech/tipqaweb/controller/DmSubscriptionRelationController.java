// LINT_TAG 718649C20B67BF5AB4E795604861A5295BF65E047200D1E8F806BC3C3CBB45E6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dao.DmSubscriptionRelationDAO;
import com.tiptech.tipqadatamodel.domain.DmSubscriptionRelation;
import com.tiptech.tipqadatamodel.dto.DmSubscriptionRelationRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmSubscriptionRelationResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.service.DmSubscriptionRelationService;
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
@RestController(value = "DmSubscriptionRelationController")
public class DmSubscriptionRelationController {

    final static Logger logger = LogManager.getLogger(DmSubscriptionRelationController.class);

    @Autowired
    private DmSubscriptionRelationService dmSubscriptionRelationService;

    @Autowired
    private DmSubscriptionRelationDAO dmSubscriptionRelationDAO;

    @RequestMapping(value = "/dm/saveOrUpdateDmSubscriptionRel", method = RequestMethod.PUT)
    public ResultDTO saveOrUpdateDmSubscriptionRel(@RequestBody DmSubscriptionRelationRequestDTO request) throws Throwable {
        ResultDTO response = new ResultDTO();
        //this end-point is not being called from front-end
        try {
            response = dmSubscriptionRelationService.saveOrUpdateDmSubscriptionRel(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ResultDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "dm/deleteDmSubscriptionRel", method = RequestMethod.PUT)
    public ResultDTO deleteDmSubscriptionRelation(@RequestBody DmSubscriptionRelation req) {
        ResultDTO response = new ResultDTO();
        //this end-point is not being called from front-end
        try {

            if (req != null) {
                response = dmSubscriptionRelationService.deleteDmSubscriptionRel(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new ResultDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/dm/getDmSubscriptionRelList", method = RequestMethod.PUT)
    public List<DmSubscriptionRelationResponseDTO> getDmSubscriptionRelList(@RequestBody DmSubscriptionRelationRequestDTO req) throws Exception {
        List<DmSubscriptionRelationResponseDTO> dmSubscriptionRelList = new ArrayList<>();
        ResultDTO response = new ResultDTO();
        //this end-point is not being called from front-end
        try {
            if (req != null) {
                dmSubscriptionRelList = dmSubscriptionRelationDAO.getDmSubscriptionRelationList(req.getBusinessUnit(), req.getDmsn());
            }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return dmSubscriptionRelList;
    }

}
