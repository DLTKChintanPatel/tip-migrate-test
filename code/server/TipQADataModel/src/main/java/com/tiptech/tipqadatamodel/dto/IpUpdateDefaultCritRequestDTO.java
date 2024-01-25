
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.IpCriteria;

/**
 *
 * @author Anand
 */
public class IpUpdateDefaultCritRequestDTO extends BaseRequestDTO{
    private IpCriteria critRecord;
    private String parentBu;

    public IpCriteria getCritRecord() {
        return critRecord;
    }

    public void setCritRecord(IpCriteria critRecord) {
        this.critRecord = critRecord;
    }

    public String getParentBu() {
        return parentBu;
    }

    public void setParentBu(String parentBu) {
        this.parentBu = parentBu;
    }
    
}
