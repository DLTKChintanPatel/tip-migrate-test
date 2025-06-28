// LINT_TAG 1085BE12E91740F5772FECA79E1EAEE6AF2E3708FA17B696908BBCB69A268DD8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.Map;

/**
 *
 * @author lgh
 */
public class NcTypeRequestDTO extends BaseDTO {

    private String typeCode;
    private String defectLocation;
    private Long typeRev;
    private String businessUnit;
    private String loginId;
    private Long ncQty;
    private Map allowDenyMap;
    private String useDefToTypRel;
    private String useDefectLocRel;
    private String modLinkFrom;
    private String typeSrClass;

    public String getTypeCode() {
        return typeCode;
    }

    public void setTypeCode(String typeCode) {
        this.typeCode = typeCode;
    }

    public Long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(Long typeRev) {
        this.typeRev = typeRev;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public Long getNcQty() {
        return ncQty;
    }

    public void setNcQty(Long ncQty) {
        this.ncQty = ncQty;
    }

    public Map getAllowDenyMap() {
        return allowDenyMap;
    }

    public void setAllowDenyMap(Map allowDenyMap) {
        this.allowDenyMap = allowDenyMap;
    }

    public String getUseDefToTypRel() {
        return useDefToTypRel;
    }

    public void setUseDefToTypRel(String useDefToTypRel) {
        this.useDefToTypRel = useDefToTypRel;
    }

    public String getUseDefectLocRel() {
        return useDefectLocRel;
    }

    public void setUseDefectLocRel(String useDefectLocRel) {
        this.useDefectLocRel = useDefectLocRel;
    }

    public String getDefectLocation() {
        return defectLocation;
    }

    public void setDefectLocation(String defectLocation) {
        this.defectLocation = defectLocation;
    }

    public String getModLinkFrom() {
        return modLinkFrom;
    }

    public void setModLinkFrom(String modLinkFrom) {
        this.modLinkFrom = modLinkFrom;
    }

    public String getTypeSrClass() {
        return typeSrClass;
    }

    public void setTypeSrClass(String typeSrClass) {
        this.typeSrClass = typeSrClass;
    }
    
    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    @Override
    public String toString() {
        return "NcTypeRequestDTO{" + "typeCode=" + typeCode + ", defectLocation=" + defectLocation + ", typeRev=" + typeRev + ", businessUnit=" + businessUnit + ", loginId=" + loginId + ", ncQty=" + ncQty + ", allowDenyMap=" + allowDenyMap + ", useDefToTypRel=" + useDefToTypRel + ", useDefectLocRel=" + useDefectLocRel + ", modLinkFrom=" + modLinkFrom + ", typeSrClass=" + typeSrClass + '}';
    }


}
