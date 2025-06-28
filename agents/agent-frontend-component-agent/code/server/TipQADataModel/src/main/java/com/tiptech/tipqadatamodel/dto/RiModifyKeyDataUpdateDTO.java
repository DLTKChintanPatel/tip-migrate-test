// LINT_TAG 2BF06B28BE62400346EDA804683AF246AFCB2740ACA8C692E95DC81A923B619E
package com.tiptech.tipqadatamodel.dto;

public class RiModifyKeyDataUpdateDTO extends BaseDTO {
    private String oldSerialNum;
    private String newSerialNum;

    public String getOldSerialNum() {
        return oldSerialNum;
    }

    public void setOldSerialNum(String oldSerialNum) {
        this.oldSerialNum = oldSerialNum;
    }

    public String getNewSerialNum() {
        return newSerialNum;
    }

    public void setNewSerialNum(String newSerialNum) {
        this.newSerialNum = newSerialNum;
    }
}
