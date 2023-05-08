package com.tiptech.api.md;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.OperationToCommonCriteriaRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.service.OperationCodeService;
import com.tiptech.tipqaweb.controller.OperationCodeController;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import  com.tiptech.tipqaservices.service.UserService;

@RestController(value = "OperationcodeControllerAPI")
public class OperationcodeController {
    final static Logger logger = LogManager.getLogger(OperationCodeController.class);

    @Autowired
    private OperationCodeService operationCodeService;

    @Autowired
    private UserService userservice;

    @RequestMapping(value = "/api/createOrUpdateOperationToCommonCriteria", method = RequestMethod.PUT)
    public BaseDTO createOrUpdateOperationToCommonCriteria(@RequestBody OperationToCommonCriteriaRequestDTO request){
        BaseDTO response = null;
        Map menuAccessMap = userservice.getMenuAccessMapForApi(request.getLoginId(), request.getBusinessUnit());
        String[] menuAccessMapValues = {"IPfrmIpOperationToCrit121"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = operationCodeService.createOrUpdateOperationCodeToCommonCriteria(request);
            }else{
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

    @RequestMapping(value = "/api/getOperationCodeQueryResult", method = RequestMethod.PUT)
    public OperationCodeQueryResponseDTO getOperationCodeQueryList(@RequestBody OperationCodeQueryRequestDTO request){
        OperationCodeQueryResponseDTO response = null;
        try {
            response = operationCodeService.getOperationCodeQueryResult(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new OperationCodeQueryResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/api/deleteOperationToCommonCriteria", method = RequestMethod.PUT)
    public BaseDTO deleteOperationCodeToCommonCriteriaList(@RequestBody OperationToCommonCriteriaRequestDTO request){
        BaseDTO response = null;
        Map menuAccessMap = userservice.getMenuAccessMapForApi(request.getLoginId(), request.getBusinessUnit());
        String[] menuAccessMapValues = {"IPfrmIpOperationToCrit121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = operationCodeService.deleteOperationCodeToCommonCriteria(request);
            }else{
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
}
