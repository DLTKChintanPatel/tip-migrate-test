// LINT_TAG B7AEC88E4845C23F830D3A4F07DA8814514D5D562DD623AA38ACF775DA9BBB14
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AcExportLicenseDetail;
import java.math.BigDecimal;
import java.util.Date;
import static java.util.Objects.isNull;


public class AcExportLicenseDetailDTO extends AcExportLicenseDetail{
    
    private String partDesc;
    private String partType;
    private String firstname;
    private String lastname;
    private String countryName;

    public AcExportLicenseDetailDTO() {
    }

    public AcExportLicenseDetailDTO(Object[] result) {
        this.setDetailElsn(((BigDecimal) result[0]).longValue());
        this.setElsn(((BigDecimal) result[1]).longValue());
        this.setRevision(((BigDecimal) result[2]).longValue());
        this.setRecordType((String) result[3]);
        this.setPartNumber((String) result[4]);
        this.setPartType((String) result[5]);
        this.setLoginid((String) result[6]);
        this.setPermission((String) result[7]);
        this.setCountryCode((String) result[8]);
        this.setBusinessUnit((String) result[9]);
        this.setDateModified((Date) result[10]);
        this.setWhoModified((String) result[11]);
        this.setAcExportLicenseDetailPk( !isNull(result[12]) ? ((BigDecimal) result[12]).longValue(): 0);
        this.setPartDesc((String) result[13]);
        this.setCountryName((String) result[14]);
        this.setFirstname((String) result[15]);
        this.setLastname((String) result[16]);
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public String getPartType() {
        return partType;
    }

    public void setPartType(String partType) {
        this.partType = partType;
    }

    public String getFirstname() {
        return firstname;
    }

    public void setFirstname(String firstname) {
        this.firstname = firstname;
    }

    public String getLastname() {
        return lastname;
    }

    public void setLastname(String lastname) {
        this.lastname = lastname;
    }

    public String getCountryName() {
        return countryName;
    }

    public void setCountryName(String countryName) {
        this.countryName = countryName;
    }
    
}
