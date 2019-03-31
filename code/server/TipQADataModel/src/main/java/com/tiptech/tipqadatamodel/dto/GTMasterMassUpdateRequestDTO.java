
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GtMaster;
import java.util.Date;
import java.util.List;

/**
 *
 * @author Anand
 */
public class GTMasterMassUpdateRequestDTO {
    private List<GtMaster> selectedGtMasters;
    private boolean owningContractClean;
    private boolean contractAuthDocClean;
    private boolean dateAuthDocClean;
    private boolean customerClean;
    private boolean stockRoomLocationClean;
    private boolean partNumClean;
    private String owningContract;
    private String contractAuthDoc;
    private Date contractAuthDate;
    private String owningOrganization;
    private String location;
    private String partNumber;

    public List<GtMaster> getSelectedGtMasters() {
        return selectedGtMasters;
    }

    public void setSelectedGtMasters(List<GtMaster> selectedGtMasters) {
        this.selectedGtMasters = selectedGtMasters;
    }

    public boolean isOwningContractClean() {
        return owningContractClean;
    }

    public void setOwningContractClean(boolean owningContractClean) {
        this.owningContractClean = owningContractClean;
    }

    public boolean isContractAuthDocClean() {
        return contractAuthDocClean;
    }

    public void setContractAuthDocClean(boolean contractAuthDocClean) {
        this.contractAuthDocClean = contractAuthDocClean;
    }

    public boolean isDateAuthDocClean() {
        return dateAuthDocClean;
    }

    public void setDateAuthDocClean(boolean dateAuthDocClean) {
        this.dateAuthDocClean = dateAuthDocClean;
    }

    public boolean isCustomerClean() {
        return customerClean;
    }

    public void setCustomerClean(boolean customerClean) {
        this.customerClean = customerClean;
    }

    public boolean isStockRoomLocationClean() {
        return stockRoomLocationClean;
    }

    public void setStockRoomLocationClean(boolean stockRoomLocationClean) {
        this.stockRoomLocationClean = stockRoomLocationClean;
    }

    public boolean isPartNumClean() {
        return partNumClean;
    }

    public void setPartNumClean(boolean partNumClean) {
        this.partNumClean = partNumClean;
    }

    public String getOwningContract() {
        return owningContract;
    }

    public void setOwningContract(String owningContract) {
        this.owningContract = owningContract;
    }

    public String getContractAuthDoc() {
        return contractAuthDoc;
    }

    public void setContractAuthDoc(String contractAuthDoc) {
        this.contractAuthDoc = contractAuthDoc;
    }

    public Date getContractAuthDate() {
        return contractAuthDate;
    }

    public void setContractAuthDate(Date contractAuthDate) {
        this.contractAuthDate = contractAuthDate;
    }

    public String getOwningOrganization() {
        return owningOrganization;
    }

    public void setOwningOrganization(String owningOrganization) {
        this.owningOrganization = owningOrganization;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }
           
}
