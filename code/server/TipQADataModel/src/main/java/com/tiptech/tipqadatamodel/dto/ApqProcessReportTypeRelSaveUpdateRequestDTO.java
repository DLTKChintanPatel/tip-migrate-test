// LINT_TAG E4FE2BD008EC3EC979CAA646D017F9D5A6C784A3F61C9F60F647DEEFF4C1F2F6
package com.tiptech.tipqadatamodel.dto;


import com.tiptech.tipqadatamodel.domain.ApqTypeRptTypeRel;

public class ApqProcessReportTypeRelSaveUpdateRequestDTO extends BaseRequestDTO {
    private String type;
    private ApqTypeRptTypeRel apqTypeReportTypeRelRecord;
    private String apqRptType;

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public ApqTypeRptTypeRel getApqTypeReportTypeRelRecord() {
        return apqTypeReportTypeRelRecord;
    }

    public void setApqTypeReportTypeRelRecord(ApqTypeRptTypeRel apqTypeReportTypeRelRecord) {
        this.apqTypeReportTypeRelRecord = apqTypeReportTypeRelRecord;
    }

    public String getApqRptType() {
        return apqRptType;
    }

    public void setApqRptType(String apqRptType) {
        this.apqRptType = apqRptType;
    }
}
