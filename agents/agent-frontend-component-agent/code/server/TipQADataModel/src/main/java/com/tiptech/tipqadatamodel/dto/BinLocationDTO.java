// LINT_TAG AE6D2FAE6ACDD23759B156687CF0F323F10B39DD6970C2A305AC2A4FE3D82525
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
