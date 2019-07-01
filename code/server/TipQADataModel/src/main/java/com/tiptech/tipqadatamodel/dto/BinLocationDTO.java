// LINT_TAG 40FF7E7A3104F8D97831CFD732FF55C1420D201B3D02885BF48E207171C34C91
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Paul
 */
public class BinLocationDTO {

    private String binLocationCode;
    private String binLocationCodeDesc;
    private String locationCode;

    public BinLocationDTO() {
    }

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }

    public String getBinLocationCode() {
        return binLocationCode;
    }

    public void setBinLocationCode(String binLocationCode) {
        this.binLocationCode = binLocationCode;
    }

    public String getBinLocationCodeDesc() {
        return binLocationCodeDesc;
    }

    public void setBinLocationCodeDesc(String binLocationCodeDesc) {
        this.binLocationCodeDesc = binLocationCodeDesc;
    }

}
