package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GContractLocationRel;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class ContractLocationRelSaveRequestDTO extends BaseRequestDTO {

    private List<GContractLocationRel> gContractLocationRel;
    private String contract;
    private long oldRecordKey;

    public List<GContractLocationRel> getgContractLocationRel() {
        return gContractLocationRel;
    }

    public void setgContractLocationRel(List<GContractLocationRel> gContractLocationRel) {
        this.gContractLocationRel = gContractLocationRel;
    }
    
    
    public String getContract() {
        return contract;
    }

    public void setContract(String contract) {
        this.contract = contract;
    }

    public long getOldRecordKey() {
        return oldRecordKey;
    }

    public void setOldRecordKey(long oldRecordKey) {
        this.oldRecordKey = oldRecordKey;
    }
    
}
