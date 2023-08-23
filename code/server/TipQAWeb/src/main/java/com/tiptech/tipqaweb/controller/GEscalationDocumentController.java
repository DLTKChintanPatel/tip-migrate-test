// LINT_TAG 7BFC1B82B1A4082C5EE90B09E8E7B9FDB2552279A1487874F8A4212285E98AA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.ApplyDMTemplateRequestDTO;
import com.tiptech.tipqadatamodel.dto.ApplyDMTemplateResponseDTO;
import com.tiptech.tipqadatamodel.dto.DMTypeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.DMTypeResponseDTO;
import com.tiptech.tipqadatamodel.dto.DmTypeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmTypeRequestDTO;
import com.tiptech.tipqadatamodel.dto.DocumentFamilyViewRequestDTO;
import com.tiptech.tipqadatamodel.dto.DocumentFamilyViewResponseDTO;
import com.tiptech.tipqadatamodel.dto.GEscalationDocumentListResultDTO;
import com.tiptech.tipqadatamodel.dto.GEscalationDocumentQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.GEscalationDocumentResultDTO;
import com.tiptech.tipqadatamodel.dto.dmPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.service.GEscalationDocumentService;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

/**
 *
 * @author Ryali
 */

@RestController(value = "GEscalationDocumentController")
public class GEscalationDocumentController {
    
    final static Logger logger = LogManager.getLogger(GEscalationDocumentController.class);
    
    @Autowired
    private GEscalationDocumentService gEscalationDocumentService;

    @Autowired
    private HttpSession httpSession;
    
    
    @RequestMapping(value = "ged/gEscalationDocumentList", method = RequestMethod.PUT)
    public @ResponseBody GEscalationDocumentListResultDTO gEscalationDocumentList(@RequestBody GEscalationDocumentQueryRequestDTO req) {
        GEscalationDocumentListResultDTO response = null;
        List<GEscalationDocumentResultDTO> resultList = null;
        //this end-point is not being called from front-end
        try {
            if (req.validate()) {
                response = new GEscalationDocumentListResultDTO();
                resultList = gEscalationDocumentService.getGEscalationDocumentList(req);
                response.setResultList(resultList);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GEscalationDocumentListResultDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    
    @RequestMapping(value = "ged/pwAdmin", method = RequestMethod.PUT)
    public @ResponseBody
    dmPwAdminResponseDTO getDmadmin(@RequestBody pwAdminRequestDTO request) {
        dmPwAdminResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (request.validate()) {
                response = gEscalationDocumentService.getPwadmin(request);
                response.setMessage("Sucess");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            }
        } catch (Exception e) {
            response = new dmPwAdminResponseDTO();
            //System.out.println(request.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ged/dmType", method = RequestMethod.PUT)
    public @ResponseBody
    DMTypeResponseDTO getDmType(@RequestBody DmTypeRequestDTO request) {
        DMTypeResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (request.validate()) {
                response = gEscalationDocumentService.getDmType(request);
            }
        } catch (Exception e) {
            response = new DMTypeResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ged/dmTypeList", method = RequestMethod.PUT)
    public @ResponseBody
    DMTypeListResponseDTO getDmTypeList(@RequestBody DmTypeListRequestDTO request) {
        DMTypeListResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (request.validate()) {
                response = gEscalationDocumentService.getDmTypeList(request);
            }
        } catch (Exception e) {
            response = new DMTypeListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ged/getDocumentFamilyView", method = RequestMethod.PUT)
    public DocumentFamilyViewResponseDTO getTraceableIndenturedView(@RequestBody DocumentFamilyViewRequestDTO req) throws Exception {
        DocumentFamilyViewResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                response = gEscalationDocumentService.getDocumentFamilyView(req);
            }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DocumentFamilyViewResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ged/applyTemplate", method = RequestMethod.PUT)
    public @ResponseBody
    ApplyDMTemplateResponseDTO applyDMTemplate(@RequestBody ApplyDMTemplateRequestDTO req) {
        ApplyDMTemplateResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if(req != null && req.validate()) {
                response = gEscalationDocumentService.applyDMTemplate(req);
                if(response.getMessage() != null) {
                    logger.error(response.getMessage());
                }
            }
        } catch(Exception e) {
            response = new ApplyDMTemplateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    
}
