// LINT_TAG 8ED3C971AE1620CAC9E1C92F71C1C4196D42EBBD224C748CB515A99DCB10C65D
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AccessControlDAO;

import java.util.List;

import com.tiptech.tipqadatamodel.domain.GProjectIdRelAudit;
import com.tiptech.tipqadatamodel.dto.LoginIdDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdExportLicenseDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdSupplierAccessBusinessUnitDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdSupplierAccessDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdSupplierAccessHistoryDTO;
import com.tiptech.tipqadatamodel.dto.ProjectAccessBusinessUnitDTO;
import com.tiptech.tipqadatamodel.dto.ProjectAccessLoginIdDTO;
import com.tiptech.tipqaservices.dto.BaseLoginIdRequestDTO;
import com.tiptech.tipqaservices.dto.DeleteLoginIdProjectAccessRequestDTO;
import com.tiptech.tipqaservices.dto.DeleteLoginIdSupplierAccessRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdExportLicenseResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdProjectAccessAllBusinessUnitsResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdProjectAccessHistoryResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdProjectAccessResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdProjectAccessSaveRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdProjectAllowOrDenyRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdSecurityGroupListRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdSecurityGroupListResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessAllBusinessUnitsRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessAllBusinessUnitsResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessHistoryRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessHistoryResponseDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessResponseDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateLoginIdSupplierAccessRequestDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateLoginIdSupplierAccessResponseDTO;
import com.tiptech.tipqaservices.dto.SecurityGroupAllBusinessUnitResponseDTO;
import com.tiptech.tipqaservices.dto.SecurityGroupAllBusinessUnitsRequestDTO;
import com.tiptech.tipqaservices.dto.SecurityGroupAuditTrailResponseDTO;
import com.tiptech.tipqaservices.dto.SetDefaultLoginIdSupplierAccessRequestDTO;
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
        String businessUnit = userInfo.getBusinessUnit();

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);

        LoginIdSupplierAccessResponseDTO response = new LoginIdSupplierAccessResponseDTO();
        List<LoginIdSupplierAccessDTO> loginIdSupplierAccessDTOs = accessControlDAO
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
        String businessUnit = userInfo.getBusinessUnit();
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
        String businessUnit = userInfo.getBusinessUnit();

        LoginIdSupplierAccessHistoryResponseDTO response = new LoginIdSupplierAccessHistoryResponseDTO();
        List<LoginIdSupplierAccessHistoryDTO> loginIdSupplierAccessHistoryDTOS = accessControlDAO
                .getLoginIdSupplierAccessHistory(loginId, businessUnit);

        response.setLoginIdSupplierAccessHistoryList(loginIdSupplierAccessHistoryDTOS);

        return response;
    }

    public LoginIdSupplierAccessAllBusinessUnitsResponseDTO getLoginIdSupplierAccessAllBusinessUnits
            (LoginIdSupplierAccessAllBusinessUnitsRequestDTO request) throws Exception {
        String loginId = request.getLoginId();

        LoginIdSupplierAccessAllBusinessUnitsResponseDTO response = new LoginIdSupplierAccessAllBusinessUnitsResponseDTO();
        List<LoginIdSupplierAccessBusinessUnitDTO> loginIdSupplierAccessBusinessUnitDTOList = accessControlDAO
                .getLoginIdSupplierAccessAllBusinessUnits(loginId);
        response.setLoginIdSupplierAccessBusinessUnitList(loginIdSupplierAccessBusinessUnitDTOList);

        return response;
    }

    public void setDefaultLoginIdSupplierAccess(SetDefaultLoginIdSupplierAccessRequestDTO request) throws Exception {
        long acIdSupplierRelPk = request.getAcIdSupplierRelPk();
        String loginId = request.getLoginId();
        String businessUnit = userInfo.getBusinessUnit();
        String whoModified = userInfo.getLoginId();

        accessControlDAO.setDefaultLoginIdSupplierAccess(loginId, businessUnit, acIdSupplierRelPk, whoModified);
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

    public LoginIdProjectAccessResponseDTO getLoginIdProjectAccess(BaseLoginIdRequestDTO request) {
        String loginId = request.getLoginId();
        String businessUnit = userInfo.getBusinessUnit();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);

        LoginIdProjectAccessResponseDTO response = new LoginIdProjectAccessResponseDTO();
        List<ProjectAccessLoginIdDTO> projectAccessLoginIdDTOList = accessControlDAO
                .getLoginIdProjectAccess(loginId, businessUnit, businessUnitList);

        response.setProjectAccessLoginIdList(projectAccessLoginIdDTOList);
        return response;
    }

    public LoginIdProjectAccessHistoryResponseDTO getLoginIdProjectAccessHistory(BaseLoginIdRequestDTO request) {
        String loginId = request.getLoginId();

        LoginIdProjectAccessHistoryResponseDTO response = new LoginIdProjectAccessHistoryResponseDTO();
        List<GProjectIdRelAudit> loginIdSupplierAccessHistoryDTOS = accessControlDAO
                .getLoginIdProjectAccessHistory(loginId);

        response.setgProjectIdRelAuditList(loginIdSupplierAccessHistoryDTOS);

        return response;
    }

    public LoginIdProjectAccessAllBusinessUnitsResponseDTO getLoginIdProjectAccessAllBusinessUnits(BaseLoginIdRequestDTO request) {
        String loginId = request.getLoginId();

        LoginIdProjectAccessAllBusinessUnitsResponseDTO response = new LoginIdProjectAccessAllBusinessUnitsResponseDTO();
        List<ProjectAccessBusinessUnitDTO> projectAccessBusinessUnitDTOList = accessControlDAO
                .getLoginIdProjectAccessAllBusinessUnits(loginId);

        response.setProjectAccessBusinessUnitList(projectAccessBusinessUnitDTOList);
        return response;
    }

    public void deleteLoginIdProjectAccess(DeleteLoginIdProjectAccessRequestDTO request) throws Exception {
        Long gProjectIdRelPk = request.getgProjectIdRelPk();
        String whoModified = userInfo.getLoginId();

        accessControlDAO.deleteLoginIdProjectAccess(gProjectIdRelPk, whoModified);
    }

    public void saveLoginIdProjectAccess(LoginIdProjectAccessSaveRequestDTO request) throws Exception {
        String loginId = request.getLoginId();
        String businessUnit = userInfo.getBusinessUnit();
        String project = request.getProject();
        String whoModified = userInfo.getLoginId();

        accessControlDAO.saveLoginIdProjectAccess(loginId, businessUnit, project, whoModified);
    }

    public void allowOrDenyProjects(LoginIdProjectAllowOrDenyRequestDTO request) throws Exception {
        List<String> projects = request.getProjects();
        String allowOrDeny = request.getAllowOrDeny();

        accessControlDAO.allowOrDenyProjects(projects, allowOrDeny);
    }
}
