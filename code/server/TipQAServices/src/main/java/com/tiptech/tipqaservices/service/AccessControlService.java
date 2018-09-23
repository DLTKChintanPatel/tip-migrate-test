// LINT_TAG 137E83C66A5B011C4428B45315DBAA62A3EA67567679EF5F681916329BF4A591
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dto.LoginIdDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdQueryResponseDTO;
import java.util.List;

import com.tiptech.tipqadatamodel.dto.LoginIdSupplierAccessDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessResponseDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateLoginIdSupplierAccessRequestDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateLoginIdSupplierAccessResponseDTO;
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
}
