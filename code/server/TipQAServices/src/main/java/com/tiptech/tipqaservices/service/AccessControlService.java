// LINT_TAG 431AD486E7E6B09D9D462D8C81402E77A300F88FD6F2880E717CFC73D9FD1243
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dto.LoginIdQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdQueryResponseDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.stereotype.Service;

import javax.inject.Singleton;

/**
 *
 * @author badiul
 */
@Service( value = "AccessControlService" )
@Singleton
public class AccessControlService {

    final static Logger logger = LogManager.getLogger(AccessControlService.class);


    public LoginIdQueryResponseDTO getLoginIdList(LoginIdQueryRequestDTO request) {
        LoginIdQueryResponseDTO response = null;

        return response;
    }
}
