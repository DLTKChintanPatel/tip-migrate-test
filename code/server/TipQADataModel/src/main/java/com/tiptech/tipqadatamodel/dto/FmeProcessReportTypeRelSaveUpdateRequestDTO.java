// LINT_TAG 8826BF42A5F515AB7D41A97AEE57012CB61C292FB8D8C8FE880295702171BB50
package com.tiptech.tipqadatamodel.dto;


import com.tiptech.tipqadatamodel.domain.FmeTypeRptTypeRel;

public class FmeProcessReportTypeRelSaveUpdateRequestDTO extends BaseRequestDTO {
    private String type;
    private FmeTypeRptTypeRel fmeTypeReportTypeRelRecord;
    private String fmeRptType;

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public FmeTypeRptTypeRel getFmeTypeReportTypeRelRecord() {
        return fmeTypeReportTypeRelRecord;
    }

    public void setFmeTypeReportTypeRelRecord(FmeTypeRptTypeRel fmeTypeReportTypeRelRecord) {
        this.fmeTypeReportTypeRelRecord = fmeTypeReportTypeRelRecord;
    }

    public String getFmeRptType() {
        return fmeRptType;
    }

    public void setFmeRptType(String fmeRptType) {
        this.fmeRptType = fmeRptType;
    }
}
