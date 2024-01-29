//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.FindPersonOrApprGrpDAO;
import com.tiptech.tipqaservices.dto.FindPersonOrApprGrpRequestDTO;
import com.tiptech.tipqaservices.dto.FindPersonOrApprGrpResponseDTO;
import com.tiptech.tipqaservices.util.DebugUtility;
import static java.util.Objects.isNull;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "FindPersonOrApprGrpService")
@Scope("singleton")
public class FindPersonOrApprGrpService {
    
    @Autowired
    private FindPersonOrApprGrpDAO findPersonOrApprGrpDAO;
    
    public FindPersonOrApprGrpResponseDTO findPersonOrApprGrp(FindPersonOrApprGrpRequestDTO request) throws Exception{
        if (isNull(request)){
            throw new IllegalArgumentException(DebugUtility.objToString(request, FindPersonOrApprGrpRequestDTO.class));
        }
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
        //DAO expects null, not empty strings.
        if ("".equals(moduleType)) moduleType = null;
        if ("".equals(businessUnit)) businessUnit = null;
        if ("".equals(masterBusinessUnit)) masterBusinessUnit = null;
        if ("".equals(approvalGroup)) approvalGroup = null;
        if ("".equals(description)) description = null;
        if ("".equals(loginId)) loginId = null;
        if ("".equals(firstName)) firstName = null;
        if ("".equals(lastName)) lastName = null;
        if ("".equals(department)) department = null;
        if ("".equals(email)) email = null;
        if (request.getSearchItem() == 0){
            response.setFindPersonResponse(findPersonOrApprGrpDAO.getPersons(businessUnit, loginId, firstName, lastName, department, email, approvalGroup));
        }
        else if (request.getSearchItem() == 1){
            response.setFindApprGrpResponse(findPersonOrApprGrpDAO.getApprovals(moduleType, businessUnit, masterBusinessUnit, approvalGroup, description));
        }
        return response;
    }
}
