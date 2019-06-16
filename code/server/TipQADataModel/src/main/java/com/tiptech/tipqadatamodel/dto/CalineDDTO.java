// LINT_TAG B32058565A751D5AE47E3AF81395EF88C8650403210EC71466E9892929D0683B
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CalineD;

/**
 *
 * @author Paul
 */
public class CalineDDTO extends CalineD {

    private Long discrepSourceMtsn;
    private String discrepSourceModule;
    private String discrepSourceBU;

    public CalineDDTO() {
    }

    public Long getDiscrepSourceMtsn() {
        return discrepSourceMtsn;
    }

    public void setDiscrepSourceMtsn(Long discrepSourceMtsn) {
        this.discrepSourceMtsn = discrepSourceMtsn;
    }

    public String getDiscrepSourceModule() {
        return discrepSourceModule;
    }

    public void setDiscrepSourceModule(String discrepSourceModule) {
        this.discrepSourceModule = discrepSourceModule;
    }

    public String getDiscrepSourceBU() {
        return discrepSourceBU;
    }

    public void setDiscrepSourceBU(String discrepSourceBU) {
        this.discrepSourceBU = discrepSourceBU;
    }

}
