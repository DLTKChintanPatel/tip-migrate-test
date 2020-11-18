// LINT_TAG 9DF2FAD143C73D94A81C8100B6A34EF22FBA6F92CC6CD38B8DA291513D3F9001
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.IpSkipLot;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class IpSkipLotListResponseDTO extends BaseDTO {
    private List<IpSkipLot> ipSkipLotList;

    public List<IpSkipLot> getIpSkipLotList() {
        return ipSkipLotList;
    }

    public void setIpSkipLotList(List<IpSkipLot> ipSkipLotList) {
        this.ipSkipLotList = ipSkipLotList;
    }
}
