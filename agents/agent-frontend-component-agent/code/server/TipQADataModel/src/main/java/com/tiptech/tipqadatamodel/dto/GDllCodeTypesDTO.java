// LINT_TAG 43FAF1E9C937A7FF8D776F3A322604F3C4577B7CBFD7AF88149CB1093597FF47
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author mwi
 */
public class GDllCodeTypesDTO {
    private long dllFormSn;
    private long codeTypeSn;
    private String codeName;
    private long codeLength;
    private long descLength;
    private String businessUnit;
    private long gDllCodeTypesPk;

    public long getDllFormSn() {
        return dllFormSn;
    }

    public void setDllFormSn(long dllFormSn) {
        this.dllFormSn = dllFormSn;
    }

    public long getCodeTypeSn() {
        return codeTypeSn;
    }

    public void setCodeTypeSn(long codeTypeSn) {
        this.codeTypeSn = codeTypeSn;
    }

    public String getCodeName() {
        return codeName;
    }

    public void setCodeName(String codeName) {
        this.codeName = codeName;
    }

    public long getCodeLength() {
        return codeLength;
    }

    public void setCodeLength(long codeLength) {
        this.codeLength = codeLength;
    }

    public long getDescLength() {
        return descLength;
    }

    public void setDescLength(long descLength) {
        this.descLength = descLength;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getgDllCodeTypesPk() {
        return gDllCodeTypesPk;
    }

    public void setgDllCodeTypesPk(long gDllCodeTypesPk) {
        this.gDllCodeTypesPk = gDllCodeTypesPk;
    }
    
}
