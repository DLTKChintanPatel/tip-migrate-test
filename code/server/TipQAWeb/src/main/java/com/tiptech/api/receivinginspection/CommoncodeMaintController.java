// LINT_TAG 8F3FA6D36A406BF597A3D70829E48953D8ED5A5807D0AEFFEF016AF66D21E321
package com.tiptech.api.receivinginspection;

import com.tiptech.api.nonconformance.NonconformanceController;
import com.tiptech.tipqadatamodel.dto.ClauseCodeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.ClauseCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupListRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupListResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.service.CommonCodeMaintService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "CommoncodeMaintControllerAPI")
public class CommoncodeMaintController {
    final static Logger logger = LogManager.getLogger(NonconformanceController.class);

    @Autowired
    private CommonCodeMaintService commonCodeMaintService;

    @RequestMapping(value = "/api/cm/listClauseCodes", method = RequestMethod.PUT)
    public ClauseCodeListResponseDTO listClauseCodes(@RequestBody ClauseCodeListRequestDTO req) {
        ClauseCodeListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = commonCodeMaintService.listClauseCodes(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new ClauseCodeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }


    @RequestMapping(value = "/api/cm/listPartGroups", method = RequestMethod.PUT)
    public PartGroupListResponseDTO listPartGroups(@RequestBody PartGroupListRequestDTO req) {
        PartGroupListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = commonCodeMaintService.listPartGroups(req);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new PartGroupListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

}
