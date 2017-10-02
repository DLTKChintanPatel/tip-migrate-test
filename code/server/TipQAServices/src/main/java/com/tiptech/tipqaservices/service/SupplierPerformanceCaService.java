/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SrSetupDAO;
import com.tiptech.tipqadatamodel.dao.SupplierPerformanceCaDAO;
import com.tiptech.tipqadatamodel.domain.CaTaskPlan;
import com.tiptech.tipqadatamodel.domain.CalineCaCo;
import com.tiptech.tipqadatamodel.domain.SpCaDemerit;
import com.tiptech.tipqadatamodel.domain.SpCaRate;
import com.tiptech.tipqadatamodel.domain.SpRatingResult;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.domain.SupplierCaTransaction;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.math.BigDecimal;
import java.util.Date;
import java.util.List;
import java.util.Objects;
import static java.util.Objects.isNull;
import java.util.stream.Collectors;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author mob
 */
@Service(value = "SupplierPerformanceCaService")
@Scope("singleton")
public class SupplierPerformanceCaService {
    
    final static Logger logger = LogManager.getLogger(SupplierPerformanceCaService.class);
    
    @Autowired
    SrSetupDAO srSetupDao;
    
    @Autowired
    private SupplierPerformanceCaDAO supplierPerformanceCaDAO;
    
    public List<SupplierCaTransaction> getSupplierCaRecords(SupplierPerformanceRequestDTO request, 
            SrSetup srSetup, List<String> childBusinessUnitList, List<String> businessUnitMBUList,
            Date startDateOfMonth, Date endDateOfMonth) {
        
        List<SupplierCaTransaction> resultList = null;
        if ((srSetup.getCaPoints().compareTo(BigDecimal.ZERO) > 0) || (srSetup.getCaLateFlwPnts().compareTo(BigDecimal.ZERO) > 0) || (srSetup.getCaLatePoints().compareTo(BigDecimal.ZERO) > 0)) {
            resultList = supplierPerformanceCaDAO.getSupplierCaRecords(
                 request, srSetup, startDateOfMonth, endDateOfMonth, childBusinessUnitList, businessUnitMBUList);
        }
        return resultList;
    }
    
    private void calculateCaResult(SrSetup srSetup, SpCaRate caRating, 
            List<SupplierCaTransaction> caTransactions) {

        SpCaDemerit demerit = caRating.getDemerit();
        /* Demerit Total Qty = size of caTransactions (List<SupplierCaTransaction>) */
        demerit.setTotalQty(new BigDecimal(caTransactions.stream().count()));
        
                
        /* Late Action-
            Charge 1pt Late Action on each Late Action Due only if:
            1. SR Setup parameter is setup for Late Action Points (ca_late_flw_pnts).
            2. If CA's Followup Date is past Followup Action Due Date */
        if (srSetup.getCaLateFlwPnts().compareTo(BigDecimal.ZERO) > 0) {
            demerit.setLateAction(new BigDecimal(caTransactions.stream()
                                .filter(d -> (!isNull(d.getCaFlwDate()) && !isNull(d.getCaFlwActionDue()) 
                                        && DateUtils.truncate(d.getCaFlwDate()).after(DateUtils.truncate(d.getCaFlwActionDue()))))
                                .count()));
            
            if ("T".equals(srSetup.getIncludeLateTasks())) {
                /* Task Planning */
                int tpLateAction = 0;
                for (SupplierCaTransaction caTransaction : caTransactions) {
                    List<CalineCaCo> caLines = supplierPerformanceCaDAO.getCALineCaCoWithAssociatedTaskPlan(caTransaction.getCasn());

                    if (!isNull(caLines) && !caLines.isEmpty()) {
                        List<CaTaskPlan> taskPlans = supplierPerformanceCaDAO.getTaskPlans(caLines);
                        if (!isNull(taskPlans) && !taskPlans.isEmpty()) {
                            for (CaTaskPlan taskPlan : taskPlans) {
                                if (!isNull(taskPlan.getDateVerified())) {
                                    if ((!isNull(taskPlan.getDateActionDue()) && DateUtils.truncate(taskPlan.getDateVerified()).after(DateUtils.truncate(taskPlan.getDateActionDue())))
                                            || (!isNull(taskPlan.getDateExtended()) && DateUtils.truncate(taskPlan.getDateVerified()).after(DateUtils.truncate(taskPlan.getDateExtended())))) { 
                                        tpLateAction++;
                                    }
                                }
                            }
                        }
                    }
                }
                logger.debug("TaskPlanLateAction: " + tpLateAction);
                demerit.setTaskPlanLateAction(new BigDecimal(tpLateAction));
            }
        }
        
        /* Late Response-
            Charge 1pt Late Response on each Late Action Due only if:
            1. SR Setup parameter is setup for Late Response Points (ca_late_points).
            2. If CA's Followup Date is past Followup Action Due Date */
        
        /* Demerit Total Qty = size of caTransactions with isLateResponse = true (List<SupplierCaTransaction>) */
        if (srSetup.getCaLatePoints().compareTo(BigDecimal.ZERO) > 0) {
            demerit.setLateResponse(new BigDecimal(caTransactions.stream()
                    .filter(lr -> lr.isLateResponse())
                    .count()));
        }
                
        if ((demerit.getQtyTotal().compareTo(BigDecimal.ZERO) > 0)
                || (demerit.getLateAction().compareTo(BigDecimal.ZERO) > 0)
                || (demerit.getTaskPlanLateAction().compareTo(BigDecimal.ZERO) > 0)
                || (demerit.getLateResponse().compareTo(BigDecimal.ZERO) > 0)) {
            demerit.calculate(srSetup.getCaPoints(), srSetup.getCaLateFlwPnts(), srSetup.getCaLatePoints());
            caRating.setMonthsFound(1);
            caRating.calculate();
        }
    }
    
