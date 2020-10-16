// LINT_TAG 295686835CA895DB9B217471EA176E47D373A3B921759CC342B1BBDB34028823
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiResultCSVGenerateRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtTransactionOutCvsDTO;

public class SaveLabelDataRequestDTO extends BaseRequestDTO {
    private IPInspectResultCSVGenerateRequestDTO ipInspectCSVData;
    private RiResultCSVGenerateRequestDTO riResultCSVData;
    private GtTransactionOutCvsDTO gtTransactionCSVData;
    private GtCalCSVGenerateRequestDTO gtCalCSVData;
    private NcDfctCSVGenerateRequestDTO ncDfctCSVData;

    public IPInspectResultCSVGenerateRequestDTO getIpInspectCSVData() {
        return ipInspectCSVData;
    }

    public void setIpInspectCSVData(IPInspectResultCSVGenerateRequestDTO ipInspectCSVData) {
        this.ipInspectCSVData = ipInspectCSVData;
    }

    public RiResultCSVGenerateRequestDTO getRiResultCSVData() {
        return riResultCSVData;
    }

    public void setRiResultCSVData(RiResultCSVGenerateRequestDTO riResultCSVData) {
        this.riResultCSVData = riResultCSVData;
    }

    public GtTransactionOutCvsDTO getGtTransactionCSVData() {
        return gtTransactionCSVData;
    }

    public void setGtTransactionCSVData(GtTransactionOutCvsDTO gtTransactionCSVData) {
        this.gtTransactionCSVData = gtTransactionCSVData;
    }

    public GtCalCSVGenerateRequestDTO getGtCalCSVData() {
        return gtCalCSVData;
    }

    public void setGtCalCSVData(GtCalCSVGenerateRequestDTO gtCalCSVData) {
        this.gtCalCSVData = gtCalCSVData;
    }

    public NcDfctCSVGenerateRequestDTO getNcDfctCSVData() {
        return ncDfctCSVData;
    }

    public void setNcDfctCSVData(NcDfctCSVGenerateRequestDTO ncDfctCSVData) {
        this.ncDfctCSVData = ncDfctCSVData;
    }
}
