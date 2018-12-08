// LINT_TAG 44E5C8910808D715CAA0EACFA8FDAA2F1A919426029A36A3B3F7D60B4DF438E6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GDepartmentToAprovalsDAO;
import com.tiptech.tipqadatamodel.dao.GDepartmentsDAO;
import com.tiptech.tipqadatamodel.domain.DmCatToAprovals;
import com.tiptech.tipqadatamodel.domain.GDepartmentToAprovals;
import com.tiptech.tipqadatamodel.domain.GDepartments;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.GDepartmentToAprovalRequestDTO;
import com.tiptech.tipqaservices.dto.GDepartmentsListResponseDTO;
import com.tiptech.tipqaservices.dto.GDepartmentsRequestDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import java.util.List;
import static java.util.Objects.isNull;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.shared.utils.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Ryali
 */

@Service( value = "GDepartmentsService" )
@Scope( "singleton" )
public class GDepartmentsService {
    
    final static Logger logger = LogManager.getLogger(GDepartmentsService.class);
    

    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private GDepartmentsDAO gDepartmentsDAO;
    
    @Autowired
    private GDepartmentToAprovalsDAO gDepartmentToAprovalsDAO;
    

    
    public ResultDTO updateGDepartments(GDepartmentsRequestDTO req) throws Throwable {
        ResultDTO response = new ResultDTO();

        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        GDepartments gDepartments = null;
        GDepartmentToAprovals gDepartmentToAprovals  = new GDepartmentToAprovals();
        boolean isApprovalRelationUpdate = false;
        boolean isApprovalRelationNew = false;
        boolean isNew = false;
        if(req.getGdepartmentsPk()!=0){
        gDepartments = gDepartmentsDAO.getGDepartments(buList, req.getGdepartmentsPk(), req.getRstatus());
        }
        else{
            gDepartments = gDepartmentsDAO.getGDepartments(buList, req.getGdepartmentsPk(), null);
        }
        if (gDepartments == null) {
            gDepartments = new GDepartments();
            PropertyHelper.copyProperties(req, gDepartments);
            if(req.getgDepartmentToAprovalsList().size()>0){
                int i = 0;
            for(GDepartmentToAprovals gDepartmentToAprovalsObj:req.getgDepartmentToAprovalsList()){
                
                gDepartmentToAprovalsObj.setDeptNumber(req.getDeptNumber());
                gDepartmentToAprovalsObj.setApprovalGroup(req.getgDepartmentToAprovalsList().get(i).getApprovalGroup());
                gDepartmentToAprovalsObj.setAsmntOrder(req.getgDepartmentToAprovalsList().get(i).getAsmntOrder());
                gDepartmentToAprovalsObj.setApprovals(req.getgDepartmentToAprovalsList().get(i).getApprovals());
                gDepartmentToAprovalsObj.setNotification(req.getgDepartmentToAprovalsList().get(i).getNotification());
                gDepartmentToAprovalsObj.setBusinessUnit(req.getgDepartmentToAprovalsList().get(i).getBusinessUnit());
                isApprovalRelationNew = true;
                gDepartmentToAprovalsDAO.saveOrUpdateGDeptToApproval(gDepartmentToAprovalsObj, isApprovalRelationNew, false);
                i++;
            }
            }
            isNew = true;
        } else {
            gDepartments.setDeptCode(req.getDeptCode());
            gDepartments.setDeptName(req.getDeptName());
            gDepartments.setDeptNumber(req.getDeptNumber());
            
            
            if(req.getgDepartmentToAprovalsList().size()>0){
                int i = 0;
            for(GDepartmentToAprovals gDepartmentToAprovalsObj:req.getgDepartmentToAprovalsList()){
                if(gDepartmentToAprovalsObj.getGdepartmentToAprovalsPk()!=0){
                    gDepartmentToAprovalsObj.setDeptNumber(req.getDeptNumber());
                    gDepartmentToAprovalsObj.setApprovalGroup(req.getgDepartmentToAprovalsList().get(i).getApprovalGroup());
                    gDepartmentToAprovalsObj.setAsmntOrder(req.getgDepartmentToAprovalsList().get(i).getAsmntOrder());
                    gDepartmentToAprovalsObj.setApprovals(req.getgDepartmentToAprovalsList().get(i).getApprovals());
                    gDepartmentToAprovalsObj.setNotification(req.getgDepartmentToAprovalsList().get(i).getNotification());
                    gDepartmentToAprovalsObj.setBusinessUnit(req.getgDepartmentToAprovalsList().get(i).getBusinessUnit());
                    isApprovalRelationNew = false; 
                    gDepartmentToAprovalsDAO.saveOrUpdateGDeptToApproval(gDepartmentToAprovalsObj, isApprovalRelationNew, false);
                }else{
                    isApprovalRelationNew = true;
                    gDepartmentToAprovalsObj.setDeptNumber(req.getDeptNumber());
                    gDepartmentToAprovalsObj.setApprovalGroup(req.getgDepartmentToAprovalsList().get(i).getApprovalGroup());
                    gDepartmentToAprovalsObj.setAsmntOrder(req.getgDepartmentToAprovalsList().get(i).getAsmntOrder());
                    gDepartmentToAprovalsObj.setApprovals(req.getgDepartmentToAprovalsList().get(i).getApprovals());
                    gDepartmentToAprovalsObj.setNotification(req.getgDepartmentToAprovalsList().get(i).getNotification());
                    gDepartmentToAprovalsObj.setBusinessUnit(req.getgDepartmentToAprovalsList().get(i).getBusinessUnit());
                    gDepartmentToAprovalsDAO.saveOrUpdateGDeptToApproval(gDepartmentToAprovalsObj, isApprovalRelationNew, false);
                }
                i++;
            }
            }
            if (req.isIsDeleted()) {
                if (req.getRstatus().equals("A")) {
                    gDepartments.setRStatus("I");
                }
                if (req.getRstatus().equals("I")) {
                    gDepartments.setRStatus("A");
                }
            }
        }

        if(req.getRstatus()== null || isNew) {
            gDepartments.setRStatus("A");
        } 
        
        if(req.getAppliesToDmViewer()== null || isNew) {
            gDepartments.setAppliesToDmViewer("F");
        } else if(req.getAppliesToDmViewer() != null) {
            gDepartments.setAppliesToDmViewer(req.getAppliesToDmViewer());
        }

        boolean res = gDepartmentsDAO.saveGDepartments(gDepartments, isNew);
        
        if (res) {
            if (req.getGdepartmentsPk()!= 0) {
                if (req.isIsDeleted()) {
                    if (req.getRstatus().equals("I")) {
                        response.setMessage("RECORD_RE_ACTIVE");
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                        response.setSuccess(res);
                    } else {
                        response.setMessage("RECORD_DELETED");
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                        response.setSuccess(res);
                    }
                } else {
                    response.setMessage("RECORD_UPDATED");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                    response.setSuccess(res);
                }
            } else {
                response.setMessage("RECORD_SAVE");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                response.setSuccess(res);
            }
        }
        
        response.setSuccess(res);
        return response;
    }
    
