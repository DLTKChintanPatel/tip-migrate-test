// LINT_TAG 4BEB5F4F0429F8E41970754C0966FEB43E9176208F838BE7AE2ADB5E203ACAEF
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dto.LoginIdDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdExportLicenseDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdQueryResponseDTO;
import java.util.List;

import com.tiptech.tipqadatamodel.dto.LoginIdSupplierAccessDTO;
import com.tiptech.tipqaservices.dto.LoginIdSecurityGroupListResponseDTO;
import com.tiptech.tipqaservices.dto.BaseLoginIdRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdExportLicenseResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdSecurityGroupListRequestDTO;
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

@Service(value = "AccessControlService")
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

    public LoginIdSupplierAccessResponseDTO getLoginIdSupplierAccess(BaseLoginIdRequestDTO request) {
        LoginIdSupplierAccessResponseDTO response = new LoginIdSupplierAccessResponseDTO();
        List<LoginIdSupplierAccessDTO> loginIdSupplierAccessDTOs = accessControlDAO
                .getLoginIdSupplierAccess(request.getLoginId(), request.getBusinessUnit());
        response.setLoginIdSupplierAccessList(loginIdSupplierAccessDTOs);
        return response;
    }

    public SaveOrUpdateLoginIdSupplierAccessResponseDTO saveOrUpdateLoginIdSupplierAccess(SaveOrUpdateLoginIdSupplierAccessRequestDTO request) {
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

    public SecurityGroupAllBusinessUnitResponseDTO getLoginIdSecurityGroupListAllBusinessUnitsData(SecurityGroupAllBusinessUnitsRequestDTO request) {
        SecurityGroupAllBusinessUnitResponseDTO response = new SecurityGroupAllBusinessUnitResponseDTO();
        response.setAllBusinessUnitsData(accessControlDAO.getLoginIdSecurityGroupListAllBusinessUnitsData(request.getLoginid()));
        return response;
    }

    public SecurityGroupAuditTrailResponseDTO getLoginIdSecurityGroupListAuditTrailData(LoginIdSecurityGroupListRequestDTO request) {
        SecurityGroupAuditTrailResponseDTO response = new SecurityGroupAuditTrailResponseDTO();
        response.setAuditTrail(accessControlDAO.getLoginIdSecurityGroupListAuditTrailData(request.getLoginId(), request.getBusinessUnit()));
        return response;
    }

    public LoginIdSecurityGroupListResponseDTO getLoginIdSecurityGroupListData(LoginIdSecurityGroupListRequestDTO request) {
        LoginIdSecurityGroupListResponseDTO response = new LoginIdSecurityGroupListResponseDTO();
        response.setSecurityGroupList(accessControlDAO.getLoginIdSecurityGroupListData(request.getLoginId(), request.getBusinessUnit()));
        return response;
    }

    public LoginIdExportLicenseResponseDTO getLoginIdExportLicenseList(BaseLoginIdRequestDTO request) {
        LoginIdExportLicenseResponseDTO response = new LoginIdExportLicenseResponseDTO();
        List<LoginIdExportLicenseDTO> loginIdExportLicenseDTOs = accessControlDAO.getLoginIdExportLicenseList(request.getLoginId(), request.getBusinessUnit(), request.getMasterBusinessUnit());
        response.setExportLicenseList(loginIdExportLicenseDTOs);
        return response;
    }

}
