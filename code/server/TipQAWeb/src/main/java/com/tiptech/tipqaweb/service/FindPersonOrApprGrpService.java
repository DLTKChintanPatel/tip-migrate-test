//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.FindPersonOrApprGrpDAO;
import com.tiptech.tipqaweb.dto.FindPersonOrApprGrpRequestDTO;
import com.tiptech.tipqaweb.dto.FindPersonOrApprGrpResponseDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class FindPersonOrApprGrpService {
    
    @Autowired
    private FindPersonOrApprGrpDAO findPersonOrApprGrpDAO;
    
    public FindPersonOrApprGrpResponseDTO findPersonOrApprGrp(FindPersonOrApprGrpRequestDTO request) throws Exception{
        FindPersonOrApprGrpResponseDTO response = new FindPersonOrApprGrpResponseDTO();
        response.setSearchItem(request.getSearchItem());
        if (request.getSearchItem() == 0){
            response.setFindApprGrpResponse(findPersonOrApprGrpDAO.getApprovals());
        }
        else if (request.getSearchItem() == 1){
            response.setFindPersonResponse(findPersonOrApprGrpDAO.getPersons());
        }
        return response;
    }
}
