// LINT_TAG 5269F61EC7901BB9CC4358AE2A9554C735D65773BC9C1FE39DAFA654C62FCB42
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
    private List<SnBomLower> lowerList;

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
}
