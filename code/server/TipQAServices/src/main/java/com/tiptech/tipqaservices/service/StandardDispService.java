package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.StandardDispDAO;
import com.tiptech.tipqaservices.dto.StandardDispRequestDTO;
import com.tiptech.tipqaservices.dto.StandardDispResponseDTO;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "StandardDispService")
@Scope("singleton")
public class StandardDispService {
    
    @Autowired
    StandardDispDAO standardDispDAO;

    @Autowired
    private BusinessUnitService businessUnitService;    
    
    public StandardDispResponseDTO getStandardDisp(StandardDispRequestDTO request) throws Exception{
        StandardDispResponseDTO response = new StandardDispResponseDTO();
        String businessUnit = request.getBusinessUnit();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        
        boolean useNcFactoryRelationship = request.isUseNcFactoryRelationship();
        String factoryCode = request.getFactoryCode();

        response.setStandardDisp(standardDispDAO.getStandardDisp(businessUnits, useNcFactoryRelationship, factoryCode));
        if (response.getStandardDisp()== null){
            response.setMessage("Improperly formed request");
        }
        return response;
    }    
}
