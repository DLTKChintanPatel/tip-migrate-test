// LINT_TAG B6CCC845911581E7E04F81FFF6149A4E2C9F0DA22D52136030E32F497D14CBF2
//mwi 4/14/2016 #31946
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GtMasterDAO;
import com.tiptech.tipqadatamodel.dao.IpToolUsageDAO;
import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.IpResultToolUsage;
import com.tiptech.tipqadatamodel.domain.IpResultToolUsageHist;
import com.tiptech.tipqadatamodel.dto.IpToolUsageDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.IpToolUsageRequestDTO;
import com.tiptech.tipqaservices.dto.IpToolUsageResponseDTO;
import com.tiptech.tipqaservices.dto.IpToolUsageSaveResponseDTO;
import com.tiptech.tipqaservices.util.DebugUtility;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.apache.commons.beanutils.BeanUtils;


@Service(value = "IpToolUsageService")
@Scope("singleton")
public class IpToolUsageService {
    
    @Autowired
    IpToolUsageDAO ipToolUsageDAO;

    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private GtMasterDAO gtMasterDAO;
        
    public IpToolUsageResponseDTO getIpToolUsage(IpToolUsageRequestDTO request) throws Exception{
        if (isNull(request)){
            throw new IllegalArgumentException(DebugUtility.objToString(request, IpToolUsageRequestDTO.class));
        }
        IpToolUsageResponseDTO response = new IpToolUsageResponseDTO();
        String businessUnit = request.getBusinessUnit();
        Long ipsn = request.getIpsn();
        //DAO expects null, not empty strings.
        if ("".equals(businessUnit)){
            businessUnit = null;
        }
        response.setIpToolUsage(ipToolUsageDAO.getIpToolUsage(businessUnit, ipsn));
        if (response.getIpToolUsage() == null){
            response.setMessage("Improperly formed request");
        }
        return response;
    }
    
    public IpToolUsageSaveResponseDTO saveTool(IpToolUsageDTO req) throws Exception{
        IpToolUsageSaveResponseDTO resp = new IpToolUsageSaveResponseDTO();
        IpResultToolUsage ipResultToolUsage = new IpResultToolUsage();
        
        BeanUtils.copyProperties(ipResultToolUsage, req);        
        ipResultToolUsage.setReasonModified("I");
        ipResultToolUsage.setRevision(1L);
        ipResultToolUsage.setDateUsed(dateUtils.getCurrentUTCDate());
        ipResultToolUsage = ipToolUsageDAO.saveTool(ipResultToolUsage);        
        BeanUtils.copyProperties(req, ipResultToolUsage);   //merge back modified values.
        GtMaster gtMaster = gtMasterDAO.getGtMaster(req.getBusinessUnit(), req.getToolNum());
        if(gtMaster != null && isNullorEmpty(gtMaster.getToolFamily())){
            req.setToolFamily(gtMaster.getToolFamily());
        }
        resp.setIpToolUsage(req);  //return new values to caller. 
        return resp;
    }
    
    public void deleteTool(IpToolUsageDTO req) throws Exception{
        IpResultToolUsageHist ipResultToolUsageHist = new IpResultToolUsageHist();
        IpResultToolUsage ipResultToolUsage = new IpResultToolUsage();
        BeanUtils.copyProperties(ipResultToolUsage, req);
        BeanUtils.copyProperties(ipResultToolUsageHist, req);
        ipResultToolUsageHist.setReasonModified("D");
        ipResultToolUsageHist.setRevision(ipResultToolUsage.getRevision() + 1L);  
        ipResultToolUsageHist.setDateUsed(dateUtils.getCurrentUTCDate());
        ipToolUsageDAO.deleteTool(ipResultToolUsage, ipResultToolUsageHist);
    }
}