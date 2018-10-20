// LINT_TAG 5E62CA046BEC64BCEA65D9E08FBD8D6FD2E4E07E4524B51677CD3FD4901C84BD

package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Anand
 */
public class CustomerMasterSavePartNumberRelRequestDTO {
    private List<CustomerPartNumberRelDTO> gCustomerPartsRel;
    private long oldRecordKey;

    public List<CustomerPartNumberRelDTO> getgCustomerPartsRel() {
        return gCustomerPartsRel;
    }

    public void setgCustomerPartsRel(List<CustomerPartNumberRelDTO> gCustomerPartsRel) {
        this.gCustomerPartsRel = gCustomerPartsRel;
    }

    public long getOldRecordKey() {
        return oldRecordKey;
    }

    public void setOldRecordKey(long oldRecordKey) {
        this.oldRecordKey = oldRecordKey;
    }
    
}
