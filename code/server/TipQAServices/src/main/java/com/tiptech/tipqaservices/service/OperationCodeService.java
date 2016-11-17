//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.OperationDAO;
import com.tiptech.tipqadatamodel.dto.OperationCodeResponseDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class OperationCodeService {
    
    @Autowired
    private OperationDAO operationDAO;
    
    @Autowired
    private UserService userService;
    
    public OperationCodeResponseDTO getOperationCode(String operationCode, String businessUnit){
        String masterBusinessUnit = userService.getParentBusinessUnit(businessUnit);
        return new OperationCodeResponseDTO(operationDAO.getOperation(operationCode, businessUnit, masterBusinessUnit));
    }
}
