// LINT_TAG 4B13D3A3356218CD4E788003D352A49273471142DC97BCBD6C2103445B6EEC8E
/*
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;

/**
 *
 * @author Paul
 */
public class DeleteBlankResultRequestDTO extends RequestDTO {

    private long amResultPk;

    public DeleteBlankResultRequestDTO() {
    }

    public long getAmResultPk() {
        return amResultPk;
    }

    public void setAmResultPk(long amResultPk) {
        this.amResultPk = amResultPk;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(getAmResultPk() < 1) {
            message = addMessage(message, "\nAM Result PK : ");
            message.append(getAmResultPk());
        }
        return message;
    }
}
