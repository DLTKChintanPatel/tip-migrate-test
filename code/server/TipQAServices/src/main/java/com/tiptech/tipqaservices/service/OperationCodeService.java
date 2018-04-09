//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.OperationDAO;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GOperationHist;
import com.tiptech.tipqadatamodel.dto.OperationCodeQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeResponseDTO;
import com.tiptech.tipqadatamodel.dto.OperationDefectRelationListResponseDTO;
import com.tiptech.tipqadatamodel.dto.OperationSkillAndDefectRelationRequestDTO;
import com.tiptech.tipqadatamodel.dto.OperationSkillRelationListResponseDTO;
import com.tiptech.tipqaservices.dto.OperationCodeAuditTrailRequestDTO;
import com.tiptech.tipqaservices.dto.OperationCodeAuditTrailResponseDTO;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import static java.util.Objects.isNull;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "OperationCodeService")
@Scope("singleton")
public class OperationCodeService {
    
    @Autowired
    private OperationDAO operationDAO;

    @Autowired
    private BusinessUnitService businessUnitService;
    
    public OperationCodeResponseDTO getOperationCode(String operationCode, String businessUnit){
        List<String> businessUnits = businessUnitService.getBusinessUnitList(businessUnit);
        
        GOperation operation = operationDAO.getOperation(operationCode, businessUnits);
        if(isNull(operation)){
            throw new IllegalArgumentException(objToString(operation, GOperation.class));
        }
        return new OperationCodeResponseDTO(operation);
    }
    
    public OperationCodeQueryResponseDTO getOperationCodeQueryResult(OperationCodeQueryRequestDTO request){
        OperationCodeQueryResponseDTO response = null;
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        response = operationDAO.getOperationCodeQueryResult(request, businessUnits);
        return response;
    }
    
    public OperationSkillRelationListResponseDTO getOperationSkillRelationListResult(OperationSkillAndDefectRelationRequestDTO request){
        OperationSkillRelationListResponseDTO response = null;
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        response = operationDAO.getOperationSkillRelationList(request.getOperationCode(), businessUnits);
        return response;
    }
    
    public OperationDefectRelationListResponseDTO getOperationDefectRelationListResult(OperationSkillAndDefectRelationRequestDTO request){
        OperationDefectRelationListResponseDTO response = null;
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        response = operationDAO.getOperationDefectRelationList(request.getOperationCode(), businessUnits);
        return response;
    }
    
    public OperationCodeAuditTrailResponseDTO getOperationCodeAuditTrail(OperationCodeAuditTrailRequestDTO request){
        OperationCodeAuditTrailResponseDTO response = new OperationCodeAuditTrailResponseDTO();
        List<GOperationHist> historyList =  operationDAO.getOperationCodeAuditTrail(request.getOperationCode(), request.getBusinessUnit());
        response.setgOperationHistList(historyList);
        return response;
    }
    
}
