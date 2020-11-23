// LINT_TAG 1506B12A4CCA5BE79D2729BEA484D006BD688475387DE0D07AEFFFCBE43877AA
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;

public class SnSpecInstructionsReportDTO extends SnSpecInstructions {
    private String specInstText;

    public String getSpecInstText() {
        return specInstText;
    }

    public void setSpecInstText(String specInstText) {
        this.specInstText = specInstText;
    }
}
