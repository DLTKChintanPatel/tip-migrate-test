
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.StandardClosureDAO;
import com.tiptech.tipqaservices.dto.StandardClosureRequestDTO;
import com.tiptech.tipqaservices.dto.StandardClosureResponseDTO;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "StandardClosureService")
@Scope("singleton")
public class StandardClosureService {
    
    @Autowired
    StandardClosureDAO standardClosureDAO;    
    
    @Autowired
    BusinessUnitService businessUnitService;    
    
    public StandardClosureResponseDTO getStandardClosureList(StandardClosureRequestDTO request) throws Exception{
        StandardClosureResponseDTO response = new StandardClosureResponseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        response.setStandardClosure(standardClosureDAO.getStandardClosureFromDb(buList));
        if (response.getStandardClosure() == null){
            response.setMessage("Improperly formed request");
        }
        return response;
    }    
}
