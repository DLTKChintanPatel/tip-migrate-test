// LINT_TAG 6387A936F09AF25C2A5B627D390FC5A0DA16C5A2B28F35C7368FD4A7E2BA16D8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.AcSecurityGroup;
import com.tiptech.tipqadatamodel.dto.SecurityGroupFindFormRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.SecurityGroupQueryResponseDTO;
import com.tiptech.tipqaservices.dto.SecurityGroupSaveRequestDTO;
import com.tiptech.tipqaservices.dto.SecurityGroupSaveResponseDTO;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "SecurityGroupService")
@Scope("singleton")
public class SecurityGroupService {
    
    final static Logger logger = LogManager.getLogger(SecurityGroupService.class);
    
    @Autowired
    private SecurityDAO securityDao;
    
    public SecurityGroupQueryResponseDTO getSecurityGroupQueryResult(SecurityGroupFindFormRequestDTO request) {
        SecurityGroupQueryResponseDTO response = new SecurityGroupQueryResponseDTO();
        List<AcSecurityGroup> securityGroups = securityDao.getSecurityGroups(request);
        response.setSecurityGroupList(securityGroups);
        return response;
    }
    
    public SecurityGroupSaveResponseDTO saveOrUpdateSecurityGroup(SecurityGroupSaveRequestDTO request) throws Exception {
        SecurityGroupSaveResponseDTO response = new SecurityGroupSaveResponseDTO();
        AcSecurityGroup securityGroupDto = request.getSecurityGroup();
        AcSecurityGroup securityGroup = securityDao.getSecurityGroup(securityGroupDto.getSecurityGroup(), securityGroupDto.getBusinessUnit());
        boolean success = false;
        if(securityGroup != null && request.isIsNewSecurityGroup()) {
            if(securityGroup.getRStatus().equals("I")) {
                response.setMessage("INACTIVE_SECURITY_GROUP_EXIST");
            } else {
                response.setMessage("ACTIVE_SECURITY_GROUP_EXIST");
            }
        } else {
            if(request.isIsNewSecurityGroup()) {//create
                securityGroup = new AcSecurityGroup();
            } else if( !request.isIsNewSecurityGroup() && securityGroup == null ){
                response.setMessage("SECURITY_GROUP_NOT_FOUND");
            }
            if(StringHelper.isNullorEmpty(response.getMessage())) {
                String[] excludedProperties = {"acSecurityGroupPk"};   
                BeanUtils.copyProperties(securityGroupDto, securityGroup, excludedProperties);
                success = securityDao.saveOrUpdateObjectInDb(securityGroup);
            }
            if( success && request.isIsNewSecurityGroup()) {
                this.createPwadminRecords();
            }
        }
        return response;
    }
    
    private void createPwadminRecords() {
        
//        CaPwadmin caPwadmin = new CaPwadmin(0, securityGroup, securityGroup, businessUnit, securityGroup, securityGroup, securityGroup, businessUnit, businessUnit, businessUnit, securityGroup, businessUnit, businessUnit, businessUnit, businessUnit, businessUnit, businessUnit, businessUnit, businessUnit, businessUnit, securityGroup, businessUnit, businessUnit, businessUnit, businessUnit, businessUnit, businessUnit, securityGroup, businessUnit, businessUnit, businessUnit, businessUnit, businessUnit, securityGroup, businessUnit);
        
    }

}
