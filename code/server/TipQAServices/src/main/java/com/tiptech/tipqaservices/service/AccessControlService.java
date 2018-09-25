// LINT_TAG E3CA65892E8CFB36D527BC4C127FF9F6D1FD9AD96D768C007F8FD6057DD27640
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dto.LoginIdDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdQueryResponseDTO;
import java.util.List;

import com.tiptech.tipqadatamodel.dto.LoginIdSupplierAccessDTO;
import com.tiptech.tipqaservices.dto.LoginIdSecurityGroupListResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessResponseDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateLoginIdSupplierAccessRequestDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateLoginIdSupplierAccessResponseDTO;
import com.tiptech.tipqaservices.dto.SecurityGroupAllBusinessUnitResponseDTO;
import com.tiptech.tipqaservices.dto.SecurityGroupAllBusinessUnitsRequestDTO;
import com.tiptech.tipqaservices.dto.SecurityGroupAuditTrailResponseDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.stereotype.Service;
import javax.inject.Singleton;
import org.springframework.beans.factory.annotation.Autowired;


@Service( value = "AccessControlService" )
@Singleton
public class AccessControlService {

    final static Logger logger = LogManager.getLogger(AccessControlService.class);
    
    @Autowired
    AccessControlDAO accessControlDAO;
    
    public LoginIdQueryResponseDTO getLoginIdQueryResult(LoginIdQueryRequestDTO request) {
        LoginIdQueryResponseDTO response = new LoginIdQueryResponseDTO();
        List<LoginIdDTO> loginIdDTOs = accessControlDAO.getLoginIdQueryResult(request);
        response.setLoginIdList(loginIdDTOs);
        return response;
    }

    public LoginIdSupplierAccessResponseDTO getLoginIdSupplierAccess(LoginIdSupplierAccessRequestDTO request) {
        LoginIdSupplierAccessResponseDTO response = new LoginIdSupplierAccessResponseDTO();
        List<LoginIdSupplierAccessDTO> loginIdSupplierAccessDTOs= accessControlDAO
                .getLoginIdSupplierAccess(request.getLoginId(), request.getBusinessUnit());
        response.setLoginIdSupplierAccessList(loginIdSupplierAccessDTOs);
        return response;
    }

    public SaveOrUpdateLoginIdSupplierAccessResponseDTO saveOrUpdateLoginIdSupplierAccess
            (SaveOrUpdateLoginIdSupplierAccessRequestDTO request) {
        SaveOrUpdateLoginIdSupplierAccessResponseDTO response = new SaveOrUpdateLoginIdSupplierAccessResponseDTO();
        LoginIdSupplierAccessDTO loginIdSupplierAccessDTO = null;

        String acIdSupplierRelPk = request.getAcIdSupplierRelPk();
        String loginid = request.getLoginId();
        String supplier = request.getSupplier();
        String supplierName = request.getSupplierName();
        String isDefault = request.getIsDefault();

        if (request.getAcIdSupplierRelPk() == null) {
            loginIdSupplierAccessDTO = accessControlDAO
                    .saveLoginIdSupplierAccess(loginid, supplier, supplierName, isDefault);
        } else {
            loginIdSupplierAccessDTO = accessControlDAO
                    .updateLoginIdSupplierAccess(acIdSupplierRelPk, loginid, supplier, supplierName, isDefault);
        }

        response.setLoginIdSupplierAccess(loginIdSupplierAccessDTO);
        return response;
    }
            
    public SecurityGroupAllBusinessUnitResponseDTO getLoginIdSecurityGroupListAllBusinessUnitsData(SecurityGroupAllBusinessUnitsRequestDTO request){
        SecurityGroupAllBusinessUnitResponseDTO response = new SecurityGroupAllBusinessUnitResponseDTO();
        response.setAllBusinessUnitsData(accessControlDAO.getLoginIdSecurityGroupListAllBusinessUnitsData(request.getLoginid()));
        return response;
    }
    
    public SecurityGroupAuditTrailResponseDTO getLoginIdSecurityGroupListAuditTrailData(LoginIdSupplierAccessRequestDTO request){
        SecurityGroupAuditTrailResponseDTO response = new SecurityGroupAuditTrailResponseDTO();
        response.setAuditTrail(accessControlDAO.getLoginIdSecurityGroupListAuditTrailData(request.getLoginId(),request.getBusinessUnit()));
        return response;
    }
    
    public LoginIdSecurityGroupListResponseDTO getLoginIdSecurityGroupListData(LoginIdSupplierAccessRequestDTO request){
        LoginIdSecurityGroupListResponseDTO response = new LoginIdSecurityGroupListResponseDTO();
        response.setSecurityGroupList(accessControlDAO.getLoginIdSecurityGroupListData(request.getLoginId(),request.getBusinessUnit()));
        return response;
    }
}
