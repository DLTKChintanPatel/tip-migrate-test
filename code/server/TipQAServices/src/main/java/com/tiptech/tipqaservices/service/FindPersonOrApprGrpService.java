// LINT_TAG DE7BA8C3FA1141C5259629A52C2F7D5AAA5C4FC80BE9AE1A330921A14D72CD8D
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.FindPersonOrApprGrpDAO;
import com.tiptech.tipqaservices.dto.FindPersonOrApprGrpRequestDTO;
import com.tiptech.tipqaservices.dto.FindPersonOrApprGrpResponseDTO;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "FindPersonOrApprGrpService")
@Scope("singleton")
public class FindPersonOrApprGrpService {
    
    @Autowired
    private FindPersonOrApprGrpDAO findPersonOrApprGrpDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    public FindPersonOrApprGrpResponseDTO findPersonOrApprGrp(FindPersonOrApprGrpRequestDTO request) throws Exception{
        FindPersonOrApprGrpResponseDTO response = new FindPersonOrApprGrpResponseDTO();
        response.setSearchItem(request.getSearchItem());
        List<String> businessUnits = null;
        
        String moduleType = request.getModuleType();
        String businessUnit = request.getBusinessUnit();
        String approvalGroup = request.getApprovalGroup();
        String description = request.getDescription();
        String loginId = request.getLoginId();
        String firstName = request.getFirstName();
        String lastName = request.getLastName();
        String department = request.getDepartment();
        String email = request.getEmail();
        //DAO expects null, not empty strings.
        if ("".equals(moduleType)) {
            moduleType = null;
        }
        if ("".equals(businessUnit)) {
            businessUnit = null;
        }

        if (businessUnit != null) {
            businessUnits = businessUnitService.getBusinessUnitList(businessUnit);
        }
        
        if ("".equals(approvalGroup)) {
            approvalGroup = null;
        }
        if ("".equals(description)) {
            description = null;
        }
        if ("".equals(loginId)) {
            loginId = null;
        }
        if ("".equals(firstName)) {
            firstName = null;
        }
        if ("".equals(lastName)) {
            lastName = null;
        }
        if ("".equals(department)) {
            department = null;
        }
        if ("".equals(email)) {
            email = null;
        }
        if (request.getSearchItem() == 0) {
            response.setFindPersonResponse(findPersonOrApprGrpDAO.getPersons(businessUnit, loginId, firstName, lastName, department, email, approvalGroup, false));
        }
        else if (request.getSearchItem() == 1) {
            response.setFindApprGrpResponse(findPersonOrApprGrpDAO.getApprovals(moduleType, businessUnits, approvalGroup, description));
        }
        
        return response;
    }
}
