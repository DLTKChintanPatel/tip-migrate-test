// LINT_TAG F8B3C29160428E373E2EC1A53ABD167E59372486CAA0DEE0E9BE498C5691E15B
/*
 */
package com.tiptech.tipqaservices.dto;

import java.util.List;
import com.tiptech.tipqadatamodel.domain.Ncline;
import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class NonconformSplitLetterRequestDTO extends RequestDTO {
    private long ncsn;
    private String businessUnit;
    private List<Ncline> splitList;
    
    public NonconformSplitLetterRequestDTO() {}

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public List<Ncline> getSplitList() {
        return splitList;
    }

    public void setSplitList(List<Ncline> splitList) {
        this.splitList = splitList;
    }
    
    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(getBusinessUnit())) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(getBusinessUnit());
        }
        if(getNcsn() < 1) {
            message = addMessage(message, "\nNCSN : ");
            message.append(getNcsn());
        }
        if(splitList == null || splitList.isEmpty()) {
            message = addMessage(message, "\nSplit List size : ");
            message.append("0");
        }
        
        return message;
    }
}
