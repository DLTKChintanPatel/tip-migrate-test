/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.DMCategoryDAO;
import com.tiptech.tipqadatamodel.dao.DmTaskCodeDAO;
import com.tiptech.tipqadatamodel.dao.GApprGroupsToLoginRelDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.domain.DmCategory;
import com.tiptech.tipqadatamodel.domain.DmTaskCode;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.DMCategoryListResponseDTO;
import com.tiptech.tipqaservices.dto.DMCategoryRequestDTO;
import com.tiptech.tipqaservices.dto.DmTaskCodeRequestDTO;
import com.tiptech.tipqaservices.dto.DmTaskCodeResponseDTO;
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

@Service( value = "DmTaskCodeService" )
@Scope( "singleton" )
public class DmTaskCodeService {
    
    final static Logger logger = LogManager.getLogger(DmTaskCodeService.class);
    
    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private DmTaskCodeDAO dmTaskCodeDAO;
    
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
    
    
    
    public ResultDTO updateDmTaskCode(DmTaskCodeRequestDTO req) throws Throwable {
        ResultDTO response = new ResultDTO();

        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        DmTaskCode dmTaskCode = null;
        boolean isNew = false;
        if(req.getDmTaskCodePk()!=0){
            dmTaskCode = dmTaskCodeDAO.getDMTaskCode(buList, req.getDmTaskCodePk(), "A");
        }else{
            dmTaskCode = dmTaskCodeDAO.getDMTaskCode(buList, req.getDmTaskCodePk(), null);
        }
        if (dmTaskCode == null) {
            dmTaskCode = new DmTaskCode();
            PropertyHelper.copyProperties(req, dmTaskCode);
            isNew = true;
        } else {
            dmTaskCode.setTaskCode(req.getTaskCode());
            dmTaskCode.setTaskDesc(req.getTaskDesc());
            dmTaskCode.setTaskPlanCompletion(req.getTaskPlanCompletion());
            dmTaskCode.setAttachGrpTaskPlan(req.getAttachGrpTaskPlan());
            
//            if(req.getForceLoginidUse() != null) {
//                dmCategory.setDmCategoryDesc(req.getDmCategoryDesc());
//            }
            
        }

        if(req.getRStatus() == null || isNew) {
            dmTaskCode.setRStatus("A");
        } else if(req.getRStatus() != null) {
            dmTaskCode.setRStatus(req.getRStatus());
        }
        
        if(req.getAppliesToDM()== null || isNew) {
            dmTaskCode.setAppliesToDM("F");
        } else if(req.getAppliesToDM() != null) {
            dmTaskCode.setAppliesToDM(req.getAppliesToDM());
        }
        
        boolean res = dmTaskCodeDAO.saveDMTaskCode(dmTaskCode, isNew);

        response.setSuccess(res);
        return response;
    }
    
    public DmTaskCodeResponseDTO getDmTaskCode(DmTaskCodeRequestDTO req) {
        DmTaskCodeResponseDTO response = new DmTaskCodeResponseDTO();

        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        String rstat = req.getRStatus();
        if(StringUtils.isEmpty(rstat)) {
            rstat = "A";
        }
        List<DmTaskCode> result = dmTaskCodeDAO.getDMTaskCode(buList, req.getTaskCode(), req.getTaskDesc(), req.getTaskPlanCompletion(), req.getAppliesToDM(), rstat);

        response.setDmTaskCodeList(result);
        
        return response;
    }
    
    
    public DmTaskCodeResponseDTO deleteDMTaskCodeRecord(DmTaskCodeRequestDTO request) throws Exception{
        DmTaskCodeResponseDTO response = new DmTaskCodeResponseDTO();
        
        List<DmTaskCode> dmTaskCodeList = dmTaskCodeDAO.deleteDmTaskCode(request.getDmTaskCodePk());
        if(!isNull(dmTaskCodeList) && !dmTaskCodeList.isEmpty()){
            
          response.setDmTaskCodeList(dmTaskCodeList);
            
        }
           
        return response;
    }
    
    public DmTaskCodeResponseDTO getDmTaskCodeList(){
        DmTaskCodeResponseDTO response = new DmTaskCodeResponseDTO();
        List<DmTaskCode> dmTaskCodeList = dmTaskCodeDAO.getDMTaskCodeList();
        response.setDmTaskCodeList(dmTaskCodeList);
        return response;
    }
    
}
