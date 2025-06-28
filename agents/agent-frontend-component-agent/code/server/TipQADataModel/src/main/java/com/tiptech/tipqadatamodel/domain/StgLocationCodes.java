// LINT_TAG F224CC045F50412C6F39539FE01A2D0DB02F5F76A6BCAE02964E8EFD92C6764

package com.tiptech.tipqadatamodel.domain;


public class StgLocationCodes extends StgMasterBase {
    private long locationCodesId;
    private String locationCode;
    private String locationCodeDesc;
    private long locationId;
    private String appliesToRi;

    public long getLocationCodesId() {
      return locationCodesId;
    }

    public void setLocationCodesId(long locationCodesId) {
      this.locationCodesId = locationCodesId;
    }

    public String getLocationCode() {
      return locationCode;
    }

    public void setLocationCode(String locationCode) {
      this.locationCode = locationCode;
    }

    public String getLocationCodeDesc() {
      return locationCodeDesc;
    }

    public void setLocationCodeDesc(String locationCodeDesc) {
      this.locationCodeDesc = locationCodeDesc;
    }

    public Long getLocationId() {
      return locationId;
    }

    public void setLocationId(Long locationId) {
      this.locationId = locationId;
    }

    public String getAppliesToRi() {
      return appliesToRi;
    }

    public void setAppliesToRi(String appliesToRi) {
      this.appliesToRi = appliesToRi;
    }

    @Override
    public String toString() {
        return "StgLocationCodes{" +
                "locationCodesId=" + locationCodesId +
                ", locationCode='" + locationCode + '\'' +
                ", locationCodeDesc='" + locationCodeDesc + '\'' +
                ", locationId=" + locationId +
                ", appliesToRi='" + appliesToRi + '\'' +
                '}';
    }
}
