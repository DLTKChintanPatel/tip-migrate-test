// LINT_TAG E0DAAF133E1423897E42C5907CDD90E4002D3764C3FD15A95A0177E4BA3A0933
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;
import static java.util.Objects.isNull;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 *
 * @author mob
 */
//Supplier Performance: CaRate/Demerit
public class SpCaDemerit implements Cloneable{
   
    final static Logger logger = LogManager.getLogger(SpCaDemerit.class);
    
    private BigDecimal qtyTotal = BigDecimal.ZERO;
    private BigDecimal lateAction = BigDecimal.ZERO;
    private BigDecimal taskPlanLateAction = BigDecimal.ZERO;
    private BigDecimal lateResponse = BigDecimal.ZERO;
    private BigDecimal result = BigDecimal.ZERO;

    public BigDecimal getQtyTotal() {
        return qtyTotal;
    }

    public void setTotalQty(BigDecimal qtyTotal) {
        this.qtyTotal = qtyTotal;
    }

    public BigDecimal getLateAction() {
        return lateAction;
    }

    public void setLateAction(BigDecimal lateAction) {
        this.lateAction = lateAction;
    }

    public BigDecimal getLateResponse() {
        return lateResponse;
    }

    public BigDecimal getTaskPlanLateAction() {
        return taskPlanLateAction;
    }

    public void setTaskPlanLateAction(BigDecimal taskPlanLateAction) {
        this.taskPlanLateAction = taskPlanLateAction;
    }

    public void setLateResponse(BigDecimal lateResponse) {
        this.lateResponse = lateResponse;
    }

    public BigDecimal getResult() {
        return result;
    }

    public void setResult(BigDecimal result) {
        this.result = result;
    }
    
    /* formula: result = (qtyTotal * pointModCA) 
        + (lateAction * pointModLateAction) 
        + (taskPlanLateAction * pointModLateAction) 
        + (lateResponse * pointModLateResponse)) */
    public static BigDecimal calculate(BigDecimal qtyTotal, BigDecimal lateAction, BigDecimal taskPlanLateAction, BigDecimal lateResponse,
            BigDecimal pointModCA, BigDecimal pointModLateAction, BigDecimal pointModLateResponse) {
        
        BigDecimal res = BigDecimal.ZERO;
        try {
            if (!isNull(qtyTotal) && !isNull(pointModCA)) {
                res = qtyTotal.multiply(pointModCA);
            }
            if (!isNull(pointModLateAction)) {
                if (!isNull(lateAction)) {
                    res = res.add(lateAction.multiply(pointModLateAction));
                }
                if (!isNull(taskPlanLateAction)) {
                    res = res.add(taskPlanLateAction.multiply(pointModLateAction));
                }
            }
            if (!isNull(lateResponse) && !isNull(pointModLateResponse)) {
                res = res.add(lateResponse.multiply(pointModLateResponse));
            }
            res = res.setScale(2, BigDecimal.ROUND_HALF_UP);
        }
        catch (ArithmeticException e) {
            logger.error("Error on calculating Supplier Performance CA Demerit Calculation");
        }
        return res;
    }

    public void calculate(BigDecimal pointModCA, BigDecimal pointModLateAction, BigDecimal pointModLateResponse) {
        this.result = SpCaDemerit.calculate(this.qtyTotal, this.lateAction, this.taskPlanLateAction, this.lateResponse,
                pointModCA, pointModLateAction, pointModLateResponse);
    }
    
    @Override
    public SpCaDemerit clone() throws CloneNotSupportedException {
        SpCaDemerit clonedObj = (SpCaDemerit) super.clone();
        return clonedObj;
    }
    
}
