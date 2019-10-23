// LINT_TAG 83A606B2EF684BF1B2C1FF735D73F860A9E6F31329D188D1D75246B5072FA624
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author sanjatul
 */
public class NCToCHRelationRequestDTO {
    private String businessUnit;
    private String ncNumber;
    private String ncLocation;
    private boolean showSqlQuery;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getNcNumber() {
        return ncNumber;
    }

    public void setNcNumber(String ncNumber) {
        this.ncNumber = ncNumber;
    }

    public String getNcLocation() {
        return ncLocation;
    }

    public void setNcLocation(String ncLocation) {
        this.ncLocation = ncLocation;
    }

    public boolean isShowSqlQuery() {
        return showSqlQuery;
    }

    public void setShowSqlQuery(boolean showSqlQuery) {
        this.showSqlQuery = showSqlQuery;
    }
}
