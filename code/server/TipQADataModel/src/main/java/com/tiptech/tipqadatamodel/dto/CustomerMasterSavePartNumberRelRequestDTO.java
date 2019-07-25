// LINT_TAG 2786A6F45C728723505DDFE6BF92F9B1745304C4B0E3AE44E08542AC57A448E6

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class CustomerMasterSavePartNumberRelRequestDTO extends RequestDTO {
    private CustomerPartNumberRelDTO partNumberRel;
    
    public CustomerMasterSavePartNumberRelRequestDTO() {}

    public CustomerPartNumberRelDTO getPartNumberRel() {
        return partNumberRel;
    }

    public void setPartNumberRel(CustomerPartNumberRelDTO partNumberRel) {
        this.partNumberRel = partNumberRel;
    }
    
    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(getPartNumberRel() == null) {
            message = addMessage(message, "\nPart Number Relation : ");
            message.append(getPartNumberRel());
        }
        return message;
    }
}
