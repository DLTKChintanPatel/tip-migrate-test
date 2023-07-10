// LINT_TAG F35464D67E611C840FD6C47ECDC25D276CC03336EB5F06B4A74A8B8BF1512294
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GDepartmentToAprovalsDAO;
import com.tiptech.tipqadatamodel.dao.GDepartmentsDAO;
import com.tiptech.tipqadatamodel.domain.GDepartmentToAprovals;
import com.tiptech.tipqadatamodel.domain.GDepartmentToAprovalsExt;
import com.tiptech.tipqadatamodel.domain.GDepartments;
import com.tiptech.tipqadatamodel.dto.GDepartmentToAprovalRelationsDetailsDTO;
import com.tiptech.tipqadatamodel.dto.validationAssignToDataResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.GDepartmentToAprovalRequestDTO;
import com.tiptech.tipqaservices.dto.GDepartmentsListResponseDTO;
import com.tiptech.tipqaservices.dto.GDepartmentsRequestDTO;
import com.tiptech.tipqaservices.dto.GetDerpartmentToApprovalRelationResponseDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.dto.UpdateDerpartmentToApprovalRelationRequestDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.shared.utils.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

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

    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private NonconformanceService ncService;
    
    public ResultDTO updateGDepartments(GDepartmentsRequestDTO req) throws Throwable {
        ResultDTO response = new ResultDTO();

        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        GDepartments gDepartments = null;
//        GDepartmentToAprovals gDepartmentToAprovals  = new GDepartmentToAprovals();
//        boolean isApprovalRelationUpdate = false;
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
        boolean deleteResponse = false;
        deleteResponse = gDepartmentsDAO.deleteGDeptToApproval(request.getGdepartmentToAprovalsPk());
        GDepartmentToAprovalsExt extension = gDepartmentToAprovalsDAO.getSingleDepartmentToApprovalExt(request.getGdepartmentToAprovalsPk());
        if(extension != null) {
            gDepartmentToAprovalsDAO.deleteObject(extension);
        }
        return deleteResponse;
    }
    
    public GDepartmentsListResponseDTO getGDepartmentQueryResults(GDepartmentsRequestDTO req) {
        GDepartmentsListResponseDTO response = new GDepartmentsListResponseDTO();

        List<String> buList;
        if(!isNull(req.getQueryLbu()) && req.getQueryLbu()) {
            buList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        } else {
            buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        req.setRstatus("A");
        List<GDepartments> result = gDepartmentsDAO.getGDepartmentsQueryList(req.getDeptNumber(), buList);
        response.setGDepartmentsList(result);

        return response;
    }
    
    public GetDerpartmentToApprovalRelationResponseDTO getGDepartmentToApprovalList(GDepartmentsRequestDTO req){
        GetDerpartmentToApprovalRelationResponseDTO response = new GetDerpartmentToApprovalRelationResponseDTO();
        List<String> buList;
        if(req.getQueryLbu()) {
            buList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        } else {
            buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        response.setRelationList(gDepartmentToAprovalsDAO.getGDepartmentToApprovalList(req.getDeptNumber(), buList));
        return response;
    }
    
    public GetDerpartmentToApprovalRelationResponseDTO updateGDepartmentToApprovalList(UpdateDerpartmentToApprovalRelationRequestDTO req) throws SQLException, Exception{
        GetDerpartmentToApprovalRelationResponseDTO response = new GetDerpartmentToApprovalRelationResponseDTO();
        List<String> buList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<GDepartmentToAprovalRelationsDetailsDTO> result = new ArrayList<>();
        List<GDepartmentToAprovals> relationList = req.getRelationList();
        for(GDepartmentToAprovals relation: relationList){
            validationAssignToDataResponseDTO validResp;
            if(relation.getApprovalGroup() == null ) {
                response.setInvalidRecord(true);
                continue;
            } else {
                 validResp = ncService.validateAssignToData(relation.getApprovalGroup());
                if(!isNullorEmpty(validResp.getMessage())) {
                    response.setInvalidRecord(true);
                    continue;
                }
            }
            GDepartmentToAprovals relationFromDb = gDepartmentsDAO.getSingleGDepartmentToApproval(req.getDeptNumber(), relation.getApprovalGroup(), buList);
            if(req.isIsNew() && relationFromDb != null){
                response.setDuplicateRecord(true);
            } else if ((relationFromDb != null) && (req.isIsNew() != true) && (relationFromDb.getGdepartmentToAprovalsPk() != relation.getGdepartmentToAprovalsPk())){
                response.setDuplicateRecord(true);
            } else {
                GDepartmentToAprovals gDepartmentToAprovals = new GDepartmentToAprovals();
                
                gDepartmentToAprovals.setGdepartmentToAprovalsPk(relation.getGdepartmentToAprovalsPk());
                gDepartmentToAprovals.setBusinessUnit(relation.getBusinessUnit());
                gDepartmentToAprovals.setApprovalGroup(relation.getApprovalGroup());
                gDepartmentToAprovals.setApprovals(relation.getApprovals());
                gDepartmentToAprovals.setNotification(relation.getNotification());
                gDepartmentToAprovals.setAsmntOrder(relation.getAsmntOrder());
                gDepartmentToAprovals.setDeptNumber(req.getDeptNumber());
                if(gDepartmentToAprovalsDAO.saveOrUpdate(gDepartmentToAprovals)) {
                    GDepartmentToAprovalsExt gDepartmentToAprovalsExt = new GDepartmentToAprovalsExt();

                    gDepartmentToAprovalsExt.setGdepartmentToAprovalsPk(gDepartmentToAprovalsDAO.getGdepartmentToAprovalsPk(req.getDeptNumber(), relation.getApprovalGroup(), buList));
                    gDepartmentToAprovalsExt.setBusinessUnit(relation.getBusinessUnit());
                    gDepartmentToAprovalsExt.setRevisedBy(userInfo.getLoginId());
                    gDepartmentToAprovalsExt.setDateRevised(dateUtils.getCurrentUTCDate());
                    if(!isNull(validResp.getAppGroup())) {
                        gDepartmentToAprovalsExt.setOrigBusinessUnit(validResp.getAppGroup().getBusinessUnit());
                    } else {
                        gDepartmentToAprovalsExt.setOrigBusinessUnit(userInfo.getBusinessUnit());
                    }
                    gDepartmentToAprovalsDAO.saveOrUpdate(gDepartmentToAprovalsExt);
                    result.add(gDepartmentToAprovalsDAO.getSingleGDepartmentToApproval(req.getDeptNumber(), relation.getApprovalGroup(), buList));
                }
            }
        }
        response.setRelationList(result);
        return response;
    }
    
}
