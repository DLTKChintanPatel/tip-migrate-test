//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.IPStandardRemarkDAO;
import com.tiptech.tipqaservices.dto.IPStandardRemarkRequestDTO;
import com.tiptech.tipqaservices.dto.IPStandardRemarkResponseDTO;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "IPStandardRemarkService")
@Scope("singleton")
public class IPStandardRemarkService {
    
    @Autowired
    IPStandardRemarkDAO ipStandardRemarkDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    public IPStandardRemarkResponseDTO getStandardRemarks(IPStandardRemarkRequestDTO request) throws Exception {
        IPStandardRemarkResponseDTO response = new IPStandardRemarkResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        
        response.setStandardRemarks(ipStandardRemarkDAO.getStandardRemarks(businessUnits));
        if (response.getStandardRemarks() == null){
            response.setMessage("Improperly formed request");
        }
        
        return response;
    }
}
