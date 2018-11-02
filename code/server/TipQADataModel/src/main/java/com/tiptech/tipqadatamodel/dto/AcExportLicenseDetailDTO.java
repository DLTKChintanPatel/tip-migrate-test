// LINT_TAG 5931D7DE3A9B1CEC6959DA6B0B22E07CF8B191A630A6AB251EC995360AE28833
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AcExportLicenseDetail;
import java.math.BigDecimal;
import java.util.Date;


public class AcExportLicenseDetailDTO extends AcExportLicenseDetail{
    
    private String partDescription;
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
        this.setAcExportLicenseDetailPk(((BigDecimal) result[12]).longValue());
        this.setPartDescription((String) result[13]);
        this.setCountryName((String) result[14]);
        this.setFirstname((String) result[15]);
        this.setLastname((String) result[16]);
    }
    
    public String getPartDescription() {
        return partDescription;
    }

    public void setPartDescription(String partDescription) {
        this.partDescription = partDescription;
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
