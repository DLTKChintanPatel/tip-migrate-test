// LINT_TAG 4D67EC2ADE6EB75CD57D0D51E96555B244FEA55DF029795B4AE7524CE6E3E959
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
import com.tiptech.tipqadatamodel.domain.SpSupplierSearch;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.domain.SupplierCaTransaction;
import com.tiptech.tipqadatamodel.dto.CaTransactionsByPenaltyType;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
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
    
    public List<SupplierCaTransaction> getSupplierCaRecords(SpSupplierSearch spSupplierSearch, 
            SrSetup srSetup, List<String> childBusinessUnitList, List<String> businessUnitMBUList,
            Date startDateOfMonth, Date endDateOfMonth, EnumTypes.CA_PENALTY_TYPES penaltyType) {
        
        List<SupplierCaTransaction> resultList = null;
            resultList = supplierPerformanceCaDAO.getSupplierCaRecords(
                 spSupplierSearch, srSetup, startDateOfMonth, endDateOfMonth, childBusinessUnitList, businessUnitMBUList, penaltyType);
        
        return resultList;
    }
    
    private void calculateCaResult(SrSetup srSetup, 
            SpCaRate caRating, 
            List<SupplierCaTransaction> resultListCaCreated, 
            List<SupplierCaTransaction> resultListLateResponse, 
            List<SupplierCaTransaction> resultListLateAction, 
            List<SupplierCaTransaction> resultListLateActionInTask) {

        SpCaDemerit demerit = caRating.getDemerit();
        /* Demerit Total Qty = size of caTransactions (List<SupplierCaTransaction>) */
        demerit.setTotalQty(new BigDecimal(resultListCaCreated.stream().count()));
        
                
        /* Late Action-
            Charge 1pt Late Action on each Late Action Due only if:
            1. SR Setup parameter is setup for Late Action Points (ca_late_flw_pnts).
            2. If CA's Followup Date is past Followup Action Due Date */
        if (srSetup.getCaLateFlwPnts().compareTo(BigDecimal.ZERO) > 0) {
            demerit.setLateAction(new BigDecimal(resultListLateAction.stream()
                                .filter(d -> (!isNull(d.getCaFlwDate()) && !isNull(d.getCaFlwActionDue()) 
                                        && DateUtils.truncate(d.getCaFlwDate()).after(DateUtils.truncate(d.getCaFlwActionDue()))))
                                .count()));
            
            if ("T".equals(srSetup.getIncludeLateTasks())) {
                /* Task Planning */
                int tpLateAction = 0;
                for (SupplierCaTransaction caTransaction : resultListLateActionInTask) {
                    List<CalineCaCo> caLines = supplierPerformanceCaDAO.getCALineCaCoWithAssociatedTaskPlan(caTransaction.getCasn());

                    if (!isNull(caLines) && !caLines.isEmpty()) {
                        List<CaTaskPlan> taskPlans = supplierPerformanceCaDAO.getTaskPlans(caLines);
                        if (!isNull(taskPlans) && !taskPlans.isEmpty()) {
                            for (CaTaskPlan taskPlan : taskPlans) {
                                if (!isNull(taskPlan.getDateVerified())) {
                                    if ((!isNull(taskPlan.getDateActionDue()) && DateUtils.truncate(taskPlan.getDateVerified()).after(DateUtils.truncate(taskPlan.getDateActionDue())))//NOPMD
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
            demerit.setLateResponse(new BigDecimal(resultListLateResponse.stream()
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
    
    private CaTransactionsByPenaltyType calculateCaRating(SpSupplierSearch spSupplierSearch,
            SrSetup srSetup, SpRatingResult spSupplierRatingResult,
            List<String> childBusinessUnitList, List<String> businessUnitMBUList,
            Date startDateOfMonth, Date endDateOfMonth) throws Exception {

        CaTransactionsByPenaltyType caTransactions = new CaTransactionsByPenaltyType();
        SpCaRate caRating = spSupplierRatingResult.getCaRate();
        SpCaDemerit caDemerit = caRating.getDemerit();

        List<SupplierCaTransaction> resultListCaCreated = new ArrayList<>();
        if ((!isNull(srSetup.getCaPoints()) && srSetup.getCaPoints().compareTo(BigDecimal.ZERO) > 0)) {
            resultListCaCreated = getSupplierCaRecords(spSupplierSearch, srSetup, childBusinessUnitList, businessUnitMBUList, startDateOfMonth, endDateOfMonth, EnumTypes.CA_PENALTY_TYPES.CA_CREATED);
        }
        List<SupplierCaTransaction> resultListLateResponse = new ArrayList<>();
        if ((!isNull(srSetup.getCaLateFlwPnts()) && srSetup.getCaLateFlwPnts().compareTo(BigDecimal.ZERO) > 0)) {
            resultListLateResponse = getSupplierCaRecords(spSupplierSearch, srSetup, childBusinessUnitList, businessUnitMBUList, startDateOfMonth, endDateOfMonth, EnumTypes.CA_PENALTY_TYPES.LATE_RESPONSE);
        }
        List<SupplierCaTransaction> resultListLateAction = new ArrayList<>();
        if((!isNull(srSetup.getCaLatePoints()) && srSetup.getCaLatePoints().compareTo(BigDecimal.ZERO) > 0)) {
            resultListLateAction = getSupplierCaRecords(spSupplierSearch, srSetup, childBusinessUnitList, businessUnitMBUList, startDateOfMonth, endDateOfMonth, EnumTypes.CA_PENALTY_TYPES.LATE_ACTION); 
        }
        List<SupplierCaTransaction> resultListLateActionInTask = new ArrayList<>();
        if("T".equals(srSetup.getIncludeLateTasks())) {
            resultListLateActionInTask = getSupplierCaRecords(spSupplierSearch, srSetup, childBusinessUnitList, businessUnitMBUList, startDateOfMonth, endDateOfMonth, EnumTypes.CA_PENALTY_TYPES.LATE_ACTION_IN_TASK);
        }
        
        if (!resultListCaCreated.isEmpty() || !resultListLateResponse.isEmpty() || !resultListLateAction.isEmpty() || !resultListLateActionInTask.isEmpty()) {

            calculateCaResult(srSetup, caRating, resultListCaCreated, resultListLateResponse, resultListLateAction, resultListLateActionInTask);
            
            /* Base CA Calc results */
            
            logger.debug("CA_LATE_ACTION: " + caDemerit.getLateAction());
            logger.debug("CA_TASK_PLAN_LATE_ACTION: " + caDemerit.getTaskPlanLateAction());
            logger.debug("CA_LATE_RESPONSE: " + caDemerit.getLateResponse());
            logger.debug("CA_TOTAL: " + caDemerit.getQtyTotal());
            logger.debug("CA_PENALTY: " + caDemerit.getResult());
            logger.debug("CA_RATE: " + caRating.getResult());
        }    
        caTransactions.setCaCreated(resultListCaCreated);
        caTransactions.setLateResponse(resultListLateResponse);
        caTransactions.setLateAction(resultListLateAction);
        caTransactions.setLateActionInTask(resultListLateActionInTask);
        return caTransactions;
    }
    
    public CaTransactionsByPenaltyType executeCaRating(SpSupplierSearch spSupplierSearch,
            SrSetup srSetup, SpRatingResult spSupplierRatingResult,
            List<String> childBusinessUnitList, List<String> businessUnitMBUList,
            Date startDateOfMonth, Date endDateOfMonth) throws Exception {
        
        CaTransactionsByPenaltyType caTransactions = new CaTransactionsByPenaltyType();
        if ((!isNull(srSetup.getCaPoints()) && srSetup.getCaPoints().compareTo(BigDecimal.ZERO) > 0)
                || (!isNull(srSetup.getCaPoints())&& srSetup.getCaLateFlwPnts().compareTo(BigDecimal.ZERO) > 0
                ) || (!isNull(srSetup.getCaPoints()) && srSetup.getCaLatePoints().compareTo(BigDecimal.ZERO) > 0)) {
            caTransactions = calculateCaRating(spSupplierSearch, srSetup, spSupplierRatingResult, 
                childBusinessUnitList, businessUnitMBUList, startDateOfMonth, endDateOfMonth);
        }
        
        return caTransactions;
    }

    public void executeCaSiteRating (SrSetup srSetup, CaTransactionsByPenaltyType allCaTransactions, 
        String supplierSite, SpRatingResult spSiteRatingResult) throws Exception {

        SpCaRate caRating = spSiteRatingResult.getCaRate();
        List<SupplierCaTransaction> caCreated = allCaTransactions.getCaCreated();
        List<SupplierCaTransaction> lateResponse = allCaTransactions.getLateResponse();
        List<SupplierCaTransaction> lateAction = allCaTransactions.getLateAction();
        List<SupplierCaTransaction> lateActionInTask = allCaTransactions.getLateActionInTask();
        //Resuse the caTransactions from the parent and filter for each supplier site
        List<SupplierCaTransaction> caCreatedBySite = caCreated.stream().filter(ca ->
                                    !isNull(ca.getSiteCode()) && ca.getSiteCode().equals(supplierSite))
                                .collect(Collectors.toList());
        List<SupplierCaTransaction> lateResponseBySite = lateResponse.stream().filter(ca ->
                                    !isNull(ca.getSiteCode()) && ca.getSiteCode().equals(supplierSite))
                                .collect(Collectors.toList());
        List<SupplierCaTransaction> lateActionBySite = lateAction.stream().filter(ca ->
                                    !isNull(ca.getSiteCode()) && ca.getSiteCode().equals(supplierSite))
                                .collect(Collectors.toList());
        List<SupplierCaTransaction> lateActionInTaskBySite = lateActionInTask.stream().filter(ca ->
                                    !isNull(ca.getSiteCode()) && ca.getSiteCode().equals(supplierSite))
                                .collect(Collectors.toList());
        if ((caCreatedBySite.size() > 0) || (lateResponseBySite.size() > 0) || (lateActionBySite.size() > 0) || (lateActionInTaskBySite.size() > 0)) {
            calculateCaResult(srSetup, caRating, caCreatedBySite, lateResponseBySite, lateActionBySite, lateActionInTaskBySite);
        }
    }
    
}
