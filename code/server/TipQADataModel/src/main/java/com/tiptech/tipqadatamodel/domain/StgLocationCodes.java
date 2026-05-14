// LINT_TAG F224CC045F50412C6F39539FE01A2D0DB02F5F76A6BCAE02964E8EFD92C6764

package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


@Entity
@Table(name = "STG_LOCATION_CODES")
public class StgLocationCodes extends StgMasterBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "LOCATION_CODES_ID")
    private long locationCodesId;
    @Column(name = "LOCATION_CODE", nullable = false, length = 60)
    private String locationCode;
    @Column(name = "LOCATION_CODE_DESC", length = 120)
    private String locationCodeDesc;
    @Column(name = "LOCATION_ID")
    private long locationId;
    @Column(name = "APPLIES_TO_RI", nullable = false, length = 1)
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