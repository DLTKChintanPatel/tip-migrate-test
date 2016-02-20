package com.tiptech.tipqaweb.dto.helper;

import com.tiptech.tipqadatamodel.domain.IpResult;
import com.tiptech.tipqadatamodel.dto.InspectionCriteriaDTO;
import java.math.BigDecimal;

public class DTOHelper {

    // this is used to work-around a BeanUtils bug.
    public static IpResult inspectionCriteriaDTOToIpResult(IpResult ipResult, InspectionCriteriaDTO inspectionCriteriaDTO) {       
        inspectionCriteriaDTO.setAql(inspectionCriteriaDTO.getAql() == null? BigDecimal.ZERO : inspectionCriteriaDTO.getAql());
        ipResult.setAql(inspectionCriteriaDTO.getAql());
        ipResult.setBlankCritDesc(inspectionCriteriaDTO.getBlankCritDesc());
        ipResult.setBusinessUnit(inspectionCriteriaDTO.getBusinessUnit());
        ipResult.setCritCode(inspectionCriteriaDTO.getCritCode());
        ipResult.setCritCodeOrder(inspectionCriteriaDTO.getCritCodeOrder());
        ipResult.setCritGroupOrder(inspectionCriteriaDTO.getCritGroupOrder());
        ipResult.setCritRev(inspectionCriteriaDTO.getCritRev());
        ipResult.setCritSn(inspectionCriteriaDTO.getCritSN());
        ipResult.setCritType(inspectionCriteriaDTO.getCritType());
        ipResult.setDefectCode(inspectionCriteriaDTO.getDefectCode());
        ipResult.setFailQty(new BigDecimal(inspectionCriteriaDTO.getFailQty()));
        ipResult.setIntCritType(inspectionCriteriaDTO.getInternalCritType());
        ipResult.setLoginId(inspectionCriteriaDTO.getLoginID());
        ipResult.setOperationStatus(inspectionCriteriaDTO.getOperationStatus());
        ipResult.setOriginatingBusinessUnit(inspectionCriteriaDTO.getOriginatingBusinessUnit());
        ipResult.setPassQty(new BigDecimal(inspectionCriteriaDTO.getPassQty()));
        ipResult.setPlanCode(inspectionCriteriaDTO.getPlanCode());
        ipResult.setPercentQty(inspectionCriteriaDTO.getPercentQty());
        inspectionCriteriaDTO.setResultAttachmentGrp(inspectionCriteriaDTO.getResultAttachmentGrp() == null ? 0L : inspectionCriteriaDTO.getResultAttachmentGrp());
        ipResult.setResultAttachmentGrp(inspectionCriteriaDTO.getResultAttachmentGrp());
        inspectionCriteriaDTO.setResultMtsn(inspectionCriteriaDTO.getResultMtsn() == null ? 0L : inspectionCriteriaDTO.getResultMtsn());
        ipResult.setResultMtsn(inspectionCriteriaDTO.getResultMtsn());
        ipResult.setRevision(inspectionCriteriaDTO.getRevision());
        ipResult.setRevisionDate(inspectionCriteriaDTO.getRevisionDate());
        ipResult.setSampleSize(new BigDecimal(inspectionCriteriaDTO.getSampleSize()));
        ipResult.setSkillLevel(inspectionCriteriaDTO.getSkillLevel());
        return ipResult;
    }
}
