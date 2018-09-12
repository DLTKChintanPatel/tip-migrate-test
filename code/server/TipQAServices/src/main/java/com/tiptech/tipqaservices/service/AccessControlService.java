package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dto.LoginIdQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdQueryResponseDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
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

    @Autowired
    private LoginIdQueryResponseDTO loginIdQueryResponseDTO;

    public LoginIdQueryResponseDTO getLoginIdList(LoginIdQueryRequestDTO request) {
        LoginIdQueryResponseDTO response = null;

        return response;
    }
}
