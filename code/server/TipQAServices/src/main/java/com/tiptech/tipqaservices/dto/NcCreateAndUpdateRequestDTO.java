/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class NcCreateAndUpdateRequestDTO extends NcBaseDTO{
    private boolean isNcCreating;
    private boolean isNcUpdating;
    private boolean isNcDeleting;
    
    private String ncSupplier;
    private String ncType;
    private Long ncTypeRev;
    private String ncSummary;
    private String ncRecNum;
    private String ncPo;
    private Long ncLn;
    private String ncSupPn;
    private String mfgPartNumber;
    private String ncPn;
    private String ncPnRev;
    private String ncCommodity;
    private BigDecimal ncLotQty;
    private BigDecimal ncQtyInsp;
    private BigDecimal ncQtyNc;
    private String ncInspector;
    private String ncDrawNum;
    private Date ncDateCreat;
    private String ncDrawRev;

    public boolean isIsNcCreating() {
        return isNcCreating;
    }

    public void setIsNcCreating(boolean isNcCreating) {
        this.isNcCreating = isNcCreating;
    }

    public boolean isIsNcUpdating() {
        return isNcUpdating;
    }

    public void setIsNcUpdating(boolean isNcUpdating) {
        this.isNcUpdating = isNcUpdating;
    }

    public boolean isIsNcDeleting() {
        return isNcDeleting;
    }

    public void setIsNcDeleting(boolean isNcDeleting) {
        this.isNcDeleting = isNcDeleting;
    }

    public String getNcSupplier() {
        return ncSupplier;
    }

    public void setNcSupplier(String ncSupplier) {
        this.ncSupplier = ncSupplier;
    }

    public String getNcType() {
        return ncType;
    }

    public void setNcType(String ncType) {
        this.ncType = ncType;
    }

    
    public Long getNcTypeRev() {
        return ncTypeRev;
    }

    public void setNcTypeRev(Long ncTypeRev) {
        this.ncTypeRev = ncTypeRev;
    }

    public String getNcSummary() {
        return ncSummary;
    }

    public void setNcSummary(String ncSummary) {
        this.ncSummary = ncSummary;
    }

    public String getNcRecNum() {
        return ncRecNum;
    }

    public void setNcRecNum(String ncRecNum) {
        this.ncRecNum = ncRecNum;
    }

    public String getNcPo() {
        return ncPo;
    }

    public void setNcPo(String ncPo) {
        this.ncPo = ncPo;
    }

    public Long getNcLn() {
        return ncLn;
    }

    public void setNcLn(Long ncLn) {
        this.ncLn = ncLn;
    }

    public String getNcSupPn() {
        return ncSupPn;
    }

    public void setNcSupPn(String ncSupPn) {
        this.ncSupPn = ncSupPn;
    }

    public String getMfgPartNumber() {
        return mfgPartNumber;
    }

    public void setMfgPartNumber(String mfgPartNumber) {
        this.mfgPartNumber = mfgPartNumber;
    }

    public String getNcPn() {
        return ncPn;
    }

    public void setNcPn(String ncPn) {
        this.ncPn = ncPn;
    }

    public String getNcPnRev() {
        return ncPnRev;
    }

    public void setNcPnRev(String ncPnRev) {
        this.ncPnRev = ncPnRev;
    }

    public String getNcCommodity() {
        return ncCommodity;
    }

    public void setNcCommodity(String ncCommodity) {
        this.ncCommodity = ncCommodity;
    }

    public BigDecimal getNcLotQty() {
        return ncLotQty;
    }

    public void setNcLotQty(BigDecimal ncLotQty) {
        this.ncLotQty = ncLotQty;
    }

    public BigDecimal getNcQtyInsp() {
        return ncQtyInsp;
    }

    public void setNcQtyInsp(BigDecimal ncQtyInsp) {
        this.ncQtyInsp = ncQtyInsp;
    }

    public BigDecimal getNcQtyNc() {
        return ncQtyNc;
    }

    public void setNcQtyNc(BigDecimal ncQtyNc) {
        this.ncQtyNc = ncQtyNc;
    }

    public String getNcInspector() {
        return ncInspector;
    }

    public void setNcInspector(String ncInspector) {
        this.ncInspector = ncInspector;
    }

    public String getNcDrawNum() {
        return ncDrawNum;
    }

    public void setNcDrawNum(String ncDrawNum) {
        this.ncDrawNum = ncDrawNum;
    }

    public Date getNcDateCreat() {
        return ncDateCreat;
    }

    public void setNcDateCreat(Date ncDateCreat) {
        this.ncDateCreat = ncDateCreat;
    }

    public String getNcDrawRev() {
        return ncDrawRev;
    }

    public void setNcDrawRev(String ncDrawRev) {
        this.ncDrawRev = ncDrawRev;
    }
    
    
}
