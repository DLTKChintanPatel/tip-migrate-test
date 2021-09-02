// LINT_TAG 34D1B41E944E4E9CB11BCDDCD17D0B12DAE18CE8CC97424F7FA0DEED03E9AB9D
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GtMasterDAO;
import com.tiptech.tipqadatamodel.dao.RiToolUsageDAO;
import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.RiResultToolUsage;
import com.tiptech.tipqadatamodel.domain.RiResultToolUsageHist;
import com.tiptech.tipqadatamodel.dto.RiToolUsageDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.RiToolUsageSaveResponseDTO;
import org.apache.commons.beanutils.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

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
}
