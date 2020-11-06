// LINT_TAG 45B4E21463BB27095FB22391050386E6A2B9D23A66FF65A1D852A213C12B9CAE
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
