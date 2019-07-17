// LINT_TAG CCE4285FBA718CDCF07713DF1545EEF1B5DC473BADFC198462206FE7F582C664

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
}
