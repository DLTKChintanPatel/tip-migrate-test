//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CriteriaDAO;
import com.tiptech.tipqadatamodel.dto.SingleCommonCriteriaLookupDTO;
import com.tiptech.tipqaservices.dto.CommonCriteriaLookupRequestDTO;
import com.tiptech.tipqaservices.dto.CommonCriteriaLookupResponseDTO;
import com.tiptech.tipqaservices.dto.SingleCommonCriteriaLookupRequestDTO;
import com.tiptech.tipqaservices.dto.SingleCommonCriteriaLookupResponseDTO;
import com.tiptech.tipqaservices.util.CalculationHelper;
import com.tiptech.tipqaservices.util.DebugUtility;
import java.math.BigDecimal;
import static java.util.Objects.isNull;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "CriteriaService")
@Scope("singleton")
public class CriteriaService {
    
    @Autowired 
    private CriteriaDAO criteriaDAO;

    public CommonCriteriaLookupResponseDTO lookupCommonCriteria(CommonCriteriaLookupRequestDTO request) throws Exception{
        if (isNull(request)){
            throw new IllegalArgumentException(DebugUtility.objToString(request, CommonCriteriaLookupRequestDTO.class));
        }
        String businessUnit = request.getBusinessUnit();
        String masterBusinessUnit = request.getMasterBusinessUnit();
        //DAO expects null, not empty strings.
        if ("".equals(businessUnit)) businessUnit = null;
        if ("".equals(masterBusinessUnit)) masterBusinessUnit = null;
        CommonCriteriaLookupResponseDTO response = new CommonCriteriaLookupResponseDTO();
        response.setCommonCriteriaList(criteriaDAO.lookupCommonCriteria(businessUnit, masterBusinessUnit));
        return response;
    }
    
    public SingleCommonCriteriaLookupResponseDTO lookupSingleCommonCriteria(SingleCommonCriteriaLookupRequestDTO request) throws Exception{
        if (isNull(request)) {
            throw new IllegalArgumentException(DebugUtility.objToString(request, SingleCommonCriteriaLookupRequestDTO.class));
        }
        String businessUnit = request.getBusinessUnit();
        String critCode = request.getCritCode();
        //DAO expects null, not empty strings.
        if ("".equals(businessUnit)) businessUnit = null;
        if ("".equals(critCode)) critCode = null;
        SingleCommonCriteriaLookupDTO singleCriteria = criteriaDAO.lookupSingleCommonCriteria(businessUnit, critCode, request.getCritRev());
        BigDecimal sampleSize = CalculationHelper.calculateSamplingValues(singleCriteria.getPlanCode(), singleCriteria.getPercentQty(), request.getLotQty());
        SingleCommonCriteriaLookupResponseDTO response = new SingleCommonCriteriaLookupResponseDTO(singleCriteria, sampleSize);
        return response;
    } 
}
