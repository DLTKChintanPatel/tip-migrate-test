// LINT_TAG 180B6F72CD5F5C5FC8FB402F620F48F5647D097ACA51B91BE90B6A3176C91D38
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dao.GTaskPlanTemplateDAO;
import com.tiptech.tipqadatamodel.dto.GTaskPlanTemplateUpperRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.GTaskPLanTemplateListRequestDTO;
import com.tiptech.tipqaservices.dto.GTaskPlanTemplateListResponseDTO;
import com.tiptech.tipqaservices.dto.GTaskPlanTemplateLowerListResponseDTO;
import com.tiptech.tipqaservices.dto.GTaskPlanTemplateLowerRequestDTO;
import com.tiptech.tipqaservices.dto.GTaskPlanTemplateUpperResponseDTO;
import com.tiptech.tipqaservices.dto.GTaskPlanTemplatesResponseDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.service.GTaskPlanTemplateService;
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
@RestController(value = "GTaskPlanTemplateController")
public class GTaskPlanTemplateController {

    final static Logger logger = LogManager.getLogger(GTaskPlanTemplateController.class);

    @Autowired
    private GTaskPlanTemplateService gTaskPlanTemplateService;

    @Autowired
    private GTaskPlanTemplateDAO gTaskPlanTemplateDAO;

    @RequestMapping(value = "g/getGTaskPlanTemplates", method = RequestMethod.PUT)
    public GTaskPlanTemplatesResponseDTO getGTaskPlanTemplates(@RequestBody GTaskPLanTemplateListRequestDTO req) {
        GTaskPlanTemplatesResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = gTaskPlanTemplateService.getTaskPlanTemplate(req);
            }
        } catch (Exception e) {
            response = new GTaskPlanTemplatesResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "g/getGTaskPlanTemplateUpperList", method = RequestMethod.PUT)
    public GTaskPlanTemplateListResponseDTO getGTaskPlanTemplateUpperList(@RequestBody GTaskPlanTemplateUpperRequestDTO req) {
        GTaskPlanTemplateListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = gTaskPlanTemplateService.getGTaskPlanTemplateUpperList(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new GTaskPlanTemplateListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "g/getGTaskPlanTemplateLowerList", method = RequestMethod.PUT)
    public GTaskPlanTemplateLowerListResponseDTO getGTaskPlanTemplateLowerList(@RequestBody GTaskPlanTemplateUpperRequestDTO req) {
        GTaskPlanTemplateLowerListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = gTaskPlanTemplateService.getGTaskPlanTemplateLowerList(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new GTaskPlanTemplateLowerListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "g/SaveOrUpdateGTaskPlanTemplate", method = RequestMethod.PUT)
    public ResultDTO saveOrUpdateGTaskPlanTemplate(@RequestBody GTaskPlanTemplateUpperRequestDTO req) {
        ResultDTO response = new ResultDTO();
        try {

            if (req != null && req.validate()) {
                response = gTaskPlanTemplateService.saveOrUpdateGTaskPlanTempalte(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new ResultDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "g/saveOrUpdateGTaskPlanTemplateUpper", method = RequestMethod.PUT)
    public GTaskPlanTemplateUpperResponseDTO saveOrUpdateGTaskPlanTemplateUpper(@RequestBody GTaskPlanTemplateUpperResponseDTO req) {
        GTaskPlanTemplateUpperResponseDTO response = new GTaskPlanTemplateUpperResponseDTO();
        try {

            if (req != null && req.validate()) {
                response = gTaskPlanTemplateService.saveOrUpdateGTaskPlanTemplateUpper(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new GTaskPlanTemplateUpperResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "g/saveOrUpdateOrDeleteGTaskPlanTemplateLowerList", method = RequestMethod.PUT)
    public GTaskPlanTemplateLowerListResponseDTO saveOrUpdateOrDeleteGTaskPlanTemplateLowerList(@RequestBody GTaskPlanTemplateLowerListResponseDTO req) {
        GTaskPlanTemplateLowerListResponseDTO response = new GTaskPlanTemplateLowerListResponseDTO();
        try {

            if (req != null && req.validate()) {
                response = gTaskPlanTemplateService.saveOrUpdateOrDeleteGTaskPlanTemplateLowerList(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GTaskPlanTemplateLowerListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "g/deleteGTaskPlanTemplateLower", method = RequestMethod.PUT)
    public ResultDTO deleteGTaskPlanTemplateLower(@RequestBody GTaskPlanTemplateLowerRequestDTO req) {
        ResultDTO response = new ResultDTO();
        boolean isDeleted = false;
        try {

            if (req != null) {
                isDeleted = gTaskPlanTemplateDAO.deleteTaskCodeTemplateData(req.getTemplateLLSN(), req.getBusinessUnit());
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
