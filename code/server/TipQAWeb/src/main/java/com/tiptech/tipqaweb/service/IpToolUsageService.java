//mwi 4/14/2016 #31946
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.IpToolUsageDAO;
import com.tiptech.tipqaweb.dto.IpToolUsageRequestDTO;
import com.tiptech.tipqaweb.dto.IpToolUsageResponseDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class IpToolUsageService {
    
    @Autowired
    IpToolUsageDAO ipToolUsageDAO;
    
    public IpToolUsageResponseDTO getIpToolUsage(IpToolUsageRequestDTO request) throws Exception{
        IpToolUsageResponseDTO response = new IpToolUsageResponseDTO();
        String businessUnit = request.getBusinessUnit();
        String critCode = request.getCritCode();
        Long ipsn = request.getIpsn();
        //DAO expects null, not empty strings.
        if ("".equals(businessUnit)) businessUnit = null;
        response.setIpToolUsage(ipToolUsageDAO.getIpToolUsage(businessUnit, critCode, ipsn));
        if (response.getIpToolUsage() == null){
            response.setMessage("Improperly formed request");
        }
        return response;
    }
}