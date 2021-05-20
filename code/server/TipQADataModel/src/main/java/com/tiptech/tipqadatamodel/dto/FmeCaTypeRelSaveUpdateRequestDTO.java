// LINT_TAG C9B099EFC28D9DC96916C49D84843903E60F71E327EFA285AE6EC3B95FD08E39
package com.tiptech.tipqadatamodel.dto;


import com.tiptech.tipqadatamodel.domain.FmeTypeCaTypeRel;

public class FmeCaTypeRelSaveUpdateRequestDTO extends BaseRequestDTO {
    private String type;
    private FmeTypeCaTypeRel fmeTypeCaTypeRelRecord;
    private String caType;

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public FmeTypeCaTypeRel getFmeTypeCaTypeRelRecord() {
        return fmeTypeCaTypeRelRecord;
    }

    public void setFmeTypeCaTypeRelRecord(FmeTypeCaTypeRel fmeTypeCaTypeRelRecord) {
        this.fmeTypeCaTypeRelRecord = fmeTypeCaTypeRelRecord;
    }

    public String getCaType() {
        return caType;
    }

    public void setCaType(String caType) {
        this.caType = caType;
    }
}
