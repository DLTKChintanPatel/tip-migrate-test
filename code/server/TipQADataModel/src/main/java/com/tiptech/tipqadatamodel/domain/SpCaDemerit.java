// LINT_TAG 6B80D412629903122E44F739B9E14C01436C94811B91516990F0A30F51A6AC6C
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
    private BigDecimal pointModCA = BigDecimal.ZERO;
    private BigDecimal pointModLateAction = BigDecimal.ZERO;
    private BigDecimal pointModLateResponse = BigDecimal.ZERO;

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

    public BigDecimal getPointModCA() {
        return pointModCA;
    }

    public void setPointModCA(BigDecimal pointModCA) {
        this.pointModCA = pointModCA;
    }

    public BigDecimal getPointModLateAction() {
        return pointModLateAction;
    }

    public void setPointModLateAction(BigDecimal pointModLateAction) {
        this.pointModLateAction = pointModLateAction;
    }

    public BigDecimal getPointModLateResponse() {
        return pointModLateResponse;
    }

    public void setPointModLateResponse(BigDecimal pointModLateResponse) {
        this.pointModLateResponse = pointModLateResponse;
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
        this.pointModCA = pointModCA;
        this.pointModLateAction = pointModLateAction;
        this.pointModLateResponse = pointModLateResponse;
        this.result = SpCaDemerit.calculate(this.qtyTotal, this.lateAction, this.taskPlanLateAction, this.lateResponse,
                this.pointModCA, this.pointModLateAction, this.pointModLateResponse);
    }
    
    @Override
    public SpCaDemerit clone() throws CloneNotSupportedException {
        SpCaDemerit clonedObj = (SpCaDemerit) super.clone();
        return clonedObj;
    }
    
}
