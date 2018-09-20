// LINT_TAG DCD3DB218341A72FDD544CCEA7732E72B9BE6E9CFF3479295160DB346FE19C7C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.AcModuleAccess;
import com.tiptech.tipqadatamodel.dto.AcMenuItemListResponseDTO;
import com.tiptech.tipqadatamodel.dto.AccessControlModuleRequestDTO;
import com.tiptech.tipqadatamodel.dto.AccessControlModuleResponseDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemAccessRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveAccessControlModuleDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemAccessSaveDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemAccessSaveResponceDTO;
import com.tiptech.tipqadatamodel.dto.ModuleSetupRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveModuleAccessRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveNonConformanceModuleDTO;
import com.tiptech.tipqadatamodel.dto.SecurityGroupListRequestDTO;
import com.tiptech.tipqadatamodel.dto.SecurityGroupListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ncPwAdminResponseDTO;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "AccessService")
@Scope("singleton")
public class AccessService {

    final static Logger logger = LogManager.getLogger(AccessService.class);

    @Autowired
    private SecurityDAO securityDAO;

    public SecurityGroupListResponseDTO getSecurityGroupList(SecurityGroupListRequestDTO request) {
        SecurityGroupListResponseDTO response = new SecurityGroupListResponseDTO();
        response.setSecurityGroupList(securityDAO.getSecurityGroups(request.getBusinessUnit()));
        return response;
    }

    public AcMenuItemListResponseDTO getMenuItemAccessList(MenuItemAccessRequestDTO request) {
        AcMenuItemListResponseDTO response = new AcMenuItemListResponseDTO();
        response.setMenuItemAccessList(securityDAO.getMenuItemAccessList(request.getSecurityGroup(), request.getBusinessUnit(), request.getModuleType()));
        return response;
    }
    
    public AccessControlModuleResponseDTO getAccessControlModuleData(ModuleSetupRequestDTO request) {
        AccessControlModuleResponseDTO response = new AccessControlModuleResponseDTO();
        response.setAcPwadmin(securityDAO.getAccessControlModuleData(request.getSecurityGroup(), request.getBusinessUnit()));
        return response;
    }
    
    public AccessControlModuleResponseDTO saveOrUpdateAccessControlModule(SaveAccessControlModuleDTO saveAccessControlModuleDTO) {
        AccessControlModuleResponseDTO response = new AccessControlModuleResponseDTO();
        if(securityDAO.saveOrUpdateAccessControlModule(saveAccessControlModuleDTO.getAcPwadmin())) {
            response.setAcPwadmin(saveAccessControlModuleDTO.getAcPwadmin());
        }
        return response;
    }
    
    public ncPwAdminResponseDTO getNonConformanceModuleData(ModuleSetupRequestDTO request) {
        ncPwAdminResponseDTO response = new ncPwAdminResponseDTO();
        response.setNcPwAdmin(securityDAO.getNonConformanceModuleData(request.getSecurityGroup(), request.getBusinessUnit()));
        return response;
    }
    
    public ncPwAdminResponseDTO saveOrUpdateNonConformanceModule(SaveNonConformanceModuleDTO request) {
        ncPwAdminResponseDTO response = new ncPwAdminResponseDTO();
        response.setNcPwAdmin(securityDAO.saveOrUpdateNonConformanceModule(request.getNcPwadmin()));
        return response;
    }

    public MenuItemAccessSaveResponceDTO saveOrUpdateModuleAccess(SaveModuleAccessRequestDTO request) {
        List<AcModuleAccess> acModuleAccessList = request.getAcModuleAccessList();
        List<MenuItemAccessSaveDTO> moduleAccessChanges = securityDAO.saveOrUpdateModuleAccess(acModuleAccessList);
        MenuItemAccessSaveResponceDTO response = new MenuItemAccessSaveResponceDTO();
        response.setModuleAccessChanges(moduleAccessChanges);
        return response;
    }
}
