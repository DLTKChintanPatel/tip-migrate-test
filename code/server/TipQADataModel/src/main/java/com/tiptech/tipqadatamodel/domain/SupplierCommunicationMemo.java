/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.domain;

/**
 * author: mwi
 */

public class SupplierCommunicationMemo {
    private boolean updateAddressText;
    private String addressText;
    private boolean updateIntroText;
    private String introText; 
    private boolean updateTrendsText;    
    private String trendsText;
    private boolean updateGoalsText;
    private String goalsText;
    private boolean updateCloseText;
    private String closeText;
    
    public boolean isUpdateAddressText() {
        return updateAddressText;
    }

    public void setUpdateAddressText(boolean updateAddressText) {
        this.updateAddressText = updateAddressText;
    }

    public String getAddressText() {
        return addressText;
    }

    public void setAddressText(String addressText) {
        this.addressText = addressText;
    }

    public boolean isUpdateIntroText() {
        return updateIntroText;
    }

    public void setUpdateIntroText(boolean updateIntroText) {
        this.updateIntroText = updateIntroText;
    }

    public String getIntroText() {
        return introText;
    }

    public void setIntroText(String introText) {
        this.introText = introText;
    }

    public boolean isUpdateTrendsText() {
        return updateTrendsText;
    }

    public void setUpdateTrendsText(boolean updateTrendsText) {
        this.updateTrendsText = updateTrendsText;
    }

    public String getTrendsText() {
        return trendsText;
    }

    public void setTrendsText(String trendsText) {
        this.trendsText = trendsText;
    }

    public boolean isUpdateGoalsText() {
        return updateGoalsText;
    }

    public void setUpdateGoalsText(boolean updateGoalsText) {
        this.updateGoalsText = updateGoalsText;
    }

    public String getGoalsText() {
        return goalsText;
    }

    public void setGoalsText(String goalsText) {
        this.goalsText = goalsText;
    }

    public boolean isUpdateCloseText() {
        return updateCloseText;
    }

    public void setUpdateCloseText(boolean updateCloseText) {
        this.updateCloseText = updateCloseText;
    }

    public String getCloseText() {
        return closeText;
    }

    public void setCloseText(String closeText) {
        this.closeText = closeText;
    }
    
}