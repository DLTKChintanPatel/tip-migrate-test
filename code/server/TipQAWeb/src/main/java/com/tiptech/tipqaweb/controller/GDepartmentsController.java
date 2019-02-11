// LINT_TAG 627221C454238B02D89C9302B7279633260A8CBEB96AA8442079EEC6DEFB490A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dao.GDepartmentsDAO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.GDepartmentToAprovalRequestDTO;
import com.tiptech.tipqaservices.dto.GDepartmentsListResponseDTO;
import com.tiptech.tipqaservices.dto.GDepartmentsRequestDTO;
import com.tiptech.tipqaservices.dto.GetDerpartmentToApprovalRelationResponseDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.dto.UpdateDerpartmentToApprovalRelationRequestDTO;
import com.tiptech.tipqaservices.service.GDepartmentsService;
import static com.tiptech.tipqaweb.controller.DMCategoryController.logger;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author Ryali
 */

@RestController(value = "GDepartmentsController")
public class GDepartmentsController {
    
    
    @Autowired
    private GDepartmentsService gDepartmentsService;
    
    @Autowired
    private GDepartmentsDAO gDepartmentsDAO;

    final static Logger logger = LogManager.getLogger(GDepartmentsController.class);


    @RequestMapping(value = "gd/updateGDepartments", method = RequestMethod.PUT)
    public ResultDTO updateGDepartments(@RequestBody GDepartmentsRequestDTO req) {
        ResultDTO response = null;
        try {
            if(req != null && req.validate()) {
                if (req.getGdepartmentsPk()== 0) {
                    if (gDepartmentsDAO.checkGDepartNumber(req.getDeptNumber())!=null) {
                            response.setMessage("DUPLICATE");
                            response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
                    }else {
                    response = gDepartmentsService.updateGDepartments(req);
                } 
                }else {
                    response = gDepartmentsService.updateGDepartments(req);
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
    
    @RequestMapping(value = "gd/getGDepartmentsList", method = RequestMethod.PUT)
    public @ResponseBody GDepartmentsListResponseDTO getGDepartmentsList(){
        GDepartmentsListResponseDTO response = null;
        try {
            response = gDepartmentsService.getGDepartmentsList();
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GDepartmentsListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    
    @RequestMapping(value = "gd/deleteGDeptToApprovalRecord", method = RequestMethod.PUT)
    public ResultDTO deleteGDeptToApprovalRecord(@RequestBody GDepartmentToAprovalRequestDTO request) {
        ResultDTO response = new ResultDTO();
        boolean deleteResponse = false;
        try {
            deleteResponse = gDepartmentsService.deleteGDepartmentToApproval(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        if(deleteResponse){
            response.setSuccess(deleteResponse);
            response.setMessage("RECORD_DELETED");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        }
        
        return response;
    }
    
    @RequestMapping(value = "gd/getGDepartmentsQueryList", method = RequestMethod.PUT)
    public GDepartmentsListResponseDTO getGDepartmentsQueryList(@RequestBody GDepartmentsRequestDTO req) {
        GDepartmentsListResponseDTO response = new GDepartmentsListResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = gDepartmentsService.getGDepartmentQueryResults(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new GDepartmentsListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "gd/getGDepartmentToApprovalList", method = RequestMethod.PUT)
    public GetDerpartmentToApprovalRelationResponseDTO getGDepartmentToApprovalList(@RequestBody GDepartmentsRequestDTO req) {
        GetDerpartmentToApprovalRelationResponseDTO response = new GetDerpartmentToApprovalRelationResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = gDepartmentsService.getGDepartmentToApprovalList(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new GetDerpartmentToApprovalRelationResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "gd/updateGDepartmentToApprovalList", method = RequestMethod.PUT)
    public GetDerpartmentToApprovalRelationResponseDTO updateGDepartmentToApprovalList(@RequestBody UpdateDerpartmentToApprovalRelationRequestDTO req) {
        GetDerpartmentToApprovalRelationResponseDTO response = new GetDerpartmentToApprovalRelationResponseDTO();
        try {
            if (req != null && req.validate()) {
                response = gDepartmentsService.updateGDepartmentToApprovalList(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetDerpartmentToApprovalRelationResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
}