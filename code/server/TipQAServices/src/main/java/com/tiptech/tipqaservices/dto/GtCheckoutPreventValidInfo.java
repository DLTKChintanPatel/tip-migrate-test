// LINT_TAG 2F658D74DF0EF9F885E1718FA1A9501211BEA273F0BCABDAA270740241842D0D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Dhaivat
 */
public class GtCheckoutPreventValidInfo {
    private String failureType; // could be M or P
    private String failureInfo;
    private String toolNum;
    private String toolDesc;
    private String assetStatus;
    private String assetStatusDesc;
    private String skillLevel;
    private String subToolNum;
    private String subToolNumDesc;
    private String subToolStatus;

    public String getFailureType() {
        return failureType;
    }

    public void setFailureType(String failureType) {
        this.failureType = failureType;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getToolDesc() {
        return toolDesc;
    }

    public void setToolDesc(String toolDesc) {
        this.toolDesc = toolDesc;
    }

    public String getAssetStatus() {
        return assetStatus;
    }

    public void setAssetStatus(String assetStatus) {
        this.assetStatus = assetStatus;
    }

    public String getAssetStatusDesc() {
        return assetStatusDesc;
    }

    public void setAssetStatusDesc(String assetStatusDesc) {
        this.assetStatusDesc = assetStatusDesc;
    }

    public String getFailureInfo() {
        return failureInfo;
    }

    public void setFailureInfo(String failureInfo) {
        this.failureInfo = failureInfo;
    }

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public String getSubToolNum() {
        return subToolNum;
    }

    public void setSubToolNum(String subToolNum) {
        this.subToolNum = subToolNum;
    }

    public String getSubToolNumDesc() {
        return subToolNumDesc;
    }

    public void setSubToolNumDesc(String subToolNumDesc) {
        this.subToolNumDesc = subToolNumDesc;
    }

    public String getSubToolStatus() {
        return subToolStatus;
    }

    public void setSubToolStatus(String subToolStatus) {
        this.subToolStatus = subToolStatus;
    }
    
    
}
