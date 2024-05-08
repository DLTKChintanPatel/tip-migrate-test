//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.IPStandardRemarkDAO;
import com.tiptech.tipqaservices.dto.IPStandardRemarkRequestDTO;
import com.tiptech.tipqaservices.dto.IPStandardRemarkResponseDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "IPStandardRemarkService")
@Scope("singleton")
public class IPStandardRemarkService {
    
    @Autowired
    IPStandardRemarkDAO ipStandardRemarkDAO;
    
    public IPStandardRemarkResponseDTO getStandardRemarks(IPStandardRemarkRequestDTO request) throws Exception{
        IPStandardRemarkResponseDTO response = new IPStandardRemarkResponseDTO();
        String businessUnit = request.getBusinessUnit();
        String masterBusinessUnit = request.getMasterBusinessUnit();
        //DAO expects null, not empty strings.
        if ("".equals(businessUnit)) businessUnit = null;
        if ("".equals(masterBusinessUnit)) masterBusinessUnit = null;
        response.setStandardRemarks(ipStandardRemarkDAO.getStandardRemarks(businessUnit, masterBusinessUnit));
        if (response.getStandardRemarks() == null){
            response.setMessage("Improperly formed request");
        }
        return response;
    }
}
