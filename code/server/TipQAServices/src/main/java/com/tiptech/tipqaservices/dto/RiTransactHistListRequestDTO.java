// LINT_TAG 88F8FF51FB3644FE634626A64109812DE100656D6CF5BFF4417462CB40BBBB85
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author Paul
 */
public class RiTransactHistListRequestDTO extends BaseRequestDTO {

    private String receiverNum;

    public RiTransactHistListRequestDTO() {
    }

    public String getReceiverNum() {
        return receiverNum;
    }

    public void setReceiverNum(String receiverNum) {
        this.receiverNum = receiverNum;
    }

    
}
