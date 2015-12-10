//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.CriteriaDAO;
import com.tiptech.tipqadatamodel.dto.SingleCommonCriteriaLookupDTO;
import com.tiptech.tipqaweb.dto.CommonCriteriaLookupRequestDTO;
import com.tiptech.tipqaweb.dto.CommonCriteriaLookupResponseDTO;
import com.tiptech.tipqaweb.dto.SingleCommonCriteriaLookupRequestDTO;
import com.tiptech.tipqaweb.dto.SingleCommonCriteriaLookupResponseDTO;
import com.tiptech.tipqaweb.util.CalculationHelper;
import java.math.BigDecimal;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class CriteriaService {
    
    @Autowired 
    private CriteriaDAO criteriaDAO;

    public CommonCriteriaLookupResponseDTO lookupCommonCriteria(CommonCriteriaLookupRequestDTO request) throws Exception{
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
        String businessUnit = request.getBusinessUnit();
        String critCode = request.getCritCode();
        //DAO expects null, not empty strings.
        if ("".equals(businessUnit)) businessUnit = null;
        if ("".equals(critCode)) critCode = null;
        SingleCommonCriteriaLookupDTO singleCriteria = criteriaDAO.lookupSingleCommonCriteria(businessUnit, critCode);
        BigDecimal sampleSize = CalculationHelper.calculateSamplingValues(singleCriteria.getPlanCode(), singleCriteria.getPercentQty(), request.getLotQty());
        SingleCommonCriteriaLookupResponseDTO response = new SingleCommonCriteriaLookupResponseDTO(singleCriteria, sampleSize);
        return response;
    } 
}
