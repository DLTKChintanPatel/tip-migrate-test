// LINT_TAG 83A606B2EF684BF1B2C1FF735D73F860A9E6F31329D188D1D75246B5072FA624
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;
import java.util.List;

/**
 *
 * @author Anand
 */
public class NCDailyActivityLogRequestDTO {
    private String businessUnit;
    private List<String> selectedNcType;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateFrom;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateTo;
    private String ncLocation;
    private String ncPn;
    private String ncProgramcode;
    private String ncFactoryCode;
    private String ncProject;
    private String ncContract;
    private String ncWhoResp;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public List<String> getSelectedNcType() {
        return selectedNcType;
    }

    public void setSelectedNcType(List<String> selectedNcType) {
        this.selectedNcType = selectedNcType;
    }

    public Date getDateFrom() {
        return dateFrom;
    }

    public void setDateFrom(Date dateFrom) {
        this.dateFrom = dateFrom;
    }

    public Date getDateTo() {
        return dateTo;
    }

    public void setDateTo(Date dateTo) {
        this.dateTo = dateTo;
    }

    public String getNcLocation() {
        return ncLocation;
    }

    public void setNcLocation(String ncLocation) {
        this.ncLocation = ncLocation;
    }

    public String getNcPn() {
        return ncPn;
    }

    public void setNcPn(String ncPn) {
        this.ncPn = ncPn;
    }

    public String getNcProgramcode() {
        return ncProgramcode;
    }

    public void setNcProgramcode(String ncProgramcode) {
        this.ncProgramcode = ncProgramcode;
    }

    public String getNcFactoryCode() {
        return ncFactoryCode;
    }

    public void setNcFactoryCode(String ncFactoryCode) {
        this.ncFactoryCode = ncFactoryCode;
    }

    public String getNcProject() {
        return ncProject;
    }

    public void setNcProject(String ncProject) {
        this.ncProject = ncProject;
    }

    public String getNcContract() {
        return ncContract;
    }

    public void setNcContract(String ncContract) {
        this.ncContract = ncContract;
    }

    public String getNcWhoResp() {
        return ncWhoResp;
    }

    public void setNcWhoResp(String ncWhoResp) {
        this.ncWhoResp = ncWhoResp;
    }

}
