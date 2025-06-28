/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;


import com.tiptech.tipqadatamodel.dao.ValidateRequestDAO;
import com.tiptech.tipqaservices.dto.ValidateRequestDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Dhaivat
 */
@Service(value = "ValidateRequestService")
@Scope("singleton")
public class ValidateRequestService {
    
    @Autowired
    private ValidateRequestDAO validateRequestDAO;
    public boolean validateRequest(ValidateRequestDTO request){
        
        boolean resp = false;
        resp = validateRequestDAO.ValidateRequest(request.getBusinessUnit(), request.getLoginId());
        return resp;
    }
}
