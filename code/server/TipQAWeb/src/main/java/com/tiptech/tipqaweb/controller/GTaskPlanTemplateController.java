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

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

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

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "g/getGTaskPlanTemplates", method = RequestMethod.PUT)
    public GTaskPlanTemplatesResponseDTO getGTaskPlanTemplates(@RequestBody GTaskPLanTemplateListRequestDTO req) {
        GTaskPlanTemplatesResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"APQfrmApqProcess1075", "CMfrmCmProcess1130", "DMfrmDmProcess646", "RSKfrmRskProcess1114"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = gTaskPlanTemplateService.getTaskPlanTemplate(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmGTaskPlanTemplates657", "APQfrmApqTaskPlanTemplates1079", "CMfrmCmTaskPlanTemplate1134"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = gTaskPlanTemplateService.getGTaskPlanTemplateUpperList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmGTaskPlanTemplates657", "APQfrmApqTaskPlanTemplates1079", "CMfrmCmTaskPlanTemplate1134"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = gTaskPlanTemplateService.getGTaskPlanTemplateLowerList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmGTaskPlanTemplates657", "APQfrmApqTaskPlanTemplates1079", "CMfrmCmTaskPlanTemplate1134"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = gTaskPlanTemplateService.saveOrUpdateGTaskPlanTempalte(req);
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
    
    @RequestMapping(value = "g/saveOrUpdateGTaskPlanTemplateUpper", method = RequestMethod.PUT)
    public GTaskPlanTemplateUpperResponseDTO saveOrUpdateGTaskPlanTemplateUpper(@RequestBody GTaskPlanTemplateUpperResponseDTO req) {
        GTaskPlanTemplateUpperResponseDTO response = new GTaskPlanTemplateUpperResponseDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmGTaskPlanTemplates657", "APQfrmApqTaskPlanTemplates1079", "CMfrmCmTaskPlanTemplate1134"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = gTaskPlanTemplateService.saveOrUpdateGTaskPlanTemplateUpper(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"DMfrmGTaskPlanTemplates657", "APQfrmApqTaskPlanTemplates1079", "CMfrmCmTaskPlanTemplate1134"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = gTaskPlanTemplateService.saveOrUpdateOrDeleteGTaskPlanTemplateLowerList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        //this end-point is not being called from front-end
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
