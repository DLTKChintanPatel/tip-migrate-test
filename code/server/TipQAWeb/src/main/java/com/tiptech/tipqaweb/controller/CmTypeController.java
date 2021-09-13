// LINT_TAG 6FDE4AFD72FEEAC624F0104CF08B6C8D476558BF52E4912CA9274BC4CD601554
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.CmTypeHistListResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeRequestDTO;
import com.tiptech.tipqaservices.dto.CmTypeSaveOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.CmTypeSaveOrUpdateResponseDTO;
import com.tiptech.tipqaservices.service.CmTypeService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "CmTypeController")
public class CmTypeController {

    final static Logger logger = LogManager.getLogger(CmTypeController.class);

    @Autowired
    private CmTypeService cmTypeService;

    @RequestMapping(value = "cm/getCmTypeList", method = RequestMethod.PUT)
    public CmTypeListResponseDTO getCmTypeList(@RequestBody BaseRequestDTO request) {
        CmTypeListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = cmTypeService.getCmTypeList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CmTypeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "cm/getCmTypeHistList", method = RequestMethod.PUT)
    public CmTypeHistListResponseDTO getCmTypeHistList(@RequestBody CmTypeRequestDTO request) {
        CmTypeHistListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = cmTypeService.getCmTypeHistList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CmTypeHistListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "cm/saveOrUpdateCmType", method = RequestMethod.PUT)
    public CmTypeSaveOrUpdateResponseDTO saveOrUpdateCmType(@RequestBody CmTypeSaveOrUpdateRequestDTO request) {
        CmTypeSaveOrUpdateResponseDTO response = null;
        try {
            response = cmTypeService.saveOrUpdateCmType(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CmTypeSaveOrUpdateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "cm/deleteCmType", method = RequestMethod.PUT)
    public BaseDTO deleteCmType(@RequestBody CmTypeRequestDTO request) {
        BaseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = cmTypeService.deleteCmType(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "cm/getCmTypesToCreate", method = RequestMethod.PUT)
    public CmTypeListResponseDTO getApqTypesToCreate(@RequestBody BaseRequestDTO request) {
        CmTypeListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = cmTypeService.getCmTypesToCreate(request);
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new CmTypeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
