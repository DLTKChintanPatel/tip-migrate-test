// LINT_TAG 9E45596C80273AE9EC529CD6D4B26AD8BBFCC172B54203E0BCDFF9343BBDA254
package com.tiptech.tipqaservices.dto;

public class TcApprovePassFailResponseDTO {
    long ulsn;
    boolean passed;

    public TcApprovePassFailResponseDTO(long ulsn, boolean passed) {
        this.ulsn = ulsn;
        this.passed = passed;
    }

    public long getUlsn() {
        return ulsn;
    }

    public void setUlsn(long ulsn) {
        this.ulsn = ulsn;
    }

    public boolean isPassed() {
        return passed;
    }

    public void setPassed(boolean passed) {
        this.passed = passed;
    }
}
