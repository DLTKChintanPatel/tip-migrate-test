// LINT_TAG D4FD1AAFE36C678FCE52CD6DEDFE127599146E5D6627D519E80C6DDFE1EF41E
//mwi 4/14/2016 #31946
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GtMasterDAO;
import com.tiptech.tipqadatamodel.dao.IpToolUsageDAO;
import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.IpResultToolUsage;
import com.tiptech.tipqadatamodel.domain.IpResultToolUsageHist;
import com.tiptech.tipqadatamodel.dto.IpToolUsageDTO;
import com.tiptech.tipqadatamodel.dto.IpAssetUsageListResponseDTO;
import com.tiptech.tipqadatamodel.dto.IpAssetUsageListSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.DeleteAssetsListRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpResultToolUsageHistResponseDTO;
import com.tiptech.tipqadatamodel.dto.IpResultToolUsageHistRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.IpToolUsageRequestDTO;
import com.tiptech.tipqaservices.dto.IpToolUsageResponseDTO;
import com.tiptech.tipqaservices.dto.IpToolUsageSaveResponseDTO;
import com.tiptech.tipqaservices.util.DebugUtility;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.apache.commons.beanutils.BeanUtils;

import jakarta.transaction.Transactional;
import java.util.ArrayList;
import java.util.List;


@Service(value = "IpToolUsageService")
@Scope("singleton")
public class IpToolUsageService {
    
    @Autowired
    IpToolUsageDAO ipToolUsageDAO;

    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private GtMasterDAO gtMasterDAO;

    @Autowired
    SessionFactory sessionFactory;

    @Autowired
    private BusinessUnitService businessUnitService;
        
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

    @Transactional
    public IpAssetUsageListResponseDTO saveAssetList(IpAssetUsageListSaveRequestDTO request) throws Exception {
        IpAssetUsageListResponseDTO response = new IpAssetUsageListResponseDTO();
        Session session = sessionFactory.openSession();
        response.setIpToolUsageDTOList(new ArrayList<>());
        try {
            for (IpResultToolUsage toolUsage : request.getIpResultToolUsageList()) {
                IpToolUsageDTO ipToolUsageDTO = new IpToolUsageDTO();
                toolUsage.setReasonModified("I");
                toolUsage.setRevision(1L);
                toolUsage.setDateUsed(dateUtils.getCurrentUTCDate());
                toolUsage = ipToolUsageDAO.saveTool(session, toolUsage);
                BeanUtils.copyProperties(ipToolUsageDTO, toolUsage);
                GtMaster gtMaster = gtMasterDAO.getGtMaster(session, request.getBusinessUnit(), toolUsage.getToolNum());
                if(gtMaster != null) {
                    ipToolUsageDTO.setToolFamily(gtMaster.getToolFamily());
                }
                ipToolUsageDTO.setDateUsed(toolUsage.getDateUsed());
                response.getIpToolUsageDTOList().add(ipToolUsageDTO);
            }
        } catch (Exception iae) {
            Exception exception = new Exception(iae);
            throw exception;
        } finally {
            session.close();
        }
        return response;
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

    public void deleteToolList(DeleteAssetsListRequestDTO request) throws Exception {
        for (IpToolUsageDTO tool : request.getIpToolUsageDTOList()) {
            deleteTool(tool);
        }
    }

    public IpResultToolUsageHistResponseDTO getGtAssteRecordedHistList(IpResultToolUsageHistRequestDTO request){
        IpResultToolUsageHistResponseDTO response = new IpResultToolUsageHistResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<IpResultToolUsageHist> ipResultToolUsageHistList = ipToolUsageDAO.getIpAssteRecordedHistList(request.getIpsn(), businessUnitList);
        response.setIpResultToolUsageHistList(ipResultToolUsageHistList);
        return response;
    }
}