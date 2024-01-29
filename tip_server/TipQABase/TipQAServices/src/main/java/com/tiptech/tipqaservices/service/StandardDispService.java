package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.StandardDispDAO;
import com.tiptech.tipqadatamodel.dto.StandardDispDTO;
import com.tiptech.tipqaservices.dto.StandardDispRequestDTO;
import com.tiptech.tipqaservices.dto.StandardDispResponseDTO;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import java.util.Objects;
import static java.util.Objects.isNull;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "StandardDispService")
@Scope("singleton")
public class StandardDispService {
    
    @Autowired
    StandardDispDAO standardDispDAO;    
    
    public StandardDispResponseDTO getStandardDisp(StandardDispRequestDTO request) throws Exception{
        if(isNull(request) || isNull(request.isUseNcFactoryRelationship())){
            throw new IllegalArgumentException(objToString(request,StandardDispRequestDTO.class));
        }
        StandardDispResponseDTO response = new StandardDispResponseDTO();
        String businessUnit = request.getBusinessUnit();
        String masterBusinessUnit = request.getMasterBusinessUnit();
        boolean useNcFactoryRelationship = request.isUseNcFactoryRelationship();
        String factoryCode = request.getFactoryCode();

        response.setStandardDisp(standardDispDAO.getStandardDisp(businessUnit, masterBusinessUnit, useNcFactoryRelationship, factoryCode));
        if (response.getStandardDisp()== null){
            response.setMessage("Improperly formed request");
        }
        return response;
    }    
}
