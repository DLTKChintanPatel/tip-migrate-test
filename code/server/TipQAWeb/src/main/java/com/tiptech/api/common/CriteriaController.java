package com.tiptech.api.common;

import com.tiptech.api.info.ApplicationHealthController;
import com.tiptech.tipqadatamodel.dto.*;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.service.ApplicationHealthService;
import com.tiptech.tipqaservices.service.CriteriaService;
import com.tiptech.tipqaservices.service.PartGroupService;
import com.tiptech.tipqaservices.service.ReceivingInspectionCodeMaintenanceService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "CriteriaControllerAPI")
public class CriteriaController {
    final static Logger logger = LogManager.getLogger(ApplicationHealthController.class);

    @Autowired
    private CriteriaService criteriaService;

    @Autowired
    private ReceivingInspectionCodeMaintenanceService riCodeMaintenanceService;

    /*@Autowired
    private PartGroupService partGroupService;

    @RequestMapping(value = "/api/createOrUpdateIpCommodityToCommonCriteria", method = RequestMethod.PUT)
    public BaseDTO createOrUpdateIpCommodityToCommonCrit(@RequestBody IpCommodityToCommonCritRequestDTO request){
        BaseDTO response = null;
        try {
            response = criteriaService.createOrUpdateIpCommodityToCommonCriteria(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }


    @RequestMapping(value = "/api/deleteIpCommodityToCommonCriteria", method = RequestMethod.PUT)
    public BaseDTO deleteIpCommodityToCommonCrit(@RequestBody IpCommodityToCommonCritRequestDTO request){
        BaseDTO response = null;
        try {
            response = criteriaService.deleteIpCommodityToCommonCriteria(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/api/createOrUpdatePartGroupToCommonCriteria", method = RequestMethod.PUT)
    public BaseDTO createOrUpdatePartGroupToCommonCrit(@RequestBody PartGroupToCommonCriteriaRequestDTO request){
        BaseDTO response = null;
        try {
            response = partGroupService.createOrUpdatePartGroupToCommonCriteria(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/api/deletePartGroupToCommonCriteria", method = RequestMethod.PUT)
    public BaseDTO deletePartGroupToCommonCriteria(@RequestBody PartGroupToCommonCriteriaRequestDTO request){
        BaseDTO response = null;
        try {
            response = partGroupService.deletePartGroupToCommonCriteria( request );
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }*/

    @RequestMapping(value = "/api/updateIPCommonCriteria", method = RequestMethod.PUT)
    public BaseDTO updateIPCommonCriteria(@RequestBody CreateOrUpdateIPCommonDTO request){
        BaseDTO response = null;
        try {
            response = criteriaService.updateIPCommonCriteria(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/api/updateRICommonCriteria", method = RequestMethod.PUT)
    public BaseDTO updateRICommonCriteria(@RequestBody CreateOrUpdateRICommonDTO request){
        BaseDTO response = null;
        try {
            response = riCodeMaintenanceService.updateRICommonCriteria(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/api/updateRISpecificCriteria", method = RequestMethod.PUT)
    public BaseDTO updateRISpecificCriteria(@RequestBody CreateOrUpdateRISpecificDTO request){
        BaseDTO response = null;
        try {
            response = riCodeMaintenanceService.updateRISpecificCriteria(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/api/updateRICriteriaRelation", method = RequestMethod.PUT)
    public BaseDTO updateRICriteriaRelation(@RequestBody RICriteriaRelationRequestDTO request){
        BaseDTO response = null;
        try {
            if(request.validate()) {
                response = criteriaService.updateRICriteriaRelation(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }


}