    private List<SupplierCaTransaction> calculateCaRating(EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType,
            SupplierPerformanceRequestDTO request, SrSetup srSetup, SpRatingResult spSupplierRatingResult,
            List<String> childBusinessUnitList, List<String> businessUnitMBUList,
            Date startDateOfMonth, Date endDateOfMonth) throws Exception {

        SpCaRate caRating = spSupplierRatingResult.getCaRate();
        SpCaDemerit caDemerit = caRating.getDemerit();

                    
        List<SupplierCaTransaction> resultList = getSupplierCaRecords(request, 
                srSetup, childBusinessUnitList, businessUnitMBUList, startDateOfMonth, endDateOfMonth);
        
        if (!Objects.isNull(resultList) && !resultList.isEmpty()) {

            calculateCaResult(srSetup, caRating, resultList);
            
            /* Base CA Calc results */
            
            logger.debug("CA_LATE_ACTION: " + caDemerit.getLateAction());
            logger.debug("CA_TASK_PLAN_LATE_ACTION: " + caDemerit.getTaskPlanLateAction());
            logger.debug("CA_LATE_RESPONSE: " + caDemerit.getLateResponse());
            logger.debug("CA_TOTAL: " + caDemerit.getQtyTotal());
            logger.debug("CA_PENALTY: " + caDemerit.getResult());
            logger.debug("CA_RATE: " + caRating.getResult());
        }    
            
        return resultList;
    }
    
    public List<SupplierCaTransaction> executeCaRating(EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType,
            SupplierPerformanceRequestDTO request, SrSetup srSetup, SpRatingResult spSupplierRatingResult,
            List<String> childBusinessUnitList, List<String> businessUnitMBUList,
            Date startDateOfMonth, Date endDateOfMonth) throws Exception {
        
        List<SupplierCaTransaction> caTransactions = null;
        if ((srSetup.getCaPoints().compareTo(BigDecimal.ZERO) > 0)
                || (srSetup.getCaLateFlwPnts().compareTo(BigDecimal.ZERO) > 0
                ) || (srSetup.getCaLatePoints().compareTo(BigDecimal.ZERO) > 0)) {
            caTransactions = calculateCaRating(calcType, request, srSetup, spSupplierRatingResult, 
                childBusinessUnitList, businessUnitMBUList, startDateOfMonth, endDateOfMonth);
        }
        
        return caTransactions;
    }

    public void executeCaSiteRating (EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType,
            SupplierPerformanceRequestDTO request, SrSetup srSetup, List<SupplierCaTransaction> caTransactions, 
            String supplierSite, SpRatingResult spSiteRatingResult) throws Exception {
        
            SpCaRate caRating = spSiteRatingResult.getCaRate();
            //Resuse the caTransactions from the parent and filter for each supplier site
            List<SupplierCaTransaction> caSiteTransactions = caTransactions.stream().filter(ca ->
                                        !isNull(ca.getSiteCode()) && ca.getSiteCode().equals(supplierSite))
                                    .collect(Collectors.toList());
            if ((!isNull(caSiteTransactions)) && (caSiteTransactions.size() > 0)) {
                calculateCaResult(srSetup, caRating, caSiteTransactions);

            }
    }
    
}
