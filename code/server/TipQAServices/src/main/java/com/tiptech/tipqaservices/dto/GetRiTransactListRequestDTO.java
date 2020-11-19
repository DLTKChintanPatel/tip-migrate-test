// LINT_TAG 322BC1389338434616E92D32C361B3AD1D4B466D87E8CF63148B9A18677DE29E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author Paul
 */
public class GetRiTransactListRequestDTO extends BaseRequestDTO {

    private String receiverNum;

    public GetRiTransactListRequestDTO() {
    }

    public String getReceiverNum() {
        return receiverNum;
    }

    public void setReceiverNum(String receiverNum) {
        this.receiverNum = receiverNum;
    }

    
}
