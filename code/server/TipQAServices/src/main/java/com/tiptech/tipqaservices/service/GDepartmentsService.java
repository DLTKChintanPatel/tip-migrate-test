/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.GDepartmentsDAO;
import com.tiptech.tipqadatamodel.dao.GApprGroupsToLoginRelDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.domain.DmCategory;
import com.tiptech.tipqadatamodel.domain.GDepartments;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.DMCategoryListResponseDTO;
import com.tiptech.tipqaservices.dto.DMCategoryRequestDTO;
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
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private GDepartmentsDAO gDepartmentsDAO;
    
    @Autowired
    private GApprGroupsToLoginRelDAO gApprGroupsToLoginRelDAO;
    
    @Autowired
    private GSetupDAO gSetupDAO;
    
    @Autowired
    private UserDAO userDAO;
    
    @Autowired
    private UserInfo userInfo;

    @Autowired
    private UserService userService;
    
    @Autowired
    private AccessControlDAO accessControlDao;
    
    
    public ResultDTO updateGDepartments(GDepartmentsRequestDTO req) throws Throwable {
        ResultDTO response = new ResultDTO();

        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        GDepartments gDepartments = null;
        boolean isNew = false;
        if(req.getgDepartmentsPk()!=0){
        gDepartments = gDepartmentsDAO.getGDepartments(buList, req.getgDepartmentsPk(), "A");
        }
        else{
            gDepartments = gDepartmentsDAO.getGDepartments(buList, req.getgDepartmentsPk(), null);
        }
        if (gDepartments == null) {
            gDepartments = new GDepartments();
            PropertyHelper.copyProperties(req, gDepartments);
            isNew = true;
        } else {
            gDepartments.setDeptCode(req.getDeptCode());
                       
        }

        if(req.getRStatus() == null || isNew) {
            gDepartments.setRStatus("A");
        } else if(req.getRStatus() != null) {
            gDepartments.setRStatus(req.getRStatus());
        }
        
        if(req.getAppliesToDmViewer()== null || isNew) {
            gDepartments.setAppliesToDmViewer("F");
        } else if(req.getAppliesToDmViewer() != null) {
            gDepartments.setAppliesToDmViewer(req.getAppliesToDmViewer());
        }

        boolean res = gDepartmentsDAO.saveGDepartments(gDepartments, isNew);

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
        String rstat = req.getRStatus();
        if(StringUtils.isEmpty(rstat)) {
            rstat = "A";
        }
        GDepartments result = gDepartmentsDAO.getGDepartments(buList, req.getgDepartmentsPk(), rstat);
        
        return result;
    }
    
    public GDepartmentsListResponseDTO deleteGDepartmentsRecord(GDepartmentsRequestDTO request) throws Exception{
        GDepartmentsListResponseDTO response = new GDepartmentsListResponseDTO();
        
        List<GDepartments> gDepartmentsList = gDepartmentsDAO.deleteGDepartments(request.getgDepartmentsPk());
        if(!isNull(gDepartmentsList) && !gDepartmentsList.isEmpty()){
            
          response.setGDepartmentsList(gDepartmentsList);
            
        }
           
        return response;
    }
    
}
