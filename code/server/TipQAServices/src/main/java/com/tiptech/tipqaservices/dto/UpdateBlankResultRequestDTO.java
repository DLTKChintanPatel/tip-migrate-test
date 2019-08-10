// LINT_TAG E164B8817BFCC878C774E7CFD8D463027C74C95A5BD80CC0D0E90D69D6FA1351
/*
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;

/**
 *
 * @author Paul
 */
public class UpdateBlankResultRequestDTO extends RequestDTO {
    
    private long amResultPk;
    private String blankCritDesc;
    private String blankInstructions;
    
    public UpdateBlankResultRequestDTO() {}

    public long getAmResultPk() {
        return amResultPk;
    }

    public void setAmResultPk(long amResultPk) {
        this.amResultPk = amResultPk;
    }

    public String getBlankCritDesc() {
        return blankCritDesc;
    }

    public void setBlankCritDesc(String blankCritDesc) {
        this.blankCritDesc = blankCritDesc;
    }

    public String getBlankInstructions() {
        return blankInstructions;
    }

    public void setBlankInstructions(String blankInstructions) {
        this.blankInstructions = blankInstructions;
    }
    
    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(getAmResultPk() == 0) {
            message = addMessage(message, "\nAmResultPk : ");
            message.append(getAmResultPk());
        }
        if(getBlankCritDesc() == null || getBlankInstructions() == null) {
            message = addMessage(message, "\nBlank Crit Desc : ");
            message.append(getBlankCritDesc());
            message.append("\nBlank Instructions : ");
            message.append(getBlankInstructions());
        }
        return message;
    }
    
}
