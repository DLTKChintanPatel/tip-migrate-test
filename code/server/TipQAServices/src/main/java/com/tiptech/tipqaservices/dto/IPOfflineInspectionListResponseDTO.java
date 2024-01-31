// LINT_TAG C6E081406310BCAFD6F9ABD2591EC467D9A5FD01AF8A765CC271D86F625353E6

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.NcTypeExtDTO;
import java.util.ArrayList;
import java.util.List;


public class IPOfflineInspectionListResponseDTO extends BaseDTO{
    private List<IPInspectionResponseDTO> ipInspectionDetailList;
    private List<NcTypeExtDTO> ncTypeList;

    public IPOfflineInspectionListResponseDTO() {
        ipInspectionDetailList = new ArrayList<>();
    }

    public List<IPInspectionResponseDTO> getIpInspectionDetailList() {
        return ipInspectionDetailList;
    }

    public void setIpInspectionDetailList(List<IPInspectionResponseDTO> ipInspectionDetailList) {
        this.ipInspectionDetailList = ipInspectionDetailList;
    }

    public List<NcTypeExtDTO> getNcTypeList() {
        return ncTypeList;
    }

    public void setNcTypeList(List<NcTypeExtDTO> ncTypeList) {
        this.ncTypeList = ncTypeList;
    }
}
