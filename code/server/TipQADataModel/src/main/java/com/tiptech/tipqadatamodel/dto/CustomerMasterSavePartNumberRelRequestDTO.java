// LINT_TAG D0C13589B73372D0A58388BC425F73E7FF563674390DF83326064546E3641D53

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
