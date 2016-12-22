//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.OperationDAO;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.dto.OperationCodeResponseDTO;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import static java.util.Objects.isNull;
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
        GOperation operation = operationDAO.getOperation(operationCode, businessUnit, masterBusinessUnit);
        if(isNull(operation)){
            throw new IllegalArgumentException(objToString(operation, GOperation.class));
        }
        return new OperationCodeResponseDTO(operation);
    }
}
