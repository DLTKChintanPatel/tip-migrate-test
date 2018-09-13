
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GContractProgramRel;
import java.util.List;

/**
 *
 * @author Anand
 */
public class ContractProgramRelSaveRequestDTO extends BaseRequestDTO{
    private List<GContractProgramRel> gContractProgramRel;
    private String contract;
    private long oldRecordKey;

    public List<GContractProgramRel> getgContractProgramRel() {
        return gContractProgramRel;
    }

    public void setgContractProgramRel(List<GContractProgramRel> gContractProgramRel) {
        this.gContractProgramRel = gContractProgramRel;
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
