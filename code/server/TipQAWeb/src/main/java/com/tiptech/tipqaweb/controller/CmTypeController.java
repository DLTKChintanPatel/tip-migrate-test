// LINT_TAG E361D27DFF485F70C20FAF33B0F532C6CC280834A72BF750E945BF52B05F7233
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.CmTypeListResponseDTO;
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
}
