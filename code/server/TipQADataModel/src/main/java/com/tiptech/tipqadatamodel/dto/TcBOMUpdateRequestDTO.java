// LINT_TAG 9C92EED4BBDC63F8FC6E57C3E2379049769B27637833E7690336D7233C338CA3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SnBomLower;
import com.tiptech.tipqadatamodel.domain.SnBomUpper;
import java.util.List;

/**
 *
 * @author rs
 */
public class TcBOMUpdateRequestDTO extends BaseRequestDTO{
    private boolean isNew;
    private boolean modKeyData;
    private boolean updateTraceableConfig;
    private Long copyUlsn;
    private boolean ulMemoTextEdited;
    private String ulMemoText;
    private SnBomUpper upper;
    private SnBomUpper orignalRecord;
    private List<SnBomLower> lowerList;
    private String itemConfigRequired;
    private boolean rStatusToggle;
    private boolean isFromWo;

    public boolean isrStatusToggle() {
        return rStatusToggle;
    }

    public void setrStatusToggle(boolean rStatusToggle) {
        this.rStatusToggle = rStatusToggle;
    }

    public String getItemConfigRequired() {
        return itemConfigRequired;
    }

    public void setItemConfigRequired(String itemConfigRequired) {
        this.itemConfigRequired = itemConfigRequired;
    }

    public boolean isUpdateTraceableConfig() {
        return updateTraceableConfig;
    }

    public void setUpdateTraceableConfig(boolean updateTraceableConfig) {
        this.updateTraceableConfig = updateTraceableConfig;
    }

    public boolean isUlMemoTextEdited() {
        return ulMemoTextEdited;
    }

    public void setUlMemoTextEdited(boolean ulMemoTextEdited) {
        this.ulMemoTextEdited = ulMemoTextEdited;
    }

    public String getUlMemoText() {
        return ulMemoText;
    }

    public void setUlMemoText(String ulMemoText) {
        this.ulMemoText = ulMemoText;
    }

    public boolean isModKeyData() {
        return modKeyData;
    }

    public void setModKeyData(boolean modKeyData) {
        this.modKeyData = modKeyData;
    }

    public List<SnBomLower> getLowerList() {
        return lowerList;
    }

    public void setLowerList(List<SnBomLower> lowerList) {
        this.lowerList = lowerList;
    }

    public Long getCopyUlsn() {
        return copyUlsn;
    }

    public void setCopyUlsn(Long copyUlsn) {
        this.copyUlsn = copyUlsn;
    }

    public SnBomUpper getUpper() {
        return upper;
    }

    public void setUpper(SnBomUpper upper) {
        this.upper = upper;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public SnBomUpper getOrignalRecord() {
        return orignalRecord;
    }

    public void setOrignalRecord(SnBomUpper orignalRecord) {
        this.orignalRecord = orignalRecord;
    }

    public boolean isFromWo() {
        return isFromWo;
    }

    public void setFromWo(boolean fromWo) {
        isFromWo = fromWo;
    }
}
