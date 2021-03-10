// LINT_TAG B74CC66FFCA8DE0690017F15444CE97BF447560B4F8EA67AB6C8C365E1092F30
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dao.FmeTaskPlanTemplateDAO;
import com.tiptech.tipqadatamodel.dto.FmeTaskPlanTemplateUpperRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.FmeTaskPlanTemplateListRequestDTO;
import com.tiptech.tipqaservices.dto.FmeTaskPlanTemplateListResponseDTO;
import com.tiptech.tipqaservices.dto.FmeTaskPlanTemplateLowerListResponseDTO;
import com.tiptech.tipqaservices.dto.FmeTaskPlanTemplateLowerRequestDTO;
import com.tiptech.tipqaservices.dto.FmeTaskPlanTemplateUpperResponseDTO;
import com.tiptech.tipqaservices.dto.FmeTaskPlanTemplatesResponseDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.service.FmeTaskPlanTemplateService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author Vinod Odapally
 */
@RestController(value = "FmeTaskPlanTemplateController")
public class FmeTaskPlanTemplateController {

    final static Logger logger = LogManager.getLogger(FmeTaskPlanTemplateController.class);

    @Autowired
    private FmeTaskPlanTemplateService fmeTaskPlanTemplateService;

    @Autowired
    private FmeTaskPlanTemplateDAO fmeTaskPlanTemplateDAO;

    @RequestMapping(value = "fme/getFmeTaskPlanTemplates", method = RequestMethod.PUT)
    public FmeTaskPlanTemplatesResponseDTO getFmeTaskPlanTemplates(@RequestBody FmeTaskPlanTemplateListRequestDTO req) {
        FmeTaskPlanTemplatesResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = fmeTaskPlanTemplateService.getFmeTaskPlanTemplate(req);
            }
        } catch (Exception e) {
            response = new FmeTaskPlanTemplatesResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "fme/getFmeTaskPlanTemplateUpperList", method = RequestMethod.PUT)
    public FmeTaskPlanTemplateListResponseDTO getFmeTaskPlanTemplateUpperList(@RequestBody FmeTaskPlanTemplateUpperRequestDTO req) {
        FmeTaskPlanTemplateListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = fmeTaskPlanTemplateService.getFmeTaskPlanTemplateUpperList(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new FmeTaskPlanTemplateListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "fme/getFmeTaskPlanTemplateLowerList", method = RequestMethod.PUT)
    public FmeTaskPlanTemplateLowerListResponseDTO getFmeTaskPlanTemplateLowerList(@RequestBody FmeTaskPlanTemplateUpperRequestDTO req) {
        FmeTaskPlanTemplateLowerListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = fmeTaskPlanTemplateService.getFmeTaskPlanTemplateLowerList(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new FmeTaskPlanTemplateLowerListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "fme/SaveOrUpdateFmeTaskPlanTemplate", method = RequestMethod.PUT)
    public ResultDTO saveOrUpdateFmeTaskPlanTemplate(@RequestBody FmeTaskPlanTemplateUpperRequestDTO req) {
        ResultDTO response = new ResultDTO();
        try {

            if (req != null && req.validate()) {
                response = fmeTaskPlanTemplateService.saveOrUpdateFmeTaskPlanTempalte(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new ResultDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "fme/saveOrUpdateFmeTaskPlanTemplateUpper", method = RequestMethod.PUT)
    public FmeTaskPlanTemplateUpperResponseDTO saveOrUpdateFmeTaskPlanTemplateUpper(@RequestBody FmeTaskPlanTemplateUpperResponseDTO req) {
        FmeTaskPlanTemplateUpperResponseDTO response = new FmeTaskPlanTemplateUpperResponseDTO();
        try {

            if (req != null && req.validate()) {
                response = fmeTaskPlanTemplateService.saveOrUpdateFmeTaskPlanTemplateUpper(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new FmeTaskPlanTemplateUpperResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "fme/saveOrUpdateOrDeleteFmeTaskPlanTemplateLowerList", method = RequestMethod.PUT)
    public FmeTaskPlanTemplateLowerListResponseDTO saveOrUpdateOrDeleteFmeTaskPlanTemplateLowerList(@RequestBody FmeTaskPlanTemplateLowerListResponseDTO req) {
        FmeTaskPlanTemplateLowerListResponseDTO response = new FmeTaskPlanTemplateLowerListResponseDTO();
        try {

            if (req != null && req.validate()) {
                response = fmeTaskPlanTemplateService.saveOrUpdateOrDeleteFmeTaskPlanTemplateLowerList(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new FmeTaskPlanTemplateLowerListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "fme/deleteFmeTaskPlanTemplateLower", method = RequestMethod.PUT)
    public ResultDTO deleteFmeTaskPlanTemplateLower(@RequestBody FmeTaskPlanTemplateLowerRequestDTO req) {
        ResultDTO response = new ResultDTO();
        boolean isDeleted = false;
        try {

            if (req != null) {
                isDeleted = fmeTaskPlanTemplateDAO.deleteFmeTaskTemplateLowerData(req.getTemplateLLSN(), req.getBusinessUnit());
                if (isDeleted) {
                    response.setSuccess(isDeleted);
                    response.setMessage("RECORD_DELETED");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                }
            }

        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new ResultDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

}
