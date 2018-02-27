//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.StandardRemarkDAO;
import com.tiptech.tipqaservices.dto.StandardRemarkRequestDTO;
import com.tiptech.tipqaservices.dto.StandardRemarkResponseDTO;
import com.tiptech.tipqaservices.util.DebugUtility;
import java.util.List;
import static java.util.Objects.isNull;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "StandardRemarkService")
@Scope("singleton")
public class StandardRemarkService {
    
    @Autowired
    StandardRemarkDAO standardRemarkDAO;

    @Autowired
    private BusinessUnitService businessUnitService;
    
    
    public StandardRemarkResponseDTO getStandardRemarks(StandardRemarkRequestDTO request) throws Exception{
        if (isNull(request)){
            throw new IllegalArgumentException(DebugUtility.objToString(request, StandardRemarkRequestDTO.class));
        }
        StandardRemarkResponseDTO response = new StandardRemarkResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        String businessUnit = request.getBusinessUnit();
        String masterBusinessUnit = request.getMasterBusinessUnit();
        //DAO expects null, not empty strings.
        if ("".equals(businessUnit)) businessUnit = null;
        if ("".equals(masterBusinessUnit)) masterBusinessUnit = null;
        response.setStandardRemarks(standardRemarkDAO.getStandardRemarks(businessUnits, request.getModule()));
        if (response.getStandardRemarks() == null){
            response.setMessage("Improperly formed request");
        }
        return response;
    }
}
