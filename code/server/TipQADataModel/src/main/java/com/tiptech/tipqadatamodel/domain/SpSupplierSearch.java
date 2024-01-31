// LINT_TAG 38F099BF03AC962A6C55A94604C7451C9BEAD7EF23F90B094B696658F22AAD0A
    /*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.util.EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE;
import com.tiptech.tipqadatamodel.util.StringHelper;
import static java.util.Objects.isNull;

/**
 *
 * @author mob
 */
public class SpSupplierSearch {
    private SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType;
    private String supplier;
    private String distributionGroup;
    private String partNumber;
    private String commodity;
    private boolean ratingExists;
    private boolean debugMode;

    public SpSupplierSearch(Object[] queryResult, SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType){
        this.calcType = calcType;
        this.supplier = (String)queryResult[0];
        if (!isNull(queryResult[1])) {
            this.distributionGroup = (String)queryResult[1];
        }
        if (!isNull(queryResult[2])) {
            this.partNumber = (String)queryResult[2];
        }
        if (!isNull(queryResult[3])) {
            this.commodity = (String)queryResult[3];
        }
    }
    
    public SUPPLIER_PERFORMANCE_BY_CALC_TYPE getCalcType() {
        return calcType;
    }

    public void setCalcType(SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType) {
        this.calcType = calcType;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getDistributionGroup() {
        return distributionGroup;
    }

    public void setDistributionGroup(String distributionGroup) {
        this.distributionGroup = distributionGroup;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getCommodity() {
        return commodity;
    }

    public void setCommodity(String commodity) {
        this.commodity = commodity;
    }

    public String formatString() {
        StringBuilder sb = new StringBuilder();
        sb.append("Supplier: " + this.supplier);
        switch(this.calcType) {
            case SUPPLIER:
                break;
            case PART_NUMBER:
                sb.append("; Part Number: " + (!StringHelper.isNullorEmpty(this.partNumber) ? this.partNumber : ""));
                break;
            case COMMODITY:
                sb.append("; Commodity: " + (!StringHelper.isNullorEmpty(this.commodity) ? this.commodity : ""));
                break;
            default:
                break;
        }
        return sb.toString();
    }

    @Override
    public String toString() {
        return this.calcType.toString() + this.supplier
                + (!StringHelper.isNullorEmpty(this.partNumber) ? this.partNumber : "")
                + (!StringHelper.isNullorEmpty(this.commodity) ? this.commodity : "");
    }

    public boolean isRatingExists() {
        return ratingExists;
    }

    public void setRatingExists(boolean ratingExists) {
        this.ratingExists = ratingExists;
    }

    public boolean isDebugMode() {
        return debugMode;
    }

    public void setDebugMode(boolean debugMode) {
        this.debugMode = debugMode;
    }

}
