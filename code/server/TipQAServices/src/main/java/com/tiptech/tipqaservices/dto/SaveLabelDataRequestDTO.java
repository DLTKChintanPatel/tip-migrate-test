// LINT_TAG 83A384824478C55805E053A9CC199132C515DA5BFF8FA227CE214BA44069A5D0
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiResultCSVGenerateRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtTransactionOutCvsDTO;

public class SaveLabelDataRequestDTO extends BaseRequestDTO {
    private IPInspectResultCSVGenerateRequestDTO ipInspectCSVData;
    private RiResultCSVGenerateRequestDTO riResultCSVData;
    private GtTransactionOutCvsDTO gtTransactionCSVData;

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
}
