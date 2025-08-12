// LINT_TAG 776EF351E4CCEF615C2BAD66097BED034C4E419A4D2C5C0E25FF73873BBF8C0E
package com.tiptech.tipqaservices.dto.helper;

import com.tiptech.tipqadatamodel.domain.IpResult;
import com.tiptech.tipqadatamodel.domain.RiSrcResult;
import com.tiptech.tipqadatamodel.dto.InspectionCriteriaDTO;
import com.tiptech.tipqadatamodel.dto.SourceInspectionCriteriaDTO;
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
        ipResult.setFailQty(inspectionCriteriaDTO.getFailQty());
        ipResult.setIntCritType(inspectionCriteriaDTO.getInternalCritType());
        ipResult.setLoginId(inspectionCriteriaDTO.getLoginID());
        ipResult.setOperationStatus(inspectionCriteriaDTO.getOperationStatus());
        ipResult.setOriginatingBusinessUnit(inspectionCriteriaDTO.getOriginatingBusinessUnit());
        ipResult.setPassQty(inspectionCriteriaDTO.getPassQty());
        ipResult.setPlanCode(inspectionCriteriaDTO.getPlanCode());
        ipResult.setPercentQty(inspectionCriteriaDTO.getPercentQty() == null ? 0L : inspectionCriteriaDTO.getPercentQty());
        inspectionCriteriaDTO.setResultAttachmentGrp(inspectionCriteriaDTO.getResultAttachmentGrp() == null ? 0L : inspectionCriteriaDTO.getResultAttachmentGrp());
        ipResult.setResultAttachmentGrp(inspectionCriteriaDTO.getResultAttachmentGrp());
        inspectionCriteriaDTO.setResultMtsn(inspectionCriteriaDTO.getResultMtsn() == null ? 0L : inspectionCriteriaDTO.getResultMtsn());
        ipResult.setResultMtsn(inspectionCriteriaDTO.getResultMtsn());
        ipResult.setRevision(inspectionCriteriaDTO.getRevision());
        ipResult.setRevisionDate(inspectionCriteriaDTO.getRevisionDate());
        ipResult.setSampleSize(inspectionCriteriaDTO.getSampleSize());
        ipResult.setSkillLevel(inspectionCriteriaDTO.getSkillLevel());
        ipResult.setkCriterion(inspectionCriteriaDTO.getkCriterion());
        ipResult.setfCriterion(inspectionCriteriaDTO.getfCriterion());
        return ipResult;
    }
    
    
      // this is used to work-around a BeanUtils bug.
    public static RiSrcResult riCriteriaToRiResult(RiSrcResult riResult, SourceInspectionCriteriaDTO riCriteria) {
        riCriteria.setAql(riCriteria.getAql() == null? BigDecimal.ZERO : riCriteria.getAql());
        riResult.setAql(riCriteria.getAql());
        riResult.setBusinessUnit(riCriteria.getBusinessUnit());
        riResult.setBlankCritDesc(riCriteria.getBlankCritDesc());
        riResult.setCritCode(riCriteria.getCritCode());
        riResult.setCritCodeOrder(riCriteria.getCritCodeOrder());
        riResult.setCritGroupOrder(riCriteria.getCritGroupOrder());
        riResult.setDefectCode(riCriteria.getDefectCode());
        riResult.setOriginatingBusinessUnit(riCriteria.getBusinessUnit());
        riResult.setCritCode(riCriteria.getCritCode());
        riResult.setCritRev(riCriteria.getCritRev());
        riResult.setCritSn(riCriteria.getCritSn());
        riResult.setFailQty(riCriteria.getFailQty());
        riResult.setIntCritType(riCriteria.getInternalCritType()); 
        riResult.setLoginId(riCriteria.getLoginID());
        riResult.setOperationStatus(riCriteria.getOperationStatus());
        riResult.setOriginatingBusinessUnit(riCriteria.getOriginatingBusinessUnit());
        riResult.setPassQty(riCriteria.getPassQty());
        riResult.setPlanCode(riCriteria.getPlanCode());
        riResult.setPercentQty(riCriteria.getPercentQty());
        riCriteria.setResultAttachmentGrp(riCriteria.getResultAttachmentGrp() == null ? 0L : riCriteria.getResultAttachmentGrp());
        riResult.setResultAttachmentGrp(riCriteria.getResultAttachmentGrp());
        riCriteria.setResultMtsn(riCriteria.getResultMtsn() == null ? 0L : riCriteria.getResultMtsn());
        riResult.setResultMtsn(riCriteria.getResultMtsn());
        riResult.setRevision(riCriteria.getRevision());
        riResult.setRevisionDate(riCriteria.getRevisionDate());
        riResult.setSampleSize(new BigDecimal(riCriteria.getSampleSize()));
        riResult.setSkillLevel(riCriteria.getSkillLevel());
        riResult.setCritType(riCriteria.getCritType());//TODO need to updateRelation temorary
        return riResult;
    }

//     public <T> T getPwadmin(List securityGroupList, String businessUnit, Class<T> classType) throws Exception{
//        Session session = sessionFactory.getCurrentSession();
//        Criteria cr = session.createCriteria(classType);
//        cr.add(Restrictions.in("securityGroup", securityGroupList));
//        cr.add(Restrictions.eq("businessUnit", businessUnit));
//        List<T> pwAdminObjList = (List<T>) cr.list();
//        T consolidatedAdmin = PropertyHelper.consolidateSecurityProperties(pwAdminObjList, classType);
//        return consolidatedAdmin;        
//    }
}
