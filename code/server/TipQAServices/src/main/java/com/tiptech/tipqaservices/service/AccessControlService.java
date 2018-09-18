// LINT_TAG 431AD486E7E6B09D9D462D8C81402E77A300F88FD6F2880E717CFC73D9FD1243
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dto.LoginIdDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdQueryResponseDTO;
import java.util.List;

import com.tiptech.tipqadatamodel.dto.LoginIdSupplierAccessDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessRequestDTO;
import com.tiptech.tipqaservices.dto.LoginIdSupplierAccessResponseDTO;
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
        List<LoginIdSupplierAccessDTO> loginIdSupplierAccessDTOs= accessControlDAO.getLoginIdSupplierAccess(request.getLoginId());
        response.setLoginIdSupplierAccessList(loginIdSupplierAccessDTOs);
        return response;
    }
}
