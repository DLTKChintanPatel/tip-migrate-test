//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.NonconformanceTaskDAO;
import com.tiptech.tipqaweb.dto.NonconformanceTaskRequestDTO;
import com.tiptech.tipqaweb.dto.NonconformanceTaskResponseDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class NonconformanceTaskService {

    @Autowired
    private NonconformanceTaskDAO nonconformanceTaskDAO;
    
    public NonconformanceTaskResponseDTO getNonconformanceTask(NonconformanceTaskRequestDTO request) throws Exception{
        NonconformanceTaskResponseDTO response = new NonconformanceTaskResponseDTO();
        String businessUnit = request.getBusinessUnit();
        String masterBusinessUnit = request.getMasterBusinessUnit();
        String loginId = request.getLoginId();
        Long ncsn = request.getNcsn();
        //DAO expects null, not empty strings.
        if ("".equals(businessUnit)) businessUnit = null;
        if ("".equals(masterBusinessUnit)) masterBusinessUnit = null;
        if ("".equals(loginId)) loginId = null;
        response.setSkillLevels(nonconformanceTaskDAO.getLoginSkillLevels(businessUnit, loginId));
        response.setTaskPlanData(nonconformanceTaskDAO.getTaskPlanData(businessUnit, masterBusinessUnit, ncsn));
        return response;
    }
}
