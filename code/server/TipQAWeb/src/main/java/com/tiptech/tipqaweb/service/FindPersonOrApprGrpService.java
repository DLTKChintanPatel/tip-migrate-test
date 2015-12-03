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
        String moduleType = request.getModuleType();
        String businessUnit = request.getBusinessUnit();
        String masterBusinessUnit = request.getMasterBusinessUnit();
        String approvalGroup = request.getApprovalGroup();
        String description = request.getDescription();
        String loginId = request.getLoginId();
        String firstName = request.getFirstName();
        String lastName = request.getLastName();
        String department = request.getDepartment();
        String email = request.getEmail();
        if (request.getSearchItem() == 0){
            response.setFindPersonResponse(findPersonOrApprGrpDAO.getPersons(businessUnit, loginId, firstName, lastName, department, email));
        }
        else if (request.getSearchItem() == 1){
            response.setFindApprGrpResponse(findPersonOrApprGrpDAO.getApprovals(moduleType, businessUnit, masterBusinessUnit, approvalGroup, description));
        }
        return response;
    }
}
