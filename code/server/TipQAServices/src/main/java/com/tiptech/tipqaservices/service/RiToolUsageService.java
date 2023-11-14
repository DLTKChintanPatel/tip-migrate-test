// LINT_TAG D64B9F103DCB6F1AA649DBE73402C12D231BE5D82AE91681A5862A5A086D8A9F
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GtMasterDAO;
import com.tiptech.tipqadatamodel.dao.RiToolUsageDAO;
import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.RiResultToolUsage;
import com.tiptech.tipqadatamodel.domain.RiResultToolUsageHist;
import com.tiptech.tipqadatamodel.dto.RiToolUsageDTO;
import com.tiptech.tipqadatamodel.dto.RIAssetUsageListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiAssetUsageListSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.DeleteMultipleAssetsRecordedRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiResultToolUsageHistResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiResultToolUsageHistRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.RiToolUsageSaveResponseDTO;
import org.apache.commons.beanutils.BeanUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import org.springframework.transaction.annotation.Transactional;
import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author Paul
 */
@Service(value = "RiToolUsageService")
@Scope("singleton")
public class RiToolUsageService {

    @Autowired
    RiToolUsageDAO riToolUsageDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private GtMasterDAO gtMasterDAO;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    SessionFactory sessionFactory;

    public RiToolUsageSaveResponseDTO saveTool(RiToolUsageDTO req) throws Exception {
        RiToolUsageSaveResponseDTO resp = new RiToolUsageSaveResponseDTO();
        RiResultToolUsage riResultToolUsage = new RiResultToolUsage();

        BeanUtils.copyProperties(riResultToolUsage, req);
        riResultToolUsage.setReasonModified("I");
        riResultToolUsage.setRevision(1L);
        riResultToolUsage.setDateUsed(dateUtils.getCurrentUTCDate());
        riResultToolUsage = riToolUsageDAO.saveTool(riResultToolUsage);
        BeanUtils.copyProperties(req, riResultToolUsage);   //merge back modified values.
        GtMaster gtMaster = gtMasterDAO.getGtMaster(req.getBusinessUnit(), req.getToolNum());
        if(gtMaster != null) {
            req.setToolFamily(gtMaster.getToolFamily());
        }
        resp.setRiToolUsage(req);  //return new values to caller.
        return resp;
    }
    @Transactional
    public RIAssetUsageListResponseDTO saveAssetList(RiAssetUsageListSaveRequestDTO request) throws Exception {
        RIAssetUsageListResponseDTO response = new RIAssetUsageListResponseDTO();
        Session session = sessionFactory.getCurrentSession();
        response.setRiToolUsageDTOList(new ArrayList<>());
        for (RiResultToolUsage toolUsage : request.getRiResultToolUsageList()) {
            RiToolUsageDTO riToolUsageDTO = new RiToolUsageDTO();
            toolUsage.setReasonModified("I");
            toolUsage.setRevision(1L);
            toolUsage.setDateUsed(dateUtils.getCurrentUTCDate());
            toolUsage = riToolUsageDAO.saveTool(session, toolUsage);
            BeanUtils.copyProperties(riToolUsageDTO, toolUsage);
            GtMaster gtMaster = gtMasterDAO.getGtMaster(session, request.getBusinessUnit(), toolUsage.getToolNum());
            if(gtMaster != null) {
                riToolUsageDTO.setToolFamily(gtMaster.getToolFamily());
            }
            response.getRiToolUsageDTOList().add(riToolUsageDTO);
        }
        return response;
    }

    public void deleteTool(RiToolUsageDTO req) throws Exception {
        RiResultToolUsageHist riResultToolUsageHist = new RiResultToolUsageHist();
        RiResultToolUsage riResultToolUsage = new RiResultToolUsage();
        BeanUtils.copyProperties(riResultToolUsage, req);
        BeanUtils.copyProperties(riResultToolUsageHist, req);
        riResultToolUsageHist.setReasonModified("D");
        riResultToolUsageHist.setRevision(riResultToolUsage.getRevision() + 1L);
        riResultToolUsageHist.setDateUsed(dateUtils.getCurrentUTCDate());
        riToolUsageDAO.deleteTool(riResultToolUsage, riResultToolUsageHist);
    }

    public void deleteMultipleTool(DeleteMultipleAssetsRecordedRequestDTO request) throws Exception {
        for (RiToolUsageDTO tool : request.getRiToolUsageDTOList()) {
            deleteTool(tool);
        }
    }

    public RiResultToolUsageHistResponseDTO getRiAssteRecordedHistList(RiResultToolUsageHistRequestDTO request){
        RiResultToolUsageHistResponseDTO response = new RiResultToolUsageHistResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<RiResultToolUsageHist> riResultToolUsageHistList = riToolUsageDAO.getRiAssteRecordedHistList(request.getRisn(), businessUnitList);
        response.setRiResultToolUsageHistList(riResultToolUsageHistList);
        return response;
    }
}
