// LINT_TAG CCC1D791C83359C8A81DFAD0037036C067BE6E662F4723FC3DED486E04EAA421
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AccessControlDAO;

import java.util.List;

import com.tiptech.tipqadatamodel.dto.LoginIdDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdExportLicenseDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdSupplierAccessBusinessUnitDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdSupplierAccessDTO;
import com.tiptech.tipqaservices.dto.LoginIdSecurityGroupListResponseDTO;
import com.tiptech.tipqaservices.dto.BaseLoginIdRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdExportLicenseResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdSecurityGroupListRequestDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdSupplierAccessHistoryDTO;
import com.tiptech.tipqaservices.dto.DeleteLoginIdSupplierAccessRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessAllBusinessUnitsRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessAllBusinessUnitsResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessHistoryRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessHistoryResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessResponseDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateLoginIdSupplierAccessRequestDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateLoginIdSupplierAccessResponseDTO;
import com.tiptech.tipqaservices.dto.SetDefaultLoginIdSupplierAccessRequestDTO;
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
    BusinessUnitService businessUnitService;
    
    @Autowired
    AccessControlDAO accessControlDAO;

    @Autowired
    UserInfo userInfo;

    public LoginIdQueryResponseDTO getLoginIdQueryResult(LoginIdQueryRequestDTO request) {
        LoginIdQueryResponseDTO response = new LoginIdQueryResponseDTO();
        List<LoginIdDTO> loginIdDTOs = accessControlDAO.getLoginIdQueryResult(request);
        response.setLoginIdList(loginIdDTOs);
        return response;
    }

    public LoginIdSupplierAccessResponseDTO getLoginIdSupplierAccess(BaseLoginIdRequestDTO request) {
        String loginId = request.getLoginId();
        String businessUnit = request.getBusinessUnit();

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);

        LoginIdSupplierAccessResponseDTO response = new LoginIdSupplierAccessResponseDTO();
        List<LoginIdSupplierAccessDTO> loginIdSupplierAccessDTOs= accessControlDAO
                .getLoginIdSupplierAccess(loginId, businessUnit, businessUnitList);

        response.setLoginIdSupplierAccessList(loginIdSupplierAccessDTOs);

        return response;
    }

    public SaveOrUpdateLoginIdSupplierAccessResponseDTO saveOrUpdateLoginIdSupplierAccess
            (SaveOrUpdateLoginIdSupplierAccessRequestDTO request) throws Exception {
        SaveOrUpdateLoginIdSupplierAccessResponseDTO response = new SaveOrUpdateLoginIdSupplierAccessResponseDTO();

        String loginid = request.getLoginId();
        String whoModified = userInfo.getLoginId();
        String supplier = request.getSupplier();
        String businessUnit = request.getBusinessUnit();
        String isDefault = request.getIsDefault();

        LoginIdSupplierAccessDTO loginIdSupplierAccessDTO = accessControlDAO
                .saveLoginIdSupplierAccess(loginid, businessUnit, supplier, whoModified, isDefault);

        response.setLoginIdSupplierAccess(loginIdSupplierAccessDTO);

        return response;
    }

    public void deleteLoginIdSupplierAccess(DeleteLoginIdSupplierAccessRequestDTO request) throws Exception {
        Long acIdSupplierRelPk = request.getAcIdSupplierRelPk();
        String whoModified = userInfo.getLoginId();

        accessControlDAO.deleteLoginIdSupplierAccess(acIdSupplierRelPk, whoModified);
    }

    public LoginIdSupplierAccessHistoryResponseDTO getLoginIdSupplierAccessHistory
            (LoginIdSupplierAccessHistoryRequestDTO request) {
        String loginId = request.getLoginId();
        String businessUnit = request.getBusinessUnit();

        LoginIdSupplierAccessHistoryResponseDTO response = new LoginIdSupplierAccessHistoryResponseDTO();
        List<LoginIdSupplierAccessHistoryDTO> loginIdSupplierAccessHistoryDTOS = accessControlDAO
                .getLoginIdSupplierAccessHistory(loginId, businessUnit);

        response.setLoginIdSupplierAccessHistoryList(loginIdSupplierAccessHistoryDTOS);

        return response;
    }

    public LoginIdSupplierAccessAllBusinessUnitsResponseDTO getLoginIdSupplierAccessAllBusinessUnits
            (LoginIdSupplierAccessAllBusinessUnitsRequestDTO request) {
        String loginId = request.getLoginId();

        LoginIdSupplierAccessAllBusinessUnitsResponseDTO response = new LoginIdSupplierAccessAllBusinessUnitsResponseDTO();
        List<LoginIdSupplierAccessBusinessUnitDTO> loginIdSupplierAccessBusinessUnitDTOList = accessControlDAO
                .getLoginIdSupplierAccessAllBusinessUnits(loginId);
        response.setLoginIdSupplierAccessBusinessUnitList(loginIdSupplierAccessBusinessUnitDTOList);

        return response;
    }

    public void setDefaultLoginIdSupplierAccess(SetDefaultLoginIdSupplierAccessRequestDTO request) throws Exception {
        String acIdSupplierRelPk = request.getAcIdSupplierRelPk();
        String loginId = request.getLoginId();
        String businessUnit = request.getBusinessUnit();

        accessControlDAO.setDefaultLoginIdSupplierAccess(loginId, businessUnit, acIdSupplierRelPk);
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
