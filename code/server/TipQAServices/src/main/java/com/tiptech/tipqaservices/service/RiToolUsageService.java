// LINT_TAG A19046CAC9082E61BFC01E2042274D890161ED85A416F6AEAC3FF63178DB9FCF
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.RiToolUsageDAO;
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

    public RiToolUsageSaveResponseDTO saveTool(RiToolUsageDTO req) throws Exception {
        RiToolUsageSaveResponseDTO resp = new RiToolUsageSaveResponseDTO();
        RiResultToolUsage riResultToolUsage = new RiResultToolUsage();

        BeanUtils.copyProperties(riResultToolUsage, req);
        riResultToolUsage.setReasonModified("I");
        riResultToolUsage.setRevision(1L);
        riResultToolUsage.setDateUsed(dateUtils.getCurrentDBDate());
        riResultToolUsage = riToolUsageDAO.saveTool(riResultToolUsage);
        BeanUtils.copyProperties(req, riResultToolUsage);   //merge back modified values.     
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
        riResultToolUsageHist.setDateUsed(dateUtils.getCurrentDBDate());
        riToolUsageDAO.deleteTool(riResultToolUsage, riResultToolUsageHist);
    }
}
