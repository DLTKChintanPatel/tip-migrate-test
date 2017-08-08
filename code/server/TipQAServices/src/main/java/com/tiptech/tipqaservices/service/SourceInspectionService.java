/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.RiRecordDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.RiPwadmin;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqaservices.dto.SiListRequestDTO;
import com.tiptech.tipqaservices.dto.SiListResponseDTO;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Anand
 */

@Service(value = "SourceInspectionService")
@Scope("singleton")
public class SourceInspectionService {
     
    @Autowired
    private RiRecordDAO riRecordDAO;
    
    @Autowired
    private SecurityDAO securityDAO;
    
    public SiListResponseDTO getSiList(SiListRequestDTO request) throws Exception{
        SiListResponseDTO response = new SiListResponseDTO();
        List<RiRecord> siResults = riRecordDAO.getSiRecords(request.getBusinessUnit(),request.getSupplier());
        //Set Pwadmin object for SI in response
        RiPwadmin riPwadmin = securityDAO.getPwadmin(request.getSecurityGroups(), request.getBusinessUnit(), RiPwadmin.class);
        response.setRiPwadmin(riPwadmin);
        response.setSiRecords(siResults);
        return response;
    }
    
}