    public GDepartmentsListResponseDTO getGDepartmentsList(){
        GDepartmentsListResponseDTO response = new GDepartmentsListResponseDTO();
        List<GDepartments> gDepartmentsList = gDepartmentsDAO.getGDepartmentsList();
        response.setGDepartmentsList(gDepartmentsList);
        return response;
    }
    
    public GDepartments getGDepartments(GDepartmentsRequestDTO req) {
        //GDepartmentsListResponseDTO response = new GDepartmentsListResponseDTO();

        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        String rstat = req.getRstatus();
        if(StringUtils.isEmpty(rstat)) {
            rstat = "A";
        }
        GDepartments result = gDepartmentsDAO.getGDepartments(buList, req.getGdepartmentsPk(), rstat);
        
        return result;
    }
    
    public GDepartmentsListResponseDTO deleteGDepartmentsRecord(GDepartmentsRequestDTO request) throws Exception{
        GDepartmentsListResponseDTO response = new GDepartmentsListResponseDTO();
        
        List<GDepartments> gDepartmentsList = gDepartmentsDAO.deleteGDepartments(request.getGdepartmentsPk());
        if(!isNull(gDepartmentsList) && !gDepartmentsList.isEmpty()){
            
          response.setGDepartmentsList(gDepartmentsList);
            
        }
           
        return response;
    }
    
    public boolean deleteGDepartmentToApproval(GDepartmentToAprovalRequestDTO request) throws Exception {
        GDepartmentsListResponseDTO response = new GDepartmentsListResponseDTO();

        boolean deleteResponse = gDepartmentsDAO.deleteGDeptToApproval(request.getGdepartmentToAprovalsPk());
        
        return deleteResponse;
    }
    
    public GDepartmentsListResponseDTO getGDepartmentQueryResults(GDepartmentsRequestDTO req) {
        GDepartmentsListResponseDTO response = new GDepartmentsListResponseDTO();

        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        String rstat = req.getRstatus();
        if (StringUtils.isEmpty(rstat)) {
            rstat = "A";
        }
        List<GDepartments> result = gDepartmentsDAO.getGDepartmentsQueryList(req.getDeptNumber());

        response.setGDepartmentsList(result);

        return response;
    }
    
}
